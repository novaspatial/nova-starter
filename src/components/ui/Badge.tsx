import clsx from 'clsx'

type BadgeProps = {
  tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger'
  size?: 'sm' | 'md'
  className?: string
  children: React.ReactNode
}

const sizes = {
  sm: 'px-3 py-1 text-xs',
  md: 'px-3.5 py-1.5 text-sm',
}

const tones = {
  neutral: 'bg-surface-strong text-ink-subtle ring-1 ring-hairline',
  brand:
    'brand-gradient font-semibold text-ink-on-brand ring-1 ring-brand-ring',
  success: 'bg-success-tint text-success ring-1 ring-success/20',
  warning: 'bg-warning-tint text-warning ring-1 ring-warning/20',
  danger: 'bg-danger-tint text-danger ring-1 ring-danger/20',
}

export function Badge({
  tone = 'neutral',
  size = 'sm',
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        sizes[size],
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
