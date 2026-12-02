# Data layer

The three-client Supabase trust model, distilled from a production app on this stack. One client per execution context, chosen by whose authority the operation runs under.

## The trust model

| Client                    | Key                          | RLS          | Use for                                                                                                                            |
| ------------------------- | ---------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| **Browser**               | publishable                  | applies      | Client components only                                                                                                             |
| **Server (cookie-bound)** | publishable + session cookie | applies      | Route handlers, server components — anything acting _as the signed-in user_                                                        |
| **Service**               | service-role secret          | **bypassed** | Sessionless system writes only: webhooks, cron jobs, writes whose authority is a verified external fact rather than a user session |

The decision rule: _whose authority is this operation?_ If it's the user's, use a cookie-bound client so RLS applies and the database enforces the floor. If it's the system's (a signature-verified webhook, a cron with its own bearer secret), use the service client — and treat every such call site as security-sensitive, because nothing downstream will check anything.

## Browser client — null-degrade

```ts
// src/lib/supabase/supabaseClient.ts
import { createBrowserClient } from '@supabase/ssr'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export function createClient() {
  if (!supabaseUrl || !supabaseKey) {
    return null
  }
  return createBrowserClient(supabaseUrl, supabaseKey)
}
```

## Server client — cookie-bound, null-degrade

```ts
// src/lib/supabase/supabaseServer.ts
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export async function createClient() {
  if (!supabaseUrl || !supabaseKey) {
    return null
  }

  const cookieStore = await cookies()

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll()
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          )
        } catch {
          // setAll is called from a Server Component where cookies cannot
          // be set. Safe to ignore when middleware refreshes the session.
        }
      },
    },
  })
}
```

The `setAll` try/catch is load-bearing: server components may _read_ cookies but cannot _write_ them, and the Supabase SSR client calls `setAll` on token refresh regardless of context. The middleware (see `security.md`) is what actually persists refreshed session cookies — this catch just keeps server components from crashing on the attempt.

Note the middleware builds its **own** `createServerClient` over the request/response cookie pair, because `next/headers` is unavailable there.

## Service client — singleton, throw-loudly

```ts
// src/lib/supabase/supabaseService.ts
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

let cached: SupabaseClient | null = null

export function createServiceClient(): SupabaseClient {
  if (cached) return cached
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) {
    throw new Error(
      'SUPABASE_SERVICE_ROLE_KEY or NEXT_PUBLIC_SUPABASE_URL is not configured',
    )
  }
  cached = createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  return cached
}
```

`persistSession: false` because there is no session — this client's authority is the key itself. It is a module-level singleton: system paths reuse one connection pool instead of re-instantiating per request.

## Null-degrade vs throw-loudly — the asymmetry is deliberate

- The **browser and server clients return `null`** when env vars are missing. The public site must render with zero configuration (this template's promise), and a marketing page should degrade — auth-dependent UI simply doesn't appear. Callers handle `null` (guards translate it to `401`/`503` as appropriate).
- The **service client throws.** A system write path (webhook, cron) running without its key is a deployment misconfiguration, and silently skipping the write would corrupt state or drop money-path events. The throw surfaces as a `500` — loud, visible, correct.

Degrade where absence means "feature not configured"; throw where absence means "the operation cannot be allowed to half-happen".

> **Not wired in this template — implement when needed.** The starter ships no `src/lib/supabase/` and no env vars. When you add Supabase: create the three modules above verbatim, set `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (client-exposed) and `SUPABASE_SERVICE_ROLE_KEY` (server-only, secret), and route every query through the client the trust model prescribes. Authorization rules: `auth-and-rls.md`. Testing the clients: `testing.md`.
