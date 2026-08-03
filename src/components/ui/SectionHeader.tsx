import clsx from 'clsx'

import { FadeIn } from '@/components/ui/FadeIn'

const titleSizes = {
  sm: 'text-xl font-semibold sm:text-2xl 3xl:text-3xl',
  md: 'text-2xl font-medium sm:text-4xl lg:text-5xl 3xl:text-6xl',
  lg: 'text-3xl font-medium sm:text-5xl lg:text-6xl 3xl:text-7xl',
}

export function SectionHeader({
  eyebrow,
  title,
  children,
  level = 2,
  align = 'left',
  size = 'md',
  className,
}: {
  eyebrow?: string
  title: string
  children?: React.ReactNode
  level?: 1 | 2
  align?: 'left' | 'center'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const Heading = level === 1 ? 'h1' : 'h2'

  return (
    <FadeIn
      className={clsx(
        align === 'center'
          ? 'mx-auto max-w-3xl text-center 3xl:max-w-4xl'
          : 'max-w-2xl 3xl:max-w-3xl',
        className,
      )}
    >
      <Heading>
        {eyebrow && (
          <>
            <span className="mb-4 block font-display text-sm font-semibold text-brand-text sm:mb-6 sm:text-base">
              {eyebrow}
            </span>
            <span className="sr-only"> - </span>
          </>
        )}
        <span
          className={clsx(
            'block font-display tracking-tight text-balance text-ink',
            titleSizes[size],
          )}
        >
          {title}
        </span>
      </Heading>
      {children && (
        <div className="mt-4 text-base text-ink-muted sm:mt-6 sm:text-xl 3xl:text-2xl">
          {children}
        </div>
      )}
    </FadeIn>
  )
}
