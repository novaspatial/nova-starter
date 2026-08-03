import { useId } from 'react'

import { Container } from '@/components/layout/Container'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'

const hero = {
  badge: 'v1.0 — now in beta',
  headline: 'Ship your next idea',
  highlight: 'twice as fast',
  lede: 'Acme is a Next.js starter built on a semantic token design system — light and dark from one color map, accessible primitives out of the box, and a rebrand that fits in a single file.',
  primaryCta: { label: 'Get started', href: '/#pricing' },
  secondaryCta: { label: 'Explore components', href: '/kitchen-sink' },
  checkmarks: [
    'Semantic design tokens',
    'Light & dark, no flash',
    'Accessible primitives',
    'One-file rebrand',
  ],
}

function CheckIcon() {
  // Minted per instance: this icon repeats, and a hardcoded gradient id is
  // invalid HTML once duplicated — every copy then resolves its fill against
  // whichever defs node the browser finds first.
  const gradientId = useId()

  return (
    <svg
      className="size-4 shrink-0 sm:size-5"
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="var(--color-brand-800)" />
          <stop offset="50%" stopColor="var(--color-brand-900)" />
          <stop offset="100%" stopColor="var(--color-accent-950)" />
        </linearGradient>
      </defs>
      <path
        fillRule="evenodd"
        d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
        clipRule="evenodd"
        fill={`url(#${gradientId})`}
      />
    </svg>
  )
}

export function Hero() {
  return (
    <section className="pt-28 sm:pt-36 lg:pt-44">
      <Container>
        <Badge tone="brand">{hero.badge}</Badge>
        <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold tracking-tight text-balance text-ink sm:text-6xl lg:text-7xl">
          {hero.headline}
          <br />
          <span className="animate-hero-glow bg-linear-to-r from-brand-400 via-accent-400 to-brand-400 bg-[length:200%_auto] bg-clip-text text-transparent">
            {hero.highlight}
          </span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-ink-muted sm:mt-6 sm:text-xl">
          {hero.lede}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
          <Button size="lg" href={hero.primaryCta.href}>
            {hero.primaryCta.label}
          </Button>
          <Button variant="secondary" size="lg" href={hero.secondaryCta.href}>
            {hero.secondaryCta.label}
          </Button>
        </div>
        <ul className="mt-8 grid max-w-xl grid-cols-1 gap-x-8 gap-y-3 sm:mt-10 sm:grid-cols-2">
          {hero.checkmarks.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-sm text-ink-muted sm:gap-3 sm:text-base"
            >
              <CheckIcon />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
