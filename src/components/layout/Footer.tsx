import Link from 'next/link'

import { Container } from '@/components/layout/Container'
import { EmailCaptureForm } from '@/components/layout/EmailCaptureForm'
import { FadeIn } from '@/components/ui/FadeIn'
import { Logo } from '@/components/ui/Logo'

type FooterNavLink = { title: string; href: string }
type FooterNavGroup = { title: string; links: FooterNavLink[] }

const navigation: FooterNavGroup[] = [
  {
    title: 'Product',
    links: [
      { title: 'Features', href: '/#features' },
      { title: 'How it works', href: '/#how-it-works' },
      { title: 'Pricing', href: '/#pricing' },
      { title: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { title: 'Blog', href: '/blog' },
      { title: 'Components', href: '/kitchen-sink' },
      {
        title: 'GitHub',
        href: 'https://github.com/novaspatial/nova-starter',
      },
    ],
  },
]

function FooterLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  if (href.startsWith('http')) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        className="transition hover:text-ink"
      >
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className="transition hover:text-ink">
      {children}
    </Link>
  )
}

function Navigation() {
  return (
    <nav>
      <ul role="list" className="grid grid-cols-2 gap-8">
        {navigation.map((section) => (
          <li key={section.title}>
            <div className="font-display text-sm font-semibold text-ink">
              {section.title}
            </div>
            <ul role="list" className="mt-4 text-sm text-ink-subtle">
              {section.links.map((link) => (
                <li key={link.title} className="mt-3">
                  <FooterLink href={link.href}>{link.title}</FooterLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Footer() {
  return (
    <Container as="footer" className="section-gap w-full">
      <FadeIn>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 border-t border-hairline pt-12 sm:pt-16 lg:grid-cols-2">
          <Navigation />
          <div className="flex lg:justify-end">
            <EmailCaptureForm />
          </div>
        </div>
        <div className="mt-16 mb-12 flex flex-wrap items-center justify-between gap-x-6 gap-y-4 sm:mt-20">
          <Link href="/" aria-label="Home">
            <Logo className="h-8" />
          </Link>
          <p className="text-sm text-ink-subtle">
            © {new Date().getFullYear()} Acme. All rights reserved.
          </p>
        </div>
      </FadeIn>
    </Container>
  )
}
