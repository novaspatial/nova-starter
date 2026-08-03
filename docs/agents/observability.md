# Observability

Error reporting as one thin seam: the vendor stays one import deep, the unconfigured state is a well-defined no-op, and "is anything actually receiving these?" has a machine-checkable answer.

## The pattern

All error reporting goes through a single module — say `src/lib/observability/report.ts`. Nothing else in the app imports the vendor SDK. Three properties:

- **One import deep.** Swapping vendors (or removing one) is a one-file change; call sites never know who receives the report.
- **DSN-gated no-op.** With no DSN configured, the SDK's capture calls do nothing and the `console.error` line is what survives — so the wrapper can ship *before* any vendor account exists, and provisioning one later is a pure env-var change, no code.
- **Never throws.** A reporting failure must never become the error the user sees.

```ts
// src/lib/observability/report.ts — the one place errors leave the app.
import * as Sentry from '@sentry/nextjs'

export type ErrorContext = Record<string, string | number | boolean | null>

export function reportError(error: unknown, context: ErrorContext = {}): void {
  try {
    Sentry.captureException(error, { extra: context })
  } catch {
    // Reporting is best-effort by construction.
  }
  console.error('[error]', error, context)
}

/**
 * Whether a DSN is configured — the honest answer to "is anything actually
 * receiving these?". An ops receipt, not a behavior switch: reportError works
 * identically either way.
 */
export function isErrorReportingConfigured(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  return Boolean(env.NEXT_PUBLIC_SENTRY_DSN)
}
```

The vendor init files (`sentry.client.config.ts` etc.) read the same `NEXT_PUBLIC_SENTRY_DSN`; unset, every entry point initializes into the no-op state. Setting the DSN in the deployment environment is the entire rollout.

## Error boundaries call it

App Router error boundaries are where rendering errors surface — report from there, with the boundary named in context:

```tsx
// src/app/error.tsx
'use client'

import { useEffect } from 'react'

import { Button } from '@/components/ui/Button'
import { reportError } from '@/lib/observability/report'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    reportError(error, { boundary: 'route', digest: error.digest ?? null })
  }, [error])

  return (
    <div className="flex min-h-full flex-col items-center justify-center gap-6 p-8 text-center">
      <h1 className="font-display text-2xl text-ink">Something went wrong</h1>
      <p className="max-w-md text-ink-muted">
        The error has been reported. Try again, or come back later.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}
```

Add a `global-error.tsx` with the same call for errors in the root layout itself. Route handlers use `reportError` directly in their catch blocks (see the best-effort side-effect pattern in `api-routes.md`).

## Escalating a signal above the noise

When one class of event is worth an alert rather than a log line — e.g. verified external data disagreeing with a row you are about to trust — give it its own named function in the same module, capturing at `error` level with a stable fingerprint per kind so alerts group. Keep the payload to identifiers only: never amounts, emails, or anything personal. The named function is the point — `alertSuspiciousMutation(...)` at a call site documents intent the way a bare `reportError` cannot.

## `isErrorReportingConfigured` as an ops receipt

Launch checklists want proof, not promises. Because the function takes `env` as a parameter, a smoke test or status endpoint can assert the production environment actually has reporting wired — a machine-checkable receipt that "observability is on" — without touching the vendor.

> **Not wired in this template — implement when needed.** The starter has no `@sentry/nextjs` dependency and no `src/lib/observability/`. When the project needs error reporting: add the wrapper above, route every catch block and error boundary through it, and leave the DSN unset until there is an account to receive events — the code path is identical either way.
