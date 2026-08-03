import { Activity, Blocks, Gauge, SunMoon } from 'lucide-react'

import { FadeIn, FadeInStagger } from '@/components/ui/FadeIn'
import { IconTile } from '@/components/ui/IconTile'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

const stats = [
  { icon: Activity, value: '99.9%', label: 'Uptime' },
  { icon: Gauge, value: '<50ms', label: 'Cold start' },
  { icon: Blocks, value: '40+', label: 'Components' },
  { icon: SunMoon, value: '2', label: 'Themes' },
]

export function Highlights() {
  return (
    <Section>
      <SectionHeader align="center" title="By the numbers" />
      <FadeInStagger className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-8 sm:mt-16 sm:grid-cols-4 sm:gap-10 3xl:max-w-5xl 3xl:gap-14">
        {stats.map(({ icon: Icon, value, label }) => (
          <FadeIn key={label}>
            <div className="group flex flex-col items-center gap-3 text-center sm:gap-4">
              <IconTile icon={Icon} size="lg" shape="circle" />
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl 3xl:text-4xl">
                  {value}
                </p>
                <p className="mt-1 text-sm text-ink-subtle transition-colors duration-300 group-hover:text-ink">
                  {label}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Section>
  )
}
