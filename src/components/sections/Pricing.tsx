import { Check } from 'lucide-react'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FadeIn, FadeInStagger } from '@/components/ui/FadeIn'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Everything you need to launch a side project.',
    features: [
      'All 40+ components',
      'Landing page & blog',
      'Light & dark themes',
      'Community support',
    ],
    cta: 'Get started',
    href: '#',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: 'per month',
    description: 'For teams shipping production sites.',
    features: [
      'Everything in Starter',
      'Priority support',
      'Figma design kit',
      'Unlimited projects',
      'Early access to new sections',
    ],
    cta: 'Start free trial',
    href: '#',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'annual billing',
    description: 'Security reviews, SSO, and a direct line to us.',
    features: [
      'Everything in Pro',
      'SSO & audit logs',
      'Custom components',
      'Dedicated support channel',
    ],
    cta: 'Contact sales',
    href: 'mailto:hello@example.com',
    featured: false,
  },
]

export function Pricing() {
  return (
    <Section id="pricing">
      <SectionHeader
        align="center"
        eyebrow="Pricing"
        title="Simple pricing, no surprises"
      >
        Free while you build. Upgrade when the project becomes the product.
      </SectionHeader>
      <FadeInStagger className="mt-10 grid grid-cols-1 gap-6 sm:mt-16 lg:grid-cols-3 3xl:gap-8">
        {tiers.map((tier) => (
          <FadeIn key={tier.name} className="h-full">
            <Card
              padding="lg"
              featured={tier.featured}
              className="relative flex h-full flex-col"
            >
              {tier.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <Badge tone="brand">Most popular</Badge>
                </div>
              )}
              <h3 className="font-display text-lg font-semibold text-ink">
                {tier.name}
              </h3>
              <p className="mt-2 text-sm text-ink-subtle">{tier.description}</p>
              <p className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                  {tier.price}
                </span>
                <span className="text-sm text-ink-subtle">{tier.period}</span>
              </p>
              <ul role="list" className="mt-8 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm text-ink-muted"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-success"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                variant={tier.featured ? 'primary' : 'secondary'}
                href={tier.href}
                className="mt-8 w-full"
              >
                {tier.cta}
              </Button>
            </Card>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Section>
  )
}
