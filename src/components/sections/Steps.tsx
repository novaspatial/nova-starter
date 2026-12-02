import {
  ChartBarIcon,
  CodeBracketIcon,
  RocketLaunchIcon,
  SwatchIcon,
} from '@heroicons/react/24/outline'
import clsx from 'clsx'

import { Button } from '@/components/ui/Button'
import { FadeIn } from '@/components/ui/FadeIn'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

const header = {
  eyebrow: 'How it works',
  title: 'From clone to launch in an afternoon',
  lede: 'Four steps between this template and your product — no design phase required.',
}

const steps = [
  {
    number: 1,
    icon: CodeBracketIcon,
    title: 'Connect',
    description:
      'Clone the template, run the dev server, and connect your repo. Both themes work on first boot — there is no setup step.',
  },
  {
    number: 2,
    icon: SwatchIcon,
    title: 'Configure',
    description:
      'Swap the brand and neutral ramps in theme.css, drop in your logo, and edit the content consts at the top of each section file.',
  },
  {
    number: 3,
    icon: RocketLaunchIcon,
    title: 'Launch',
    description:
      'Push to your host of choice. Static-friendly pages, no theme flash on load, and accessible primitives from the first request.',
  },
  {
    number: 4,
    icon: ChartBarIcon,
    title: 'Measure',
    description:
      'Wire up analytics and email capture, then iterate — copy lives in plain data consts, so content changes never touch markup.',
  },
]

const cta = { label: 'Start free', href: '/#pricing' }

function TimelineStep({
  step,
  index,
}: {
  step: (typeof steps)[number]
  index: number
}) {
  const Icon = step.icon
  const isEven = index % 2 === 0

  return (
    <FadeIn>
      <div className="group relative flex items-center justify-center lg:justify-start">
        {/* Timeline line (hidden on mobile, visible on desktop) */}
        <div className="absolute top-0 left-1/2 hidden h-full w-px -translate-x-1/2 bg-linear-to-b from-hairline-strong via-hairline to-hairline-strong lg:block" />

        {/* Number circle */}
        <div className="absolute top-2 left-1/2 z-10 flex size-7 -translate-x-1/2 items-center justify-center rounded-full brand-gradient-soft text-[10px] font-bold text-ink-on-brand ring-1 ring-brand-ring transition-all duration-300 group-hover:scale-110 group-hover:ring-brand-ring-hover sm:top-4 sm:size-10 sm:text-sm lg:top-6 3xl:size-12 3xl:text-base">
          {step.number}
        </div>

        {/* Card container */}
        <div
          className={clsx(
            'mx-auto max-w-lg px-1 pt-8 sm:px-6 sm:pt-14 md:pt-10 lg:mx-0 lg:w-1/2 lg:max-w-none lg:pt-0',
            isEven ? 'lg:pr-12 xl:pr-16' : 'lg:ml-auto lg:pl-12 xl:pl-16',
          )}
        >
          <div className="group min-w-0 rounded-lg glass p-2.5 ring-1 ring-hairline transition-all duration-300 hover:-translate-y-1 hover:bg-surface-hover hover:shadow-lift hover:ring-hairline-strong sm:rounded-xl sm:p-5 3xl:p-6">
            {/* Header row: title + icon */}
            <div className="relative min-w-0 sm:flex sm:items-center sm:justify-between sm:gap-3">
              <h3 className="min-w-0 truncate text-center font-display text-xs font-semibold text-ink sm:text-left sm:text-lg 3xl:text-xl">
                {step.title}
              </h3>
              <div className="absolute top-0 right-0 flex size-6 shrink-0 items-center justify-center rounded-md bg-surface-strong ring-1 ring-hairline transition-all duration-300 group-hover:scale-110 group-hover:bg-surface-strong-hover group-hover:ring-hairline-strong sm:static sm:size-8 sm:rounded-lg 3xl:size-9">
                <Icon className="size-3 text-ink-muted transition-all duration-300 group-hover:scale-105 group-hover:text-ink sm:size-5 3xl:size-5" />
              </div>
            </div>

            {/* Description */}
            <p className="mt-1.5 text-center text-[11px] leading-relaxed text-ink-muted sm:text-left sm:text-base 3xl:text-lg">
              {step.description}
            </p>
          </div>
        </div>
      </div>
    </FadeIn>
  )
}

export function Steps() {
  return (
    <Section id="how-it-works" gap="y">
      <SectionHeader
        eyebrow={header.eyebrow}
        title={header.title}
        align="center"
      >
        {header.lede}
      </SectionHeader>

      {/* Timeline */}
      <div className="relative mx-auto mt-4 max-w-5xl sm:mt-10 md:mt-12 3xl:mt-16">
        <div className="space-y-4 sm:space-y-6 md:space-y-8 lg:space-y-12 3xl:space-y-16">
          {steps.map((step, index) => (
            <TimelineStep key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>

      {/* CTA Button */}
      <FadeIn>
        <div className="mt-4 flex justify-center px-2 sm:mt-10 3xl:mt-12">
          <Button href={cta.href}>{cta.label}</Button>
        </div>
      </FadeIn>
    </Section>
  )
}
