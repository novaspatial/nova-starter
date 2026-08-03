import clsx from 'clsx'

type IconButtonProps = {
  label: string
  size?: 'xs' | 'sm' | 'md'
  variant?: 'outline' | 'ghost' | 'brand'
} & Omit<React.ComponentPropsWithoutRef<'button'>, 'aria-label'>

const sizes = {
  xs: 'size-5 rounded-md',
  sm: 'size-7 rounded-lg',
  md: 'size-9 rounded-xl',
}

const variants = {
  outline:
    'border border-hairline bg-surface-strong text-ink-subtle hover:border-brand-ring-hover hover:bg-brand-tint-hover hover:text-ink',
  ghost: 'text-ink-subtle hover:bg-surface-strong hover:text-ink',
  brand:
    'brand-gradient brand-gradient-hover text-ink-on-brand ring-1 ring-brand-ring',
}

export function IconButton({
  label,
  size = 'md',
  variant = 'outline',
  className,
  children,
  ...buttonProps
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={clsx(
        'flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:pointer-events-none disabled:opacity-40',
        sizes[size],
        variants[variant],
        className,
      )}
      {...buttonProps}
    >
      {children}
    </button>
  )
}
