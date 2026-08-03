import { Layers, Paintbrush, SunMoon } from 'lucide-react'

import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { FadeIn, FadeInStagger } from '@/components/ui/FadeIn'
import { GradientBorder } from '@/components/ui/GradientBorder'
import { IconTile } from '@/components/ui/IconTile'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

const header = {
  eyebrow: 'Design system',
  title: 'A design system, not a coat of paint',
  lede: 'Most templates hardcode a palette and hope. Acme routes every color through named roles, so the system survives your rebrand — in both modes.',
}

const points = [
  {
    icon: Layers,
    title: 'Tokens, not hex codes',
    description:
      'Components speak in roles — canvas, surface, ink, hairline — never in palette literals. CI enforces it.',
  },
  {
    icon: SunMoon,
    title: 'Both modes from one map',
    description:
      'Light and dark read the same semantic names on different rungs of the same ramps. No dark-variant sprinkle.',
  },
  {
    icon: Paintbrush,
    title: 'Rebrand in one file',
    description:
      'Swap two color ramps in theme.css and every surface, ring, and shadow on the site follows.',
  },
]

const panelStats = [
  { label: 'Design tokens', value: '96', pct: 88 },
  { label: 'UI components', value: '40+', pct: 64 },
  { label: 'Hardcoded colors', value: '0', pct: 4 },
]

const panelBadges = [
  { label: '2 themes', tone: 'brand' as const },
  { label: '1 color map', tone: 'neutral' as const },
]

function StatRow({ label, value, pct }: (typeof panelStats)[number]) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-ink-subtle">{label}</span>
        <span className="font-display text-lg font-semibold text-ink">
          {value}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-sunken">
        <div
          className="brand-gradient h-full rounded-full"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export function Showcase() {
  return (
    <Section>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <SectionHeader eyebrow={header.eyebrow} title={header.title}>
            {header.lede}
          </SectionHeader>
          <FadeInStagger className="mt-8 space-y-4 sm:mt-10">
            {points.map(({ icon, title, description }) => (
              <FadeIn key={title}>
                <Card padding="sm" radius="md" interactive className="group">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <IconTile icon={icon} />
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-semibold text-ink sm:text-base">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm text-ink-muted sm:text-base">
                        {description}
                      </p>
                    </div>
                  </div>
                </Card>
              </FadeIn>
            ))}
          </FadeInStagger>
        </div>

        <FadeIn>
          <GradientBorder active="always" className="rounded-2xl">
            <Card padding="lg">
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-hairline-strong" />
                  <span className="size-2.5 rounded-full bg-hairline" />
                  <span className="size-2.5 rounded-full bg-hairline-subtle" />
                </div>
                <span className="text-xs text-ink-subtle">theme.css</span>
              </div>
              <div className="mt-6 space-y-5">
                {panelStats.map((stat) => (
                  <StatRow key={stat.label} {...stat} />
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-hairline pt-5">
                {panelBadges.map(({ label, tone }) => (
                  <Badge key={label} tone={tone}>
                    {label}
                  </Badge>
                ))}
              </div>
            </Card>
          </GradientBorder>
        </FadeIn>
      </div>
    </Section>
  )
}
