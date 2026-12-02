'use client'

import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react'
import { MinusSmallIcon, PlusSmallIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'
import type { ReactNode } from 'react'

import { FadeIn, FadeInStagger } from '@/components/ui/FadeIn'
import { IconTile } from '@/components/ui/IconTile'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'

const faqs: Array<{ question: string; answer: ReactNode }> = [
  {
    question: 'How do I rebrand the template?',
    answer:
      'Edit section 1 of src/styles/theme.css — two color ramps, an accent ramp, and a type scale. Every component reads semantic tokens that point into those ramps, so light and dark mode both follow automatically. No component files need to change.',
  },
  {
    question: 'How does dark mode work?',
    answer:
      'A tiny inline script sets the .dark class on the root element before first paint, so there is no flash of the wrong theme. The toggle cycles light, dark, and system, persists your choice in localStorage, and tracks the OS preference while set to system.',
  },
  {
    question: "What's included?",
    answer:
      '40+ accessible UI primitives, a full landing page (hero, features, steps, pricing, FAQ, and more), a blog scaffold, and a kitchen-sink page that renders every component for visual review.',
  },
  {
    question: 'What license does it ship under?',
    answer:
      'MIT. Use it in personal or commercial projects, modify anything, keep the copyright notice in the source — no attribution on the site itself required.',
  },
  {
    question: 'Does it come with a backend?',
    answer:
      'No — deliberately. The starter is a front-end foundation: forms expose onSubmit props with TODO comments where you wire in your own API, database, or email provider.',
  },
  {
    question: 'How do I deploy it?',
    answer:
      'It is a standard Next.js App Router project: push to GitHub and import into Vercel, or run next build and serve it on any Node host. No environment variables are required out of the box.',
  },
]

// IconTile renders a single icon component, so the open/closed pair is folded
// into one: Headless UI's data-open on the button (the `group`) picks a half.
function ToggleIcon({ className }: { className?: string }) {
  return (
    <>
      <PlusSmallIcon
        aria-hidden="true"
        className={clsx(className, 'group-data-open:hidden')}
      />
      <MinusSmallIcon
        aria-hidden="true"
        className={clsx(className, 'group-[&:not([data-open])]:hidden')}
      />
    </>
  )
}

export function FAQ() {
  return (
    <Section id="faq">
      <SectionHeader align="center" title="Frequently asked questions">
        Everything you need to know about the starter before you clone it.
      </SectionHeader>
      <FadeInStagger className="mx-auto mt-10 max-w-2xl divide-y divide-hairline sm:mt-16 3xl:max-w-3xl">
        {faqs.map((faq) => (
          <FadeIn
            key={faq.question}
            className="py-4 first:pt-0 last:pb-0 sm:py-5"
          >
            <Disclosure as="div">
              <dt>
                <DisclosureButton className="group flex w-full items-start justify-between gap-3 text-left sm:gap-6">
                  <span className="text-base/7 font-semibold text-ink transition-colors duration-200 group-hover:text-ink-muted">
                    {faq.question}
                  </span>
                  <IconTile
                    icon={ToggleIcon}
                    size="xs"
                    shape="circle"
                    className="mt-1"
                  />
                </DisclosureButton>
              </dt>
              <DisclosurePanel as="dd" className="mt-2 pr-8 sm:pr-12">
                <div className="space-y-2 text-base text-ink-muted">
                  {typeof faq.answer === 'string' ? (
                    <p>{faq.answer}</p>
                  ) : (
                    faq.answer
                  )}
                </div>
              </DisclosurePanel>
            </Disclosure>
          </FadeIn>
        ))}
      </FadeInStagger>
    </Section>
  )
}
