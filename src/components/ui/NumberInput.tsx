'use client'

import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'
import { controlClassName } from '@/components/ui/Field'
import { IconButton } from '@/components/ui/IconButton'

export function NumberInput({
  id,
  value,
  onChange,
  label,
  min = 1,
  max,
  step = 1,
  required,
  placeholder,
  disabled,
  className,
}: {
  id?: string
  value: string
  onChange: (value: string) => void
  /** Names the field in the stepper buttons' aria-labels. */
  label: string
  min?: number
  max?: number
  step?: number
  required?: boolean
  placeholder?: string
  disabled?: boolean
  className?: string
}) {
  const numeric = value.trim() === '' ? NaN : Number(value)

  // Custom stepper (native number spinners are hidden for house style).
  // Empty/invalid input resolves to min on the first step.
  const adjust = (delta: number) => {
    const base = Number.isInteger(numeric) ? numeric : min - delta
    const next = Math.max(
      min,
      max === undefined ? base + delta : Math.min(max, base + delta),
    )
    onChange(String(next))
  }

  return (
    <div className={clsx('relative', className)}>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        required={required}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={clsx(
          controlClassName,
          'pr-12 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
        )}
        disabled={disabled}
      />
      <div className="absolute inset-y-0 right-2 flex flex-col justify-center gap-0.5">
        <IconButton
          label={`Increase ${label}`}
          size="xs"
          variant="outline"
          type="button"
          onClick={() => adjust(step)}
          disabled={disabled || (max !== undefined && numeric >= max)}
          tabIndex={-1}
        >
          <ChevronUpIcon className="size-3" />
        </IconButton>
        <IconButton
          label={`Decrease ${label}`}
          size="xs"
          variant="outline"
          type="button"
          onClick={() => adjust(-step)}
          disabled={disabled || !(numeric > min)}
          tabIndex={-1}
        >
          <ChevronDownIcon className="size-3" />
        </IconButton>
      </div>
    </div>
  )
}
