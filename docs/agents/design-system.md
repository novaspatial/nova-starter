# Design system

How the token layer works, what the semantic names mean, and what primitives exist. This is the one doc every UI change should pass through.

## The three-section contract (`src/styles/theme.css`)

The theme file has exactly three sections, and the boundary between them is the whole system:

1. **RAW RAMPS** — the only literal colors in the repo: an 11-step brand ramp, a 7-step accent ramp, an 11-step neutral ramp, plus the type scale, breakpoints, fonts, and animation timings. **A rebrand touches this section only.**
2. **`@theme` — the LIGHT semantic map.** Every value is a `var()` pointing into section 1. This is what generates the utilities (`bg-surface`, `ring-hairline`, `text-ink-muted`, …).
3. **`.dark` — the DARK semantic map.** Same variable names, different rungs of the same ramps. It overrides the variables `@theme` emitted, so every utility follows automatically — components almost never need a `dark:` variant.

Rule for sections 2 and 3: **no literal colors**. If you are typing a hex there, it belongs in section 1. (`#fff`/`#000` are permitted — they are the alpha-blend base for glass and overlays, not brand colors.)

Mode-switch values that are not colors (blur strength, glow opacity, grid opacity, the brand gradient) live in `:root` / `.dark` blocks outside `@theme`, because they are consumed by `@utility` recipes in `tailwind.css`, not by generated color utilities.

## The no-literal-colors rule

Never use a literal palette class in any `.ts`/`.tsx` — not in code, comments, or strings. Plain `text-white` / `bg-black` included. Every color goes through a semantic token. The one sanctioned exception: `via-white/15` in the primary button's shimmer sweep (a white glint over the brand gradient is mode-independent by nature).

CI enforces the floor with two guard greps (`.github/workflows/main.yml`):

```bash
# Guard 1 — no literal palette classes in components:
grep -rnE 'bg-white/|ring-white/|border-white/|text-white/|text-zinc-|bg-zinc-|violet-|purple-' src --include='*.tsx' --include='*.ts'

# Guard 2 — semantic sections of theme.css are literal-free
# (#fff/#000 excepted — alpha-blend bases):
awk '/SECTION 2/,0' src/styles/theme.css | grep -nE '#[0-9a-fA-F]{3,8}\b' | grep -vE '#fff\b|#000\b'
```

A match in either fails the build. The greps are the enforcement floor, not the full rule — a class the regex misses is still a violation.

## Token semantics

- **Ink hierarchy:** `ink` (primary text) → `ink-muted` (body) → `ink-subtle` (secondary/smallest real text) → `ink-faint`. **`ink-faint` is placeholder and disabled text ONLY** — it sits below AA on the light canvas and must never carry prose.
- **The always-dark navbar island:** `surface-inverse`, `surface-inverse-hover`, `surface-inverse-deep`, `hairline-inverse`, `ink-inverse`, `ink-inverse-strong`, and `brand-on-inverse` are identical in both modes — `.dark` deliberately does not override them. Anything that must sit legibly over media (the floating navbar, its popover) uses these and only these.
- **Elevation flips its mechanism between modes.** Dark elevates with **fill**: surfaces are white-alpha washes that brighten on hover, and `shadow-lift*` is a brand glow (black-on-black casts nothing). Light elevates with **shadow**: surfaces are near-white already, so the neutral drop shadow plus the hairline ring carry the story. Use `bg-surface* + ring-hairline* + shadow-lift*` together and both modes come out right.
- **`brand-text` crosses the ramp between modes** (dark rung on light, light rung on dark) — use it for brand-colored text; `brand` is for fills and strokes.
- **Status colors** (`danger`, `success`, `warning`) each pair with a `-tint` background; combine as `bg-danger-tint text-danger ring-1 ring-danger/20`.
- **`focus`** is the outline color for `focus-visible:outline-focus` — every interactive primitive uses it.
- `dark:` variants are rarely needed; the tokens flip. Reach for `dark:` only when the _structure_ differs between modes, not the color.

## Primitive inventory (`src/components/ui/`)

All named exports, imported as `@/components/ui/<Name>`:

- **`Button`** — `variant: 'primary' | 'secondary' | 'ghost'` (default `primary`), `size: 'sm' | 'md' | 'lg'`. Renders `<Link>` when `href` is present, else `<button>` (discriminated-union props). Primary carries the shimmer sweep.
- **`Card`** — `as?`, `padding: 'sm' | 'md' | 'lg'`, `radius: 'md' | 'lg'`, `interactive?`, `featured?`. Card must **not** claim the bare `group` class (it would hijack nested `IconTile` hovers); callers opt in via `className="group"`.
- **`IconTile`** — `icon`, `size: 'xs' | 'sm' | 'md' | 'lg'`, `shape: 'square' | 'circle'`, `tone: 'neutral' | 'brand'`. Scales on `group-hover` — pair with a `group` parent.
- **`Badge`** — `tone: 'neutral' | 'brand' | 'success' | 'warning' | 'danger'`, `size: 'sm' | 'md'`.
- **`IconButton`** — `label` (required; becomes `aria-label`), `size: 'xs' | 'sm' | 'md'`, `variant: 'outline' | 'ghost' | 'brand'`; children is the icon element.
- **`Field` / `TextArea`** — floating-label input/textarea; `label`, `stacked?`. The floating label **requires `placeholder=" "`** (single space) for the `peer-not-placeholder-shown:` mechanics — load-bearing, do not remove. Also exports `controlClassName`, the shared control recipe reused by `Select` and `NumberInput`.
- **`Select`** — generic `<T extends string>` Headless UI Listbox; trigger uses `controlClassName`, panel on `surface-popover`.
- **`NumberInput`**, **`Checkbox`** (React Aria), **`Pagination`** (`{ page, pageCount, onPageChange }`).
- **`Section`** — `id?`, `gap: 'none' | 'top' | 'y'`; wraps children in `Container` and adds `scroll-mt` when `id` is set.
- **`SectionHeader`** — `eyebrow?`, `title`, `level: 1 | 2`, `align: 'left' | 'center'`, `size: 'sm' | 'md' | 'lg'`; children render as the lede. Wraps itself in `FadeIn` but not `Container` (Section owns the container).
- **`GradientBorder`** — animated conic ring; `active: 'hover' | 'always'`, `innerClassName`.
- **`ThemeToggle`** — cycles light → dark → system; `variant?: 'outline' | 'ghost'`. Keeps `<html>` class, `colorScheme`, localStorage, and the `theme-color` meta in sync with `src/lib/theme.ts`.
- **`tones.ts`** — `Tone`, the `tones` slot map (rail/iconWrap/icon/eyebrow/note*), `overlaySurface`, `overlaySpring` — for banners, dialogs, and toasts.
- Supporting: **`Border`**, **`FadeIn` / `FadeInStagger`**, **`GridPattern`**, **`StatList` / `StatListItem`**, **`PageLinks`**, **`Callout`**, **`VideoBackground`**, **`GrayscaleTransitionImage`**, **`Logo` / `Logomark`** (`onInverse?` for the navbar island).

Layout (`src/components/layout/`): **`Container`** (polymorphic, double max-width), **`RootLayout`**, **`Navbar`** (the dark island), **`Footer`**, **`EmailCaptureForm`**.

## `/kitchen-sink` — the regression surface

Every primitive in every variant renders on `/kitchen-sink`. After any token change or rebrand: load it in **both themes** and inspect. New primitives and new variants must be added to the page in the same PR — if it isn't on the kitchen sink, it isn't regression-covered.
