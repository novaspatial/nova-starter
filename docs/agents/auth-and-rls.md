# Auth & RLS

The authorization doctrine, distilled from a production app on this stack: **Postgres Row Level Security is the enforcement floor; app-layer checks are defense-in-depth.**

## RLS-first

Every table gets RLS enabled and policies defined in the same migration that creates it. The policies are what actually stop a hostile request — an attacker who finds a route you forgot to guard still hits the database as their own session and gets nothing the policies don't allow.

App-layer role checks exist anyway, for two reasons: they produce **clean error codes** (`401` vs `403` vs `404` instead of a silent empty result), and they fail closed when the query layer changes. Never rely on an app check alone — when you add or change a rule, add or adjust the RLS policy too.

## The guard discriminated union

Server-side guards return either an auth context or a ready-made failure. The discriminant is the `response` key — callers check `'response' in result` and return early:

```ts
// src/lib/auth/server.ts
import type { User } from '@supabase/supabase-js'
import { redirect } from 'next/navigation'
import { NextResponse } from 'next/server'

import { createClient } from '@/lib/supabase/supabaseServer'

type ApiFailure = { response: NextResponse<{ error: string }> }

async function createAuthContext() {
  const supabase = await createClient()
  if (!supabase) return null

  try {
    const {
      data: { user },
    } = await supabase.auth.getUser()
    if (!user) return null
    return { supabase, user }
  } catch {
    return null
  }
}

// API guards RETURN an error response — the handler decides nothing on failure.
export async function requireApiUser() {
  const auth = await createAuthContext()
  if (!auth) {
    return {
      response: NextResponse.json({ error: 'Unauthorized' }, { status: 401 }),
    } as ApiFailure
  }
  return auth
}

export async function requireApiAdminUser() {
  const auth = await requireApiUser()
  if ('response' in auth) return auth

  const { data: profile } = await auth.supabase
    .from('profiles')
    .select('role')
    .eq('id', auth.user.id)
    .single()

  if (profile?.role !== 'admin') {
    return {
      response: NextResponse.json({ error: 'Forbidden' }, { status: 403 }),
    } as ApiFailure
  }
  return { ...auth, profile }
}

// Page guards REDIRECT — a server component cannot return a Response.
export async function requirePageUser() {
  const auth = await createAuthContext()
  if (!auth) redirect('/login')
  return auth
}
```

Usage in a handler:

```ts
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireApiAdminUser()
  if ('response' in auth) return auth.response
  const { supabase, user } = auth
  // …RLS still applies to every query on this client…
}
```

The split is deliberate: **page guards redirect** (`redirect('/login')`, or to a safe landing page for the wrong role), **API guards return** an error `Response`. Same names apart from the prefix, so a handler can't accidentally use the redirecting one.

Two useful extensions of the same shape:

- `getResourceOrApiNotFound(supabase, id, select, viewerRole)` — loads a row and applies visibility rules (soft-delete flags, role) before returning; invisible rows come back as the `404` failure, so "exists but hidden" and "absent" are indistinguishable to the caller.
- `requireResourceChild(auth, { parentId, table, rowId, … })` — loads parent + child scoped to it and derives `isAdmin` / `isOwner` / `isAuthor` facts, leaving the `403` decision to the handler (it's a domain gate, not row loading).

## SECURITY DEFINER fences

Some rules RLS policies cannot express: an `OLD`/`NEW` comparison ("only these columns may change"), or telling system and admin writers apart from ordinary users when the platform gives them all the same `authenticated` role. For those, the floor is a `SECURITY DEFINER` `BEFORE` trigger that **passes service contexts and privileged profiles, and raises `42501` for everyone else**:

```sql
create or replace function public.enforce_status_fence()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- Sessionless service contexts pass: system writers carry their own authority.
  if auth.uid() is null then
    return new;
  end if;

  -- Privileged profiles pass.
  if exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  ) then
    return new;
  end if;

  raise exception 'status changes are system- or admin-only'
    using errcode = '42501';
end;
$$;

create trigger status_fence
  before update of status on public.projects
  for each row
  when (old.status is distinct from new.status)
  execute function public.enforce_status_fence();
```

Keep the family uniform: every fence uses this exact escape-hatch pair (`auth.uid() IS NULL` for service, a profile-role check for admins) and the `42501` errcode, so a fence is recognizable at a glance and testable the same way. Note `security definer` is also what lets the function subquery `profiles` when the fence sits _on_ a table that `profiles` policies reference — a plain policy there would recurse (`42P17`).

> **Not wired in this template — implement when needed.** The starter has no auth, no `src/lib/auth/`, and no migrations. When you add Supabase auth: create the guard module above, gate every page and handler with it, write RLS policies in the same migration as each table, and add fences for any rule a policy can't express.
