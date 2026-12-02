import { ShieldCheck, TrendingUp, Zap } from 'lucide-react'

import { Card } from '@/components/ui/Card'
import { FadeIn, FadeInStagger } from '@/components/ui/FadeIn'
import { IconTile } from '@/components/ui/IconTile'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

const header = {
  eyebrow: 'Features',
  title: 'Everything you need to ship',
  lede: 'A landing page, a blog, and a component kit that already agree with each other — batteries included, opinions optional.',
}

const features = [
  {
    icon: Zap,
    title: 'Fast by default',
    description:
      'Server components, streaming, and zero runtime CSS. The fast path is the default path, not an optimization pass you do later.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure by design',
    description:
      'Strict TypeScript, accessible primitives, and no third-party scripts. What ships to your users is exactly what you wrote.',
  },
  {
    icon: TrendingUp,
    title: 'Built to scale',
    description:
      'Every color routes through a semantic token layer, so the thousandth component lands as consistent as the first — no drift, no overrides.',
  },
]

export function Features() {
  return (
    <Section id="features">
      <SectionHeader
        eyebrow={header.eyebrow}
        title={header.title}
        align="center"
      >
        {header.lede}
      </SectionHeader>
      <FadeInStagger className="mt-10 grid grid-cols-1 gap-6 sm:mt-16 sm:gap-8 md:grid-cols-3">
        {features.map(({ icon, title, description }) => (
          <FadeIn key={title} className="h-full">
            <Card interactive className="group h-full">
              <IconTile icon={icon} tone="brand" />
              <h3 className="mt-4 font-display text-lg font-semibold text-ink sm:mt-5 sm:text-xl">
                {title}
              </h3>
              <p className="mt-2 text-sm text-ink-muted sm:text-base">
                {description}
              </p>
            </Card>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Section>
  )
}
