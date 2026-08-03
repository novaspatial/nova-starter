---
title: Rebranding in one file
date: 2026-07-29
description: Every color in this template resolves to three ramps at the top of theme.css. Swap those hex values and the whole site — light mode and dark mode both — wears your brand.
author: Acme Team
---

Most starters make you rebrand with find-and-replace. You grep for `violet`, discover it appears in ninety-one class names across forty files, and spend an afternoon deciding which of them were actually "the brand" and which were a hover state someone eyeballed at 2am. This template was built so that a rebrand is an edit to **one section of one file**: `src/styles/theme.css`.

## The three sections of theme.css

The file is split into three sections, and the split is the whole trick:

1. **Raw ramps** — a brand ramp, an accent ramp, and a neutral ramp, each a
   run of literal hex values. These are the *only* literal colors in the
   repository.
2. **The light semantic map** — a `@theme` block where every value is a
   `var()` pointing into section 1. This is what generates utilities like
   `bg-surface` and `text-ink-muted`.
3. **The dark semantic map** — a `.dark` block with the *same names* bound to
   different rungs of the same ramps. Flip the class on `<html>` and every
   utility follows automatically.

> If you are typing a hex value anywhere outside section 1, it belongs in
> section 1. That rule is what keeps the rebrand a one-file operation — and
> CI enforces it.

Because sections 2 and 3 only ever *reference* the ramps, they are theme
logic, not brand data. You should never need to touch them.

## Step by step

1. Pick a new brand ramp — any of the
   [Tailwind color scales](https://tailwindcss.com/docs/colors) works, or
   generate your own 50–950 run from a brand hex.
2. Replace the eleven `--color-brand-*` values in section 1.
3. Replace the `--color-accent-*` values, or set them equal to the brand ramp
   for a monochromatic look. The accent is the second stop in the signature
   gradient and the warm end of the background mesh.
4. Optionally swap the neutral ramp — zinc by default, but slate or stone
   shift the whole site's temperature.
5. Run the site in both modes and check contrast on `text-brand-text`, which
   deliberately crosses the ramp: 700 in light, 300 in dark.

Here is the entire diff surface of a rebrand to, say, a blue brand:

```css
/* SECTION 1 — swap whole ramps, not individual rungs */
--color-brand-50: #eff6ff;
--color-brand-100: #dbeafe;
--color-brand-200: #bfdbfe;
--color-brand-300: #93c5fd;
--color-brand-400: #60a5fa;
--color-brand-500: #3b82f6;
--color-brand-600: #2563eb;
--color-brand-700: #1d4ed8;
--color-brand-800: #1e40af;
--color-brand-900: #1e3a8a;
--color-brand-950: #172554;
```

### What each ramp is for

| Ramp                | Default | What it drives                              |
| ------------------- | ------- | ------------------------------------------- |
| `--color-brand-*`   | Violet  | CTAs, focus rings, links, glows, shadows    |
| `--color-accent-*`  | Purple  | Gradient second stop, background mesh       |
| `--color-neutral-*` | Zinc    | Canvas, surfaces, hairlines, ink            |

## What you never touch

- **Components.** No `.tsx` file contains a palette class, so none of them
  care what the ramps hold.
- **Dark mode.** Section 3 re-binds the same token names, so both modes
  rebrand from the same edit.
- **Elevation.** Shadows are built from ramp variables too — in dark mode the
  card "shadow" is a brand-colored glow, and it follows the new brand for
  free.
- **The type scale.** It lives in section 1 as well, so retuning headings is
  the same kind of edit — but it's independent of color.

The reason this works at all is that components speak in roles (`ink`,
`surface`, `hairline`) rather than pigments. That naming discipline is its
own topic — [why semantic tokens beat literal utility
colors](/blog/why-semantic-tokens) walks through it.
