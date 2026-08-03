import { Card } from '@/components/ui/Card'
import { FadeIn, FadeInStagger } from '@/components/ui/FadeIn'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

const testimonials = [
  {
    quote:
      'We swapped the two color ramps, dropped in our logo, and had a launch page that looked custom-built by the end of the day.',
    name: 'Alex Rivera',
    role: 'Head of Engineering, Northwind',
    initials: 'AR',
  },
  {
    quote:
      'Dark mode, focus rings, reduced motion — the details we usually bolt on at the end were already handled. We just wrote our copy.',
    name: 'Sam Chen',
    role: 'CTO, Hexlab',
    initials: 'SC',
  },
  {
    quote:
      'The token layer is the real product. Our designers tune one CSS file and every component follows — no drift, no hex hunting.',
    name: 'Jordan Blake',
    role: 'Design Lead, Meridian',
    initials: 'JB',
  },
]

export function Testimonials() {
  return (
    <Section>
      <SectionHeader
        align="center"
        eyebrow="Testimonials"
        title="Loved by teams that ship"
      >
        Teams use the starter to skip the first month of design-system work.
      </SectionHeader>
      <FadeInStagger className="mt-10 grid grid-cols-1 gap-6 sm:mt-16 lg:grid-cols-3 3xl:gap-8">
        {testimonials.map((testimonial) => (
          <FadeIn key={testimonial.name} className="h-full">
            <Card as="figure" className="flex h-full flex-col">
              <blockquote className="flex-1 text-base text-ink-muted">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="brand-gradient-soft flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-ink-on-brand">
                  {testimonial.initials}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">
                    {testimonial.name}
                  </span>
                  <span className="block text-sm text-ink-subtle">
                    {testimonial.role}
                  </span>
                </span>
              </figcaption>
            </Card>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Section>
  )
}
