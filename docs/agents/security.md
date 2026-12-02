# Security

Three patterns from a production app on this stack: a tested security-header builder with a staged CSP rollout, an auth-gating middleware, and the one CSP subtlety this template forces on you (the inline theme script).

## Security headers: a pure builder module

`next.config.ts` should not contain header strings. Put them in a **pure module** — say `src/lib/security/headers.ts` — that the config imports into `headers()`. Pure means: no `server-only`, no Next runtime imports, no side effects, and **every environment read inside a function body** — the config file is transpiled by SWC's require hook, which tolerates none of that and resolves no transitive aliases. Purity is also what makes the policy unit-testable.

```ts
// src/lib/security/headers.ts
import { THEME_SCRIPT_HASH } from './themeScriptHash'

export type CspMode = 'enforce' | 'report-only'

export function resolveCspMode(raw = process.env.CSP_MODE): CspMode {
  return raw === 'enforce' ? 'enforce' : 'report-only'
}

export function buildContentSecurityPolicy(
  env: NodeJS.ProcessEnv = process.env,
): string {
  const isDev = env.NODE_ENV !== 'production'

  const directives: Array<[string, Array<string | null>]> = [
    ['default-src', ["'self'"]],
    [
      'script-src',
      [
        "'self'",
        // The pre-paint theme script, allowed by hash — see THE THEME-SCRIPT
        // CSP NOTE below for why hash, not nonce, not 'unsafe-inline'.
        `'sha256-${THEME_SCRIPT_HASH}'`,
        // HMR and React Refresh only; production has no eval anywhere.
        isDev ? "'unsafe-eval'" : null,
      ],
    ],
    ['style-src', ["'self'", "'unsafe-inline'"]],
    ['img-src', ["'self'", 'data:', 'blob:']],
    ['font-src', ["'self'", 'data:']],
    ['frame-ancestors', ["'none'"]],
    ['base-uri', ["'self'"]],
    ['form-action', ["'self'"]],
    ['object-src', ["'none'"]],
    ['report-uri', ['/api/csp-report']],
  ]

  return directives
    .map(([name, tokens]): [string, string[]] => [
      name,
      tokens.filter(Boolean) as string[],
    ])
    .filter(([, tokens]) => tokens.length > 0)
    .map(([name, tokens]) => [name, ...tokens].join(' '))
    .join('; ')
}

export function buildSecurityHeaders(
  env: NodeJS.ProcessEnv = process.env,
): Array<{ key: string; value: string }> {
  const mode = resolveCspMode(env.CSP_MODE)
  return [
    {
      key: 'Strict-Transport-Security',
      value: 'max-age=63072000; includeSubDomains; preload',
    },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    {
      key: 'Permissions-Policy',
      value: 'camera=(), microphone=(), geolocation=()',
    },
    {
      key:
        mode === 'enforce'
          ? 'Content-Security-Policy'
          : 'Content-Security-Policy-Report-Only',
      value: buildContentSecurityPolicy(env),
    },
  ]
}
```

```ts
// next.config.ts
import type { NextConfig } from 'next'

import { buildSecurityHeaders } from './src/lib/security/headers'

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: '/(.*)', headers: buildSecurityHeaders() }]
  },
}

export default nextConfig
```

### The report-only → enforce lever

Ship the CSP as **`Content-Security-Policy-Report-Only`** first, with a report endpoint (`/api/csp-report` — unauthenticated by protocol necessity, write-only, bounded, logged) collecting violations. Once the endpoint has been quiet for a soak window, flip `CSP_MODE=enforce`. Two properties of the lever:

- The policy is **compiled into the build**, so the flip needs a redeploy — it is a staged-rollout lever, not a live kill switch.
- Report-Only hides missing hosts (everything "works"); enforcing reveals them. Grow the allowlist from real violation reports, not guesses — third-party SDKs routinely need more hosts than their docs admit.

## The theme-script CSP note (this template's one hard requirement)

This template renders an **inline script** in `<head>` (`themeInitScript` in `src/lib/theme.ts`) that must run synchronously before first paint — that is what prevents the theme flash, and it cannot be externalized or deferred. When you add a CSP, allow it **by SHA-256 hash**:

- **Never a nonce.** The script is a build-time constant on statically rendered documents; a nonce must be unique per response, which a static document cannot provide. A fixed nonce is a lie the browser can't check — a fixed hash is exactly the guarantee you mean: _this_ script and no other.
- **Never `'unsafe-inline'`.** That waives inline-script protection globally to admit one known script.

