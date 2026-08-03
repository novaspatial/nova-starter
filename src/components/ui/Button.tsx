import clsx from 'clsx'
import Link from 'next/link'

type ButtonProps = {
  variant?: 'primary' | 'secondary' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
} & (
  | React.ComponentPropsWithoutRef<typeof Link>
  | (React.ComponentPropsWithoutRef<'button'> & { href?: undefined })
)

const sizes = {
  sm: 'h-8 px-4 text-sm',
  md: 'h-10 px-5 text-sm sm:h-11 sm:px-6 sm:text-base',
  lg: 'h-12 px-7 text-base sm:px-8 sm:text-lg',
}

const variants = {
  primary:
    'brand-gradient brand-gradient-hover text-ink-on-brand ring-1 ring-brand-ring hover:scale-[1.03] hover:ring-brand-ring-hover hover:shadow-lift',
  secondary:
    'bg-surface-strong text-ink ring-1 ring-hairline backdrop-blur-sm hover:bg-surface-strong-hover hover:ring-hairline-strong hover:shadow-lift-sm',
  ghost: 'text-ink-muted hover:bg-surface-strong hover:text-ink',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  className = clsx(
    'group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:opacity-50',
    sizes[size],
    variants[variant],
    className,
  )

  const inner = (
    <>
      {variant === 'primary' && (
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
      )}
      {children}
    </>
  )

  if (typeof props.href === 'undefined') {
    return (
      <button className={className} {...props}>
        {inner}
      </button>
    )
  }

  return (
    <Link className={className} {...props}>
      {inner}
    </Link>
  )
}
