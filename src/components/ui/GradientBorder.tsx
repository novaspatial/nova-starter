import clsx from 'clsx'

// The angle is a registered @property (see tailwind.css) so
// animate-border-flow can sweep it 0→360deg; the gradient itself must be
// inline because Tailwind cannot parameterize conic stops with a custom
// animated variable.
const conicRing = {
  background:
    'conic-gradient(from var(--border-angle, 0deg), transparent, var(--color-brand), var(--color-accent-400), transparent)',
}

export function GradientBorder({
  className,
  innerClassName,
  children,
  active = 'hover',
}: {
  className?: string
  innerClassName?: string
  children: React.ReactNode
  active?: 'hover' | 'always'
}) {
  return (
    // Named group: a bare `group` here would hijack the plain group-hover
    // styles of nested primitives (IconTile inside a framed Card).
    <div className={clsx('group/gb relative p-px', className)}>
      <div
        aria-hidden="true"
        className={clsx(
          'absolute inset-0 animate-border-flow rounded-[inherit]',
          active === 'hover' &&
            'opacity-0 transition-opacity duration-300 group-hover/gb:opacity-100',
        )}
        style={conicRing}
      />
      <div
        className={clsx('relative rounded-[inherit] bg-canvas', innerClassName)}
      >
        {children}
      </div>
    </div>
  )
}
