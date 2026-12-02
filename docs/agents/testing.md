# Testing

What ships in this template, and the mock pattern to copy when you add a Supabase backend.

## What ships (wired)

Vitest + jsdom + Testing Library, configured and running:

- `vitest.config.ts` — jsdom environment, `globals: true`, the `@` → `src` alias, and a **`server-only` alias stub**: Next.js resolves the `server-only` guard at build time, so under vitest it is aliased to an empty module (`vitest.server-only-stub.ts`) and server-only modules stay importable in tests.
- `vitest.setup.ts` — jest-dom matchers, plus stubs for `ResizeObserver` (Headless UI needs it) and `IntersectionObserver` (Framer Motion's `whileInView` needs it); jsdom ships neither.
- Tests are **co-located** `*.test.ts(x)` next to the module they cover — no `__tests__` directory. Cover the happy path _and_ the error cases (validation failures, auth failures, unreachable backends).

```bash
npm test                                   # watch mode
npx vitest run                             # single CI-style pass
npx vitest run src/components/ui/Checkbox.test.tsx   # one file
```

## The Supabase mock pattern (copy when needed)

Production rule on this stack: **no test touches the network.** Route tests mock the server client per test file —

```ts
vi.mock('@/lib/supabase/supabaseServer', () => ({
  createClient: vi.fn(() => Promise.resolve(mockSupabase)),
}))
```

— and build `mockSupabase` with a shared helper. The helper's trick is a **chainable, thenable** query-builder mock: every method returns the chain so any `.select().eq().order()...` sequence works unmodified, terminal resolvers (`single`, `maybeSingle`) resolve the configured value, and the chain itself is `await`-able for queries without a terminal call.

Copy this to `src/test/helpers/supabaseMock.ts` when the backend arrives:

```ts
import { vi } from 'vitest'

type ChainableMock = {
  select: ReturnType<typeof vi.fn>
  insert: ReturnType<typeof vi.fn>
  update: ReturnType<typeof vi.fn>
  delete: ReturnType<typeof vi.fn>
  eq: ReturnType<typeof vi.fn>
  is: ReturnType<typeof vi.fn>
  not: ReturnType<typeof vi.fn>
  in: ReturnType<typeof vi.fn>
  gte: ReturnType<typeof vi.fn>
  lt: ReturnType<typeof vi.fn>
  lte: ReturnType<typeof vi.fn>
  order: ReturnType<typeof vi.fn>
  limit: ReturnType<typeof vi.fn>
  single: ReturnType<typeof vi.fn>
  maybeSingle: ReturnType<typeof vi.fn>
}

/**
 * Chainable mock mimicking the Supabase query builder. Every method returns
 * the chain; `single`/`maybeSingle` resolve the given value; the chain is
 * itself thenable for queries without a terminal call.
 */
export function createChainMock(
  resolvedValue: Record<string, unknown> = { data: null, error: null },
): ChainableMock {
  const chain: ChainableMock = {
    select: vi.fn(),
    insert: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    eq: vi.fn(),
    is: vi.fn(),
    not: vi.fn(),
    in: vi.fn(),
    gte: vi.fn(),
    lt: vi.fn(),
    lte: vi.fn(),
    order: vi.fn(),
    limit: vi.fn(),
    single: vi.fn(),
    maybeSingle: vi.fn(),
  }

  for (const key of Object.keys(chain) as (keyof ChainableMock)[]) {
    chain[key].mockReturnValue(chain)
  }
  chain.single.mockResolvedValue(resolvedValue)
  chain.maybeSingle.mockResolvedValue(resolvedValue)
  Object.assign(chain, {
    then: (resolve: (val: unknown) => void) => resolve(resolvedValue),
  })

  return chain
}

/** Full Supabase client mock: auth + from() + storage + rpc. */
export function createSupabaseMock({
  user = { id: 'user-1', email: 'test@example.com' },
  fromMocks = {} as Record<string, ChainableMock>,
  storageMocks = {} as Record<
    string,
    {
      createSignedUploadUrl?: ReturnType<typeof vi.fn>
      createSignedUrl?: ReturnType<typeof vi.fn>
      download?: ReturnType<typeof vi.fn>
      remove?: ReturnType<typeof vi.fn>
    }
  >,
  rpc = vi.fn().mockResolvedValue({ data: null, error: null }),
}: {
  user?: { id: string; email: string } | null
  fromMocks?: Record<string, ChainableMock>
  storageMocks?: Record<string, Record<string, ReturnType<typeof vi.fn>>>
  rpc?: ReturnType<typeof vi.fn>
} = {}) {
  return {
    auth: {
      getUser: vi.fn().mockResolvedValue({ data: { user } }),
      // Placeholders so tests can override via assignment without TS errors.
      signInWithPassword: vi.fn(),
      signUp: vi.fn(),
      signOut: vi.fn(),
    },
    rpc,
    from: vi.fn((table: string) => {
      if (fromMocks[table]) return fromMocks[table]
      return createChainMock({ data: null, error: null })
    }),
    storage: {
      from: vi.fn(
        (bucket: string) =>
          storageMocks[bucket] || {
            createSignedUploadUrl: vi.fn().mockResolvedValue({
              data: { signedUrl: 'https://storage.example.com/upload' },
              error: null,
            }),
            createSignedUrl: vi.fn().mockResolvedValue({
              data: { signedUrl: 'https://storage.example.com/download' },
              error: null,
            }),
            remove: vi.fn().mockResolvedValue({ data: null, error: null }),
          },
      ),
    },
  }
}

/** NextRequest-like object for testing API route handlers. */
export function createMockRequest(
  body?: unknown,
  options: { method?: string; headers?: Record<string, string> } = {},
): Request {
  return new Request('http://localhost:3000/api/test', {
    method: options.method || (body ? 'POST' : 'GET'),
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
}
```

A route test then reads:

```ts
import { describe, expect, it, vi } from 'vitest'

import {
  createChainMock,
  createMockRequest,
  createSupabaseMock,
} from '@/test/helpers/supabaseMock'

const projectChain = createChainMock({
  data: { id: 'p-1', owner_id: 'user-1', status: 'draft' },
  error: null,
})
const mockSupabase = createSupabaseMock({
  fromMocks: { projects: projectChain },
})

vi.mock('@/lib/supabase/supabaseServer', () => ({
  createClient: vi.fn(() => Promise.resolve(mockSupabase)),
}))

import { PATCH } from './route'

describe('PATCH /api/projects/[id]', () => {
  it('rejects an unauthenticated request', async () => {
    mockSupabase.auth.getUser.mockResolvedValueOnce({ data: { user: null } })
    const response = await PATCH(createMockRequest({ status: 'active' }), {
      params: Promise.resolve({ id: 'p-1' }),
    })
    expect(response.status).toBe(401)
  })
})
```

Conventions that come with the pattern: only mock the _seam_ (the client factory), never intermediate domain modules; if the app grows a globally-used browser client, mock that once in `vitest.setup.ts`, but keep server-client mocks per test file so each test states its own database; external vendors (payments, email, DNS) get their own per-test `vi.mock` the same way.

> **Not wired in this template — implement when needed.** `src/test/helpers/supabaseMock.ts` does not exist yet because there is no Supabase client to mock. Create it (copy above) in the same change that introduces `src/lib/supabase/` — see `data-layer.md`.
