import clsx from 'clsx'

type CardProps = {
  as?: React.ElementType
  padding?: 'sm' | 'md' | 'lg'
  radius?: 'md' | 'lg'
  interactive?: boolean
  featured?: boolean
  className?: string
  children: React.ReactNode
} & React.HTMLAttributes<HTMLElement>

const paddings = {
  sm: 'p-4',
  md: 'p-5 sm:p-7 3xl:p-9',
  lg: 'p-6 sm:p-9 3xl:p-11',
}

const radii = {
  md: 'rounded-xl',
  lg: 'rounded-2xl',
}

export function Card({
  as: Component = 'div',
  padding = 'md',
  radius = 'lg',
  interactive = false,
  featured = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Component
      className={clsx(
        // Never claim the bare `group` class here — it would hijack every
        // nested IconTile's group-hover. Callers opt in via className="group".
        'glass ring-1 ring-hairline transition-all duration-300',
        radii[radius],
        paddings[padding],
        interactive &&
          'hover:bg-surface-hover hover:shadow-lift hover:ring-hairline-strong',
        featured && 'shadow-lift-lg ring-brand-ring',
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
