import clsx from 'clsx'

type ContainerProps<T extends React.ElementType> = {
  as?: T
  className?: string
  children: React.ReactNode
}

export function Container<T extends React.ElementType = 'div'>({
  as,
  className,
  children,
  ...props
}: Omit<React.ComponentPropsWithoutRef<T>, keyof ContainerProps<T>> &
  ContainerProps<T>) {
  const Component = as ?? 'div'

  return (
    <Component
      {...props}
      className={clsx(
        'mx-auto max-w-7xl px-6 lg:px-8 xl:max-w-[90rem] xl:px-12 3xl:max-w-[100rem] 3xl:px-16',
        className,
      )}
    >
      <div className="mx-auto max-w-2xl lg:max-w-none">{children}</div>
    </Component>
  )
}
