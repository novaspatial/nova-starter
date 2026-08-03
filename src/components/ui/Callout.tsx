import clsx from 'clsx'

export function Callout({
  title,
  children,
  className,
}: {
  title?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={clsx(
        'rounded-2xl bg-surface-strong p-6 ring-1 ring-hairline',
        className,
      )}
    >
      {title && (
        <p className="font-display text-sm font-bold tracking-widest text-ink uppercase">
          {title}
        </p>
      )}
      <div className={clsx('text-ink-muted', title && 'mt-4')}>{children}</div>
    </div>
  )
}
