import clsx from 'clsx'
import { useId } from 'react'

// Placeholder Acme mark echoing /favicon.svg's triangle "A". The glow reads
// through --logo-glow-opacity so it brightens in dark mode without a `dark:`.
export function Logomark(props: React.ComponentPropsWithoutRef<'svg'>) {
  const id = useId()

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <path
        d="M8 24 L16 8 L24 24 M11.5 17 L20.5 17"
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-brand"
        filter={`url(#${id}-glow)`}
      />
      <defs>
        <filter id={`${id}-glow`} x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="1.5"
            floodColor="var(--color-brand)"
            floodOpacity="var(--logo-glow-opacity)"
          />
        </filter>
      </defs>
    </svg>
  )
}

export function Logo({
  className,
  onInverse = false,
  ...props
}: React.ComponentPropsWithoutRef<'svg'> & {
  // The navbar island stays dark in both modes, so the wordmark there
  // ignores `fill-ink` and pins to the inverse-strong ink.
  onInverse?: boolean
}) {
  return (
    <svg
      viewBox="0 0 84 32"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <Logomark preserveAspectRatio="xMinYMid meet" />
      <text
        className={clsx(
          'font-display',
          onInverse ? 'fill-ink-inverse-strong' : 'fill-ink',
        )}
        x="30"
        y="23"
        fontSize="18"
        fontWeight="600"
        letterSpacing="-0.02em"
      >
        Acme
      </text>
    </svg>
  )
}
