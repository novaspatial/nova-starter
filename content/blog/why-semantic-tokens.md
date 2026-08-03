---
title: Why semantic tokens beat literal utility colors
date: 2026-07-22
description: text-zinc-400 says what a color is. text-ink-subtle says what it is for. That one-word difference is what makes dark mode, rebrands, and code review tractable.
author: Acme Team
---

Tailwind's literal palette is a great *ingredient* and a poor *vocabulary*. A class like `text-zinc-400` tells you exactly which pigment is on screen and nothing about whether it belongs there. This template's components never use the literal palette; they use a small set of semantic tokens, and everything pleasant about working in the codebase follows from that choice.

## Naming the role, not the pigment

Every token in `theme.css` names a job. Text is **ink**, backgrounds are
**surfaces**, borders are **hairlines**, and the page itself is the
**canvas**. Once you know the vocabulary, a class list reads like a sentence
instead of a paint inventory:

| Literal class     | Semantic token     | Role it names               |
| ----------------- | ------------------ | --------------------------- |
| `text-zinc-400`   | `text-ink-subtle`  | Secondary text              |
| `text-zinc-300`   | `text-ink-muted`   | Body copy                   |
| `bg-white/5`      | `bg-surface`       | Raised card fill            |
| `ring-white/10`   | `ring-hairline`    | Border, ring, divider       |
| `text-violet-400` | `text-brand-text`  | Brand-colored copy          |

The roles also carry rules the raw palette can't express. `ink-faint`, for
instance, sits below AA contrast for prose in light mode — so the token's
contract is **placeholder and disabled text only**. A literal `text-zinc-500`
carries no such warning; it just looks fine in whichever mode you happened to
be previewing.

## Dark mode without `dark:`

With literal colors, dark mode is a second color system interleaved into the
first, line by line:

```tsx
// Literal palette: two decisions on every line, forever
<p className="text-zinc-600 dark:text-zinc-300">
  <span className="border-zinc-200 dark:border-white/10" />
</p>

// Semantic tokens: one decision, both modes
<p className="text-ink-muted">
  <span className="border-hairline" />
</p>
```

The token version isn't just shorter — it's *correct by construction*. The
light and dark values of `ink-muted` were chosen once, next to each other, in
`theme.css`. They can't drift apart across a hundred call sites, and a
component written today inherits both modes without its author thinking about
dark mode at all.

> A palette name answers "which hex is this?". A token name answers "is body
> text allowed to use this?" — and only the second one is a design decision.

## Three layers, one direction

The system is a strict one-way stack:

1. **Raw ramps** — literal hex values, confined to one section of one file.
2. **Semantic maps** — light and dark bindings from role names to ramp rungs.
3. **Components** — utilities like `bg-surface-strong` and `text-ink`,
   consuming roles only.

Dependencies point downward only. Components never reach past the semantic
layer into a ramp, which is precisely why
[a rebrand is a one-file edit](/blog/rebranding-in-one-file): layer 1 changes,
layers 2 and 3 don't.

### What review gets out of it

- A literal palette class in a diff is *always* a finding — no judgment call,
  and simple enough that CI does it with a grep.
- Contrast reasoning happens once per token, not once per usage.
- New surfaces get a name and a pair of values before they get used, so the
  design vocabulary grows deliberately instead of by accretion.

The mechanism is plain [Tailwind v4 theming](https://tailwindcss.com/docs/theme)
— CSS variables feeding `@theme`. The discipline, not the technology, is the
feature.
