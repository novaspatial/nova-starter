# nova-starter

A production-grade, rebrandable **Next.js 15 (App Router) + React 19 + Tailwind v4** starter. What you get:

- A **token-driven design system** — every color in the app flows through one semantic layer in `src/styles/theme.css`. Swap ~30 lines and the whole site rebrands, both themes included.
- **Light and dark themes with no flash** — a synchronous pre-paint script resolves the theme before the browser paints anything.
- **Accessible primitives** — Button, Card, Field, Select, Checkbox, and friends built on Headless UI and React Aria, with visible focus rings and reduced-motion support.
- A complete **marketing landing page** (hero, logo cloud, features, steps, pricing, FAQ, CTA), a blog scaffold, and a kitchen-sink page that exercises every primitive.
- **No backend.** No database, no auth, no payment code — but `docs/agents/` teaches the production patterns for adding them, written for coding agents and humans alike.

## Quickstart

```bash
npm install
npm run dev
```

That's it. **Zero environment variables** — the site renders fully with nothing configured. Open http://localhost:3000.

## The rebrand

Open `src/styles/theme.css`. It has three sections; **a rebrand touches section 1 only**:

1. **Raw ramps** — the only literal colors in the repo:
   - 11 `--color-brand-*` lines (default: violet)
   - 7 `--color-accent-*` lines (the gradient's second stop; set equal to brand for a monochromatic look)
   - 11 `--color-neutral-*` lines (default: zinc — swap for slate/stone/gray)
2. **`@theme`** — the light semantic map. Every value is a `var()` into section 1. Don't add literals here.
3. **`.dark`** — the dark semantic map. Same names, different rungs of the same ramps.

Swap the section-1 ramps and every surface, hairline, ink, ring, shadow, and gradient follows in both modes. Two things to touch alongside:

- If you change the neutral ramp, update `THEME_COLOR_LIGHT` / `THEME_COLOR_DARK` in `src/lib/theme.ts` (they mirror the light/dark canvas for the browser chrome).
- **Font (optional):** replace `src/fonts/Mona-Sans.var.woff2` with your own variable font and point the `localFont` call in `src/app/layout.tsx` at it. Everything reads `--font-brand`; nothing else changes.

Then rename the brand: `SITE_NAME` in `src/lib/site.ts` and the wordmark in `src/components/ui/Logo.tsx`.

## Kitchen sink

`/kitchen-sink` renders every primitive in every variant, side by side. It is the **visual regression surface**: after a rebrand or a token change, load it in both themes and eyeball the lot. If a primitive looks wrong anywhere, it looks wrong there first.

## Docs for coding agents

`docs/agents/` is a pattern library distilled from a production app built on this stack. Each doc states a pattern, shows a reference snippet, and marks clearly what is **not wired in this template** so an agent can implement it on demand without inventing an architecture:

| Doc | Teaches |
| --- | --- |
| [design-system.md](docs/agents/design-system.md) | The three-section token contract, the no-literal-colors rule, primitive inventory, `/kitchen-sink` |
| [api-routes.md](docs/agents/api-routes.md) | App Router handler shape, the status-code vocabulary, error bodies |
| [auth-and-rls.md](docs/agents/auth-and-rls.md) | RLS-first authorization, guard helpers, `SECURITY DEFINER` fences |
| [data-layer.md](docs/agents/data-layer.md) | The three-client Supabase trust model |
| [testing.md](docs/agents/testing.md) | Vitest setup, co-located tests, the chainable Supabase mock |
| [security.md](docs/agents/security.md) | CSP rollout lever, header builder, middleware auth gate, theme-script hash |
| [observability.md](docs/agents/observability.md) | Thin error-reporting wrapper, DSN-gated no-op |

## Using this as a template

Click **Use this template** on GitHub, create your repo, clone it, `npm install`, and start with the rebrand above. CI (`.github/workflows/main.yml`) runs the token guards, lint, tests, and a production build on every push and PR.

## Known light-mode trade-offs

These are decisions, not bugs — the dark theme is the primary art direction, and light mode makes a few deliberate concessions:

- **The navbar stays a dark island in light mode.** By design: it floats over media and hero imagery, and a translucent light pill over arbitrary content is never reliably legible. Use the `-inverse` tokens inside it.
- **Glass reads as ring-and-shadow in light mode.** The luminance gap between the light canvas and a white card is small, so translucency barely registers — the hairline ring and the drop shadow carry the elevation story instead.
- **`theme-color` lags one frame on a manual toggle.** The `<meta name="theme-color">` patch runs after React commits the toggle. First paint is always correct (the pre-paint script handles it); only the browser chrome on a manual switch is a frame late.
- **`ink-faint` is below AA on the light canvas.** It exists for placeholders and disabled text only — never body copy. Use `ink-subtle` for the smallest real text.
- **Logo-cloud logos must be `currentColor` SVGs.** The marquee tints them via `text-ink-faint`; raster images or SVGs with hard-coded fills won't follow the theme.