Compute the hash from the exact script string and keep it next to the policy:

```ts
// src/lib/security/themeScriptHash.ts
// A build-time constant: base64(sha256(themeInitScript)), emitted into the
// policy as `'sha256-<value>'`. Relative import, not `@/` — this module is
// transitively loaded by next.config, and the SWC require hook resolves the
// config's own alias imports but not transitive ones.
import { createHash } from 'node:crypto'

import { themeInitScript } from '../theme'

export const THEME_SCRIPT_HASH = createHash('sha256')
  .update(themeInitScript)
  .digest('base64')
```

If you inline the hash as a literal instead, add a unit test asserting it still equals the computed digest — otherwise an innocent edit to `themeInitScript` silently breaks theming under the enforced policy (the violation report will say so; the flash of wrong theme will say it louder).

## Middleware auth gate

When the app grows a private surface (say `/dashboard`, `/account`), gate it with middleware. The production-proven shape:

```ts
// src/middleware.ts
import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
const authCookiePattern = /^sb-.*-auth-token(?:\.\d+)?$/

// Private URLs must never appear in search results. robots.txt only blocks
// crawling — it does NOT de-index an already-indexed URL. A noindex header
// on every response (including the login redirect a crawler hits) is what
// actually removes them.
function withNoindex<T extends Response>(response: T): T {
  response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}

function redirectUnauthenticated(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const url = request.nextUrl.clone()
  url.search = ''
  url.pathname = '/login'
  url.searchParams.set('next', `${pathname}${search}`)
  return withNoindex(NextResponse.redirect(url))
}

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request })
  const authCookieNames = request.cookies
    .getAll()
    .map(({ name }) => name)
    .filter((name) => authCookiePattern.test(name))

  if (!supabaseUrl || !supabaseKey) {
    return withNoindex(response)
  }

  // Cookie pre-check: no auth cookie at all means clearly unauthenticated —
  // skip building the auth client and the network round-trip entirely.
  if (authCookieNames.length === 0) {
    return redirectUnauthenticated(request)
  }

  const supabase = createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        )
        response = NextResponse.next({ request })
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        )
      },
    },
  })

  // getClaims() validates the JWT signature against the project's public
  // keys — safe to trust server-side, unlike getSession(), which returns
  // whatever the cookie claims. It may attempt a token-refresh network call,
  // so it can throw when the backend is unreachable.
  let user: object | null = null
  let authCheckFailed = false
  try {
    const { data } = await supabase.auth.getClaims()
    user = data?.claims ?? null
  } catch {
    authCheckFailed = true
  }

  if (!user) {
    const redirect = redirectUnauthenticated(request)
    // Stale-cookie cleanup: clear the auth cookies after a failed refresh so
    // every subsequent request doesn't repeat the doomed network attempt.
    if (authCheckFailed) {
      authCookieNames.forEach((name) => redirect.cookies.delete(name))
    }
    return redirect
  }

  return withNoindex(response)
}

export const config = {
  matcher: ['/dashboard/:path*', '/account/:path*'],
}
```

The four load-bearing details, in order of how often they get dropped:

1. **Cookie pre-check** before creating the auth client — anonymous traffic to private routes stays cheap and quiet.
2. **`getClaims()`, not `getSession()`** — signature-verified vs cookie-trusted.
3. **Stale-cookie cleanup** when validation fails because the backend is unreachable — otherwise broken cookies retry forever.
4. **`X-Robots-Tag: noindex, nofollow` on every matched response**, redirects included — the private surface de-indexes rather than lingering as bare URLs in search.

One companion rule: any `?next=` redirect target is untrusted input. Sanitize it everywhere it is consumed — require one leading slash, reject `//` and `/\` and control characters — or an attacker turns your login flow into an open redirect.

> **Not wired in this template — implement when needed.** `next.config.ts` here is deliberately minimal (no headers) and there is no `src/middleware.ts` — a static template with no private surface and no third-party scripts has nothing to police, and a speculative CSP would only rot. When you add a backend or any embedded vendor: create the header builder (hash-allowing the theme script from day one), ship Report-Only, add the report endpoint, soak, then flip `CSP_MODE=enforce`. Add the middleware in the same change that creates the first private route.
