import { Button } from '@/components/ui/Button'
import { FadeIn } from '@/components/ui/FadeIn'
import { Section } from '@/components/ui/Section'

const cta = {
  title: 'Ready to make it yours?',
  description:
    'Clone the template, swap one file of tokens, and ship a polished, accessible site this week.',
  action: 'Browse the components',
  href: '/kitchen-sink',
}

export function CTA() {
  return (
    <Section>
      <FadeIn>
        <div className="brand-gradient animate-gradient-shimmer rounded-4xl bg-[length:200%_auto] px-6 py-16 text-center sm:py-24">
          <h2 className="font-display text-3xl font-medium tracking-tight text-balance text-ink-on-brand sm:text-4xl lg:text-5xl">
            {cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-ink-on-brand/80 sm:mt-6 sm:text-lg">
            {cta.description}
          </p>
          <div className="mt-8 flex justify-center sm:mt-10">
            <Button variant="secondary" size="lg" href={cta.href}>
              {cta.action}
            </Button>
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}
