import clsx from 'clsx'

import { Container } from '@/components/layout/Container'

export function Section({
  id,
  gap = 'top',
  className,
  children,
}: {
  id?: string
  gap?: 'none' | 'top' | 'y'
  className?: string
  children: React.ReactNode
}) {
  return (
    <section
      id={id}
      className={clsx(
        gap === 'top' && 'section-gap',
        gap === 'y' && 'section-gap-y',
        // Hash-link targets land below the floating navbar, not under it.
        id && 'scroll-mt-28',
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  )
}
