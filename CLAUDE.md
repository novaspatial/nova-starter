# CLAUDE.md

Guidance for agents working in **nova-starter** — a rebrandable Next.js 15 (App Router) + React 19 + Tailwind v4 template: a token-driven design system, a marketing landing page, a blog scaffold, and a kitchen-sink page. **There is no backend** — no database, auth, or payments; the patterns for adding them live in `docs/agents/` (index below).

## Commands

```bash
npm run dev      # next dev
npm run build    # next build
npm run lint     # eslint .
npm test         # vitest (watch). Use `npx vitest run` for a single CI-style pass.
npx vitest run src/components/ui/Checkbox.test.tsx   # run one test file
```

## Conventions

- **TypeScript 5 strict**; path alias `@/*` → `src/*`. Prettier: single quotes, no semicolons, Tailwind classes sorted by `prettier-plugin-tailwindcss`. ESLint extends `next/core-web-vitals` + `next/typescript` (flat config).
- **Named exports everywhere** — except Next.js route files (`page.tsx`, `layout.tsx`, `error.tsx`, …), which must default-export.
- **Tailwind v4, CSS-first** — tokens via `@theme {}` in `src/styles/theme.css`, utilities in `src/styles/tailwind.css`; there is **no `tailwind.config.js`**.
- `'use client'` only where hooks or interactivity demand it. `clsx` for class merging. Icons from `@heroicons/react` and `lucide-react`.
- Components PascalCase, hooks `useX`, lib/utils camelCase. Section components keep their copy in a `const` at the top of the file — that is the user-facing editing surface.
- Placeholder brand is **Acme**; emails only ever `hello@example.com`-style. Never put a personal email address in code, config, or docs.

## The token rule (CI-enforced)

Never use a literal palette class in any `.ts`/`.tsx` — not in code, not in comments, not in strings. Every color goes through a semantic token from `src/styles/theme.css` (`bg-surface`, `text-ink-muted`, `ring-hairline`, …). Plain `text-white` / `bg-black` are forbidden too — use `text-ink-on-brand`, `text-ink-inverse-strong`, `bg-overlay`, etc. The one sanctioned exception is `via-white/15` in the primary-button shimmer sweep.

CI enforces the floor with two greps (`.github/workflows/main.yml`):

```bash
# Token guard — no literal palette classes in components:
grep -rnE 'bg-white/|ring-white/|border-white/|text-white/|text-zinc-|bg-zinc-|violet-|purple-' src --include='*.tsx' --include='*.ts'

# Hex guard — sections 2 and 3 of theme.css contain no literal colors
# (#fff/#000 excepted — alpha-blend bases, not brand):
awk '/SECTION 2/,0' src/styles/theme.css | grep -nE '#[0-9a-fA-F]{3,8}\b' | grep -vE '#fff\b|#000\b'
```

Either grep matching fails the build. The greps are the floor, not the whole rule — obey the rule, not just the regex. Details and token semantics: `docs/agents/design-system.md`.

## Structure

```text
src/
├── app/            # App Router: layout.tsx (pre-paint theme script), landing, /blog, /kitchen-sink
├── components/
│   ├── ui/         # the primitives — the contract surface (Button, Card, Field, …)
│   ├── layout/     # Container, RootLayout, Navbar, Footer, EmailCaptureForm
│   └── sections/   # landing sections; copy lives in a const at the top of each
├── lib/            # site.ts (canonical URL), theme.ts (theme init + resolveTheme)
├── styles/         # theme.css (tokens, 3 sections), tailwind.css (entry + utilities), typography.css
├── fonts/          # Mona-Sans variable font (--font-brand)
docs/agents/        # pattern library for coding agents (index below)
```

## Testing

Vitest + jsdom + Testing Library; `globals: true` and jest-dom matchers via `vitest.setup.ts` (which also stubs `ResizeObserver` for Headless UI and `IntersectionObserver` for Framer Motion's `whileInView`). Tests are co-located `*.test.ts(x)` next to what they cover. `vitest.config.ts` aliases `server-only` to a stub. The Supabase mock pattern for future API routes: `docs/agents/testing.md`.

## Agent docs index

| Doc                            | Teaches                                                           |
| ------------------------------ | ----------------------------------------------------------------- |
| `docs/agents/design-system.md` | Token contract, guard greps, primitive inventory, `/kitchen-sink` |
| `docs/agents/api-routes.md`    | Handler shape, status-code vocabulary, `{ error }` bodies         |
| `docs/agents/auth-and-rls.md`  | RLS-first authorization, guard union, `SECURITY DEFINER` fences   |
| `docs/agents/data-layer.md`    | Three-client Supabase trust model                                 |
| `docs/agents/testing.md`       | Vitest setup + the chainable Supabase mock                        |
| `docs/agents/security.md`      | CSP lever, header builder, middleware gate, theme-script hash     |
| `docs/agents/observability.md` | Thin error-reporting wrapper, DSN-gated no-op                     |

## Deliberate residuals — decisions, not bugs

Don't "fix" these without a new ruling:

- **The navbar is a dark island in both modes.** It floats over media; the `-inverse` tokens are identical in light and dark by design, and `.dark` deliberately does not override them.
- **Glass reads as ring-and-shadow in light mode.** The light luminance budget is small; the shadow and hairline carry elevation, translucency barely shows. Dark elevates with fill, light with shadow.
- **`theme-color` meta lags one frame on a manual toggle.** The pre-paint script keeps first paint correct; only the browser chrome on a manual switch is a frame late.
- **`ink-faint` is below AA on the light canvas** — placeholder/disabled only, by convention (no CI check).
- **Logo-cloud logos are `currentColor` SVG text marks** — raster or fixed-fill logos won't theme; keep it that way.
- **The brand gradient is the same dark fill in both modes.** A dark CTA on a light page is deliberate; only the hover direction flips (dark brightens, light darkens — both move away from the canvas).
- **`--text-*: initial` in theme.css deletes Tailwind's stock type scale** so the redeclared ramp is the whole truth and version-locked. Retune the ramp there; don't sprinkle `text-[…]` at call sites.
