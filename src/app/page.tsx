import { Container } from '@/components/layout/Container'
import { RootLayout } from '@/components/layout/RootLayout'
import { FadeIn } from '@/components/ui/FadeIn'
import { Hero } from '@/components/sections/Hero'
import { LogoCloud } from '@/components/sections/LogoCloud'
import { Features } from '@/components/sections/Features'
import { Showcase } from '@/components/sections/Showcase'
import { Steps } from '@/components/sections/Steps'
import { Highlights } from '@/components/sections/Highlights'
import { Testimonials } from '@/components/sections/Testimonials'
import { Pricing } from '@/components/sections/Pricing'
import { FAQ } from '@/components/sections/FAQ'
import { CTA } from '@/components/sections/CTA'

export default function Home() {
  return (
    <RootLayout>
      <Container className="relative mt-16 sm:mt-24 md:mt-36 xl:mt-44 3xl:mt-56">
        <FadeIn>
          <Hero />
        </FadeIn>
      </Container>
      <LogoCloud />
      <Features />
      <Showcase />
      <Steps />
      <Highlights />
      <Testimonials />
      <Pricing />
      <FAQ />
      <CTA />
    </RootLayout>
  )
}
