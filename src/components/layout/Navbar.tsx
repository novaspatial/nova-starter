'use client'

import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import {
  Popover,
  PopoverBackdrop,
  PopoverButton,
  PopoverPanel,
} from '@headlessui/react'
import clsx from 'clsx'
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { Container } from '@/components/layout/Container'
import { Button } from '@/components/ui/Button'
import { Logo, Logomark } from '@/components/ui/Logo'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

const navLinks = [
  { href: '/#features', label: 'Features' },
  { href: '/#how-it-works', label: 'How it works' },
  { href: '/#pricing', label: 'Pricing' },
  { href: '/#faq', label: 'FAQ' },
  { href: '/blog', label: 'Blog' },
  { href: '/kitchen-sink', label: 'Components' },
]

type NavLink = (typeof navLinks)[number]

function isNavLinkActive(pathname: string, href: string, activeHash?: string) {
  if (href.includes('#')) {
    return href.split('#')[1] === activeHash
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

function MobileNavItem({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <li>
      <PopoverButton as={Link} href={href} className="block py-1.5">
        {children}
      </PopoverButton>
    </li>
  )
}

function MobileNavigation({
  links,
  ...props
}: React.ComponentPropsWithoutRef<typeof Popover> & { links: NavLink[] }) {
  return (
    <Popover {...props}>
      <PopoverButton
        className="group flex items-center justify-center rounded-full bg-surface-inverse/90 p-2 shadow-lift-sm ring-1 ring-hairline-inverse backdrop-blur-sm hover:ring-ink-inverse-strong/20"
        aria-label="Open navigation menu"
      >
        <Bars3Icon className="h-4 w-4 text-ink-inverse group-hover:text-ink-inverse-strong" />
      </PopoverButton>
      <PopoverBackdrop
        transition
        className="fixed inset-0 z-50 bg-overlay backdrop-blur-xs duration-150 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in"
      />
      <PopoverPanel
        focus
        transition
        className="fixed inset-x-4 top-8 z-50 origin-top rounded-3xl bg-surface-inverse-deep p-6 ring-1 ring-hairline-inverse duration-150 data-closed:scale-95 data-closed:opacity-0 data-enter:ease-out data-leave:ease-in"
      >
        <div className="flex flex-row-reverse items-center justify-between">
          <PopoverButton aria-label="Close menu" className="-m-1 p-1">
            <XMarkIcon className="h-5 w-5 text-ink-inverse" />
          </PopoverButton>
          <h2 className="text-xs font-medium text-ink-inverse/70">
            Navigation
          </h2>
        </div>
        <nav className="mt-4">
          <ul className="-my-2 divide-y divide-hairline-inverse text-sm text-ink-inverse">
            {links.map(({ href, label }) => (
              <MobileNavItem key={href} href={href}>
                {label}
              </MobileNavItem>
            ))}
          </ul>
        </nav>
      </PopoverPanel>
    </Popover>
  )
}

function NavItem({
  href,
  children,
  activeHash = '',
}: {
  href: string
  children: React.ReactNode
  activeHash?: string
}) {
  const pathname = usePathname()
  const isActive = isNavLinkActive(pathname, href, activeHash)

  return (
    <li>
      <Link
        href={href}
        className={clsx(
          'relative block px-4 py-2.5 transition-all duration-300',
          isActive
            ? 'text-brand-on-inverse'
            : 'text-ink-inverse hover:text-brand-on-inverse',
        )}
      >
        {children}
        {isActive && (
          <span className="absolute inset-x-1 -bottom-px h-px bg-linear-to-r from-brand-on-inverse/0 via-brand-on-inverse/40 to-brand-on-inverse/0" />
        )}
      </Link>
    </li>
  )
}

function DesktopNavigation({
  links,
  activeHash,
  ...props
}: React.ComponentPropsWithoutRef<'nav'> & {
  links: NavLink[]
  activeHash: string
}) {
  return (
    <nav {...props}>
      <div className="relative rounded-full p-px shadow-lift-sm">
        <div
          className="absolute inset-0 animate-border-flow rounded-full"
          style={{
            background:
              'conic-gradient(from var(--border-angle, 0deg), transparent 60%, var(--color-brand-400) 78%, var(--color-accent-400) 82%, var(--color-brand-600) 90%, transparent 100%)',
          }}
        />
        <ul className="relative flex rounded-full bg-surface-inverse/90 px-4 text-base font-medium text-ink-inverse backdrop-blur-sm 3xl:px-6 3xl:text-lg">
          {links.map(({ href, label }) => (
            <NavItem key={href} href={href} activeHash={activeHash}>
              {label}
            </NavItem>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const [activeHash, setActiveHash] = useState('')

  // Hide the floating bar on scroll-down so it stops overlapping article
  // content; reveal it on scroll-up. Reduced-motion users get an instant snap.
  const { scrollY } = useScroll()
  const reduceMotion = useReducedMotion()
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)

  useMotionValueEvent(scrollY, 'change', (y) => {
    setHidden(y > lastScrollY.current && y > 96)
    lastScrollY.current = y
  })

  // Light up the hash link of whichever observed section covers the most
  // viewport. Re-runs per pathname because the sections mount per page.
  useEffect(() => {
    const sectionIds = navLinks
      .filter((link) => link.href.includes('#'))
      .map((link) => link.href.split('#')[1])

    if (sectionIds.length === 0) return

    const intersectingMap = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            intersectingMap.set(entry.target.id, entry.intersectionRatio)
          } else {
            intersectingMap.delete(entry.target.id)
          }
        })

        let maxRatio = 0
        let best = ''
        intersectingMap.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio
            best = id
          }
        })
        setActiveHash(best)
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1.0] },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])

  return (
    <motion.header
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={
        reduceMotion ? { duration: 0 } : { duration: 0.25, ease: 'easeInOut' }
      }
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex pt-4 sm:pt-6"
    >
      <Container className="w-full">
        <div className="relative flex items-center gap-3 sm:gap-4">
          <div className="flex flex-1">
            <Link
              href="/"
              aria-label="Home"
              className="pointer-events-auto shrink-0 transition-all duration-300 ease-out hover:scale-105 hover:drop-shadow-[0_0_14px_var(--color-brand-ring-hover)]"
            >
              <Logomark className="h-10 sm:hidden" />
              {/* The logo sits over the CANVAS, not the dark nav pill —
                  fill-ink flips per mode; onInverse would vanish on a light
                  canvas. */}
              <Logo className="hidden h-14 sm:block 3xl:h-18" />
            </Link>
          </div>
          <div className="hidden nav:flex nav:justify-center">
            <DesktopNavigation
              className="pointer-events-auto"
              links={navLinks}
              activeHash={activeHash}
            />
          </div>
          <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
            <div className="pointer-events-auto">
              <ThemeToggle variant="ghost" />
            </div>
            <div className="pointer-events-auto hidden nav:block">
              <Button size="sm" href="/#pricing">
                Get started
              </Button>
            </div>
            <MobileNavigation
              className="pointer-events-auto nav:hidden"
              links={navLinks}
            />
          </div>
        </div>
      </Container>
    </motion.header>
  )
}
