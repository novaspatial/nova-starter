import { FadeIn } from '@/components/ui/FadeIn'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

type Logo = {
  name: string
  // Rendered width of the wordmark in viewBox units — the knob for optical
  // weight, since textLength stretches each name to fill it exactly.
  width: number
}

const logos: Logo[] = [
  { name: 'Meridian', width: 132 },
  { name: 'Hexlab', width: 102 },
  { name: 'Northwind', width: 150 },
  { name: 'Quanta', width: 106 },
  { name: 'Fablecraft', width: 152 },
  { name: 'Orbital', width: 104 },
  { name: 'Lumen&Co', width: 144 },
  { name: 'Vantage', width: 120 },
]

function Wordmark({ name, width }: Logo) {
  return (
    <svg
      viewBox={`0 0 ${width} 32`}
      className="h-6 w-auto shrink-0 sm:h-8"
      role="img"
      aria-label={name}
    >
      {/* textLength pins each mark to its declared width, so row length (and
          the marquee loop seam) is deterministic across font fallbacks. */}
      <text
        x="0"
        y="24"
        textLength={width}
        lengthAdjust="spacingAndGlyphs"
        fontSize={22}
        fontWeight={600}
        fill="currentColor"
        className="font-display"
      >
        {name}
      </text>
    </svg>
  )
}

export function LogoCloud() {
  return (
    <Section>
      <SectionHeader size="sm" title="Trusted by product teams everywhere" />
      <FadeIn>
        <div className="group relative mt-6 overflow-hidden border-t border-hairline pt-6 sm:mt-8 sm:pt-8">
          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-canvas to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-canvas to-transparent" />

          {/* Both gaps must stay 3.5rem: the marquee keyframe translates by
              calc(-100% - 3.5rem), so any other gap breaks the loop seam. */}
          <div className="flex gap-x-14">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex shrink-0 animate-marquee items-center gap-x-14 text-ink-faint group-hover:pause"
              >
                {logos.map((logo) => (
                  <Wordmark key={logo.name} {...logo} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}
