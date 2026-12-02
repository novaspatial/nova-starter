# API routes

The App Router handler pattern, distilled from a production app on this stack. Follow it whenever this template grows an `/api` surface.

## Handler shape

Route files under `src/app/api/**/route.ts` export the HTTP methods they serve (`GET`/`POST`/`PATCH`/`DELETE`), take `(request, { params })`, and return `NextResponse.json(...)`. **In Next 15 `params` is a `Promise`** — await it before use:

```ts
import { NextResponse } from 'next/server'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
  }

  // …validate, authorize, act…

  return NextResponse.json({ ok: true })
}
```

Every handler is gated by an auth guard first (see `auth-and-rls.md`) and validates its input before any side effect.

## The status-code vocabulary

One canonical meaning per code, repo-wide — never improvise:

| Code  | Meaning                                                                                           |
| ----- | ------------------------------------------------------------------------------------------------- |
| `400` | Validation failure: malformed body, illegal field value, illegal state transition                 |
| `401` | Unauthenticated: no session, or the session failed verification                                   |
| `402` | Payment required — a domain gate, e.g. a client tries to upload assets before their order is paid |
| `403` | Wrong role: authenticated, but this user may not do this                                          |
| `404` | Not found — including "exists but not visible to you"; do not leak existence with a 403           |
| `409` | Conflict: a concurrent status change lost a CAS race, or a duplicate slug                         |
| `429` | Rate limit exceeded                                                                               |
| `500` | Server misconfiguration: a required secret or env var is missing                                  |
| `503` | A backing service (database, storage) is unreachable                                              |

Error responses always carry the same body shape: `{ error: string }`. Human-readable, no stack traces, no internal identifiers.

```ts
return NextResponse.json({ error: 'Project not found' }, { status: 404 })
```

## Surface silent RLS rejections: `.select()` after `.delete()`

With Row Level Security on, a `DELETE` (or `UPDATE`) the policy rejects does not error — it simply matches zero rows and reports success. Chain `.select()` so the affected rows come back, and treat an empty result as a rejection:

```ts
const { data: deleted, error } = await supabase
  .from('projects')
  .delete()
  .eq('id', projectId)
  .select('id')

if (error) {
  return NextResponse.json({ error: 'Service unavailable' }, { status: 503 })
}
// The guard already proved the row is visible, so zero rows back means the
// RLS policy refused the write — without .select() this would be a silent
// 200 no-op and the client would believe the delete happened.
if (!deleted || deleted.length === 0) {
  return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
}
```

Same idea for status-CAS updates: `.update(...).eq('id', id).eq('status', expected).select()` — empty result means a concurrent writer won, which is the `409` case.

## Best-effort side effects

Notifications, cache pings, analytics — anything that is not the request's actual job must never fail the request. Wrap it, report it, move on:

```ts
try {
  await sendStatusEmail(project)
} catch (error) {
  reportError(error, { where: 'project-status-email', projectId: project.id })
}
return NextResponse.json({ ok: true })
```

Corollary: when a side effect _must_ eventually happen (e.g. finalizing a consumed discount after a payment), let the caller's retry loop be the durable finalizer — return a `500` so the upstream (a webhook queue, a poller) retries, and make the operation idempotent so replays are safe.

> **Not wired in this template — implement when needed.** This starter ships no `/api` routes and no backend. When a feature needs one, create `src/app/api/<name>/route.ts` following the shape above, gate it per `auth-and-rls.md`, pick clients per `data-layer.md`, and test it per `testing.md`.
