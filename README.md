# nova-starter

[![CI](https://github.com/novaspatial/nova-starter/actions/workflows/main.yml/badge.svg)](https://github.com/novaspatial/nova-starter/actions/workflows/main.yml)

**A production-grade Next.js 15 foundation I extracted from a full-stack app I built: one-file rebranding, flash-free light/dark theming, accessible UI primitives, and a documented playbook for the backend layer (Supabase, RLS, API routes, CSP).**

**Live demo:** _coming soon_ <!-- TODO: deploy (zero env vars needed) and paste the URL here -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/landing-dark.png">
  <img alt="Landing page — the screenshot follows your GitHub theme, light or dark" src="docs/screenshots/landing-light.png">
</picture>

---


## Tech stack

| Layer                | Choice                                                                                          |
| -------------------- | ----------------------------------------------------------------------------------------------- |
| Framework            | Next.js 15 (App Router, static generation), React 19, TypeScript 5 (strict)                     |
| Styling              | Tailwind CSS v4, CSS-first: tokens via `@theme`, no `tailwind.config.js`                        |
| UI & motion          | Headless UI, React Aria, Framer Motion, Heroicons, Lucide                                       |
| Content              | Markdown files, `react-markdown` + `remark-gfm` + `rehype-slug` + `rehype-sanitize`             |
| Testing              | Vitest, Testing Library, jsdom                                                                  |
| Quality & CI         | ESLint (`next/core-web-vitals`), Prettier, GitHub Actions                                       |
| Backend (documented) | Supabase (Postgres + RLS), App Router API routes, CSP headers, middleware auth, error reporting |

## Full-stack architecture

The starter ships **without** a backend on purpose: code nobody needs yet only gets out of date. The backend architecture from the production app is captured in [`docs/agents/`](docs/agents/). Each document is a pattern, a reference implementation and a "not wired yet" marker, written so a developer or a coding agent can add the layer without inventing an architecture:

| Doc                                              | What it decides                                                                                                                                                                      |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [data-layer.md](docs/agents/data-layer.md)       | Three Supabase clients and their trust model: browser and cookie-bound clients keep RLS on; the service-role client bypasses it, so every call site is treated as security-sensitive |
| [auth-and-rls.md](docs/agents/auth-and-rls.md)   | RLS-first authorization, a discriminated-union guard for pages and handlers, `SECURITY DEFINER` fences                                                                               |
| [api-routes.md](docs/agents/api-routes.md)       | Handler shape, a fixed status-code vocabulary, surfacing silent RLS rejections                                                                                                       |
| [security.md](docs/agents/security.md)           | Pure security-header builder, CSP rollout from report-only to enforce, middleware auth gate                                                                                          |
| [observability.md](docs/agents/observability.md) | Thin error-reporting wrapper that does nothing until a DSN is set                                                                                                                    |
| [testing.md](docs/agents/testing.md)             | Co-located tests and a chainable Supabase mock for API routes                                                                                                                        |
| [design-system.md](docs/agents/design-system.md) | Token contract, CI guards, inventory of the primitives                                                                                                                               |


## Getting started

Requires **Node.js 22+**.

```bash
npm install
npm run dev        # http://localhost:3000
```

No environment variables are required. Set `NEXT_PUBLIC_SITE_URL` once the site has a real domain; canonical URLs, the sitemap and Open Graph tags are all derived from it.

| Script           | Purpose                                      |
| ---------------- | -------------------------------------------- |
| `npm run dev`    | Development server                           |
| `npm run build`  | Production build (static prerender)          |
| `npm start`      | Serve the production build                   |
| `npm test`       | Vitest in watch mode (`npx vitest run` once) |
| `npm run lint`   | ESLint                                       |
| `npm run format` | Prettier: write (`format:check` to verify)   |

CI ([`.github/workflows/main.yml`](.github/workflows/main.yml)) runs on every push and pull request: token guard → hex guard → format check → lint → tests → production build.

## Project structure

```text
src/
├── app/                 Routes (App Router): landing page, /blog, /kitchen-sink,
│                        error boundaries, robots.txt, sitemap.xml
├── components/
│   ├── ui/              Primitives, the reusable contract (Button, Card, Field, …)
│   ├── layout/          Page chrome: Container, Navbar, Footer, RootLayout
│   └── sections/        Landing-page sections; each keeps its copy in a const at the top
├── lib/                 site.ts (canonical URL), theme.ts (pre-paint script), blog.ts
├── styles/              theme.css (all tokens), tailwind.css (utilities), typography.css
└── fonts/               Mona Sans variable font (SIL OFL)
content/blog/            Markdown posts, rendered at build time
docs/agents/             Backend and design-system pattern library (table above)
docs/screenshots/        Images used in this README
```

### Rebranding

1. Replace the brand, accent and neutral color scales in **section 1** of `src/styles/theme.css`. Nothing else in that file changes.
2. If the neutral scale changed, update `THEME_COLOR_LIGHT` and `THEME_COLOR_DARK` in `src/lib/theme.ts`.
3. Rename the brand: `SITE_NAME` in `src/lib/site.ts`, and the wordmark in `src/components/ui/Logo.tsx`.
4. Open `/kitchen-sink` in both themes. Every primitive renders there, so anything wrong shows up there first.

<p align="center"><img alt="Kitchen sink — every Button variant and size" src="docs/screenshots/kitchen-sink.png" width="720"></p>

## Credits & license

- Some layout and motion components, including `GridPattern`, `GrayscaleTransitionImage`, `FadeIn`, `Border`, `StatList`, `PageLinks`, `Container` and `RootLayout`, are adapted from the [Tailwind Plus](https://tailwindcss.com/plus) "Studio" template by Tailwind Labs. They remain subject to Tailwind Labs' license terms.
- [Mona Sans](https://github.com/github/mona-sans) is used under the SIL Open Font License 1.1 ([`src/fonts/OFL.txt`](src/fonts/OFL.txt)).

**All rights reserved.** This repository is public so the work can be read and evaluated; it is not licensed for reuse. See [LICENSE](LICENSE).
