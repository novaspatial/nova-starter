import clsx from 'clsx'

type IconTileProps = {
  icon: React.ComponentType<{ className?: string }>
  size?: 'xs' | 'sm' | 'md' | 'lg'
  shape?: 'square' | 'circle'
  tone?: 'neutral' | 'brand'
  className?: string
}

const tileSizes = {
  xs: 'size-6',
  sm: 'size-9 sm:size-11',
  md: 'size-11 sm:size-14',
  lg: 'size-12 sm:size-16',
}

const iconSizes = {
  xs: 'size-3.5',
  sm: 'size-4 sm:size-5',
  md: 'size-5 sm:size-6',
  lg: 'size-6 sm:size-7',
}

const tones = {
  neutral:
    'bg-surface-strong ring-1 ring-hairline group-hover:scale-110 group-hover:bg-surface-strong-hover group-hover:ring-hairline-strong',
  brand:
    'bg-brand-tint ring-1 ring-brand-ring group-hover:scale-110 group-hover:bg-brand-tint-hover',
}

export function IconTile({
  icon: Icon,
  size = 'sm',
  shape = 'square',
  tone = 'neutral',
  className,
}: IconTileProps) {
  return (
    <div
      className={clsx(
        'flex shrink-0 items-center justify-center transition-all duration-300',
        shape === 'circle'
          ? 'rounded-full'
          : size === 'lg'
            ? 'rounded-xl'
            : 'rounded-lg',
        tileSizes[size],
        tones[tone],
        className,
      )}
    >
      <Icon className={clsx('text-ink', iconSizes[size])} />
    </div>
  )
}
