'use client'

import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react'
import { CheckIcon, ChevronUpDownIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'
import { controlClassName } from '@/components/ui/Field'

export type SelectOption<T extends string> = {
  value: T
  label: string
}

export function Select<T extends string>({
  id,
  value,
  onChange,
  options,
  placeholder,
  required,
  disabled,
  className,
}: {
  id?: string
  value: T
  onChange: (value: T) => void
  options: SelectOption<T>[]
  placeholder?: string
  required?: boolean
  disabled?: boolean
  className?: string
}) {
  const selected = options.find((option) => option.value === value)

  return (
    <Listbox value={value} onChange={onChange} disabled={disabled}>
      <div className={clsx('relative', className)}>
        <ListboxButton
          id={id}
          aria-required={required || undefined}
          className={clsx(
            controlClassName,
            'flex items-center gap-3 text-left data-open:border-focus/40',
          )}
        >
          <span
            className={clsx(
              'min-w-0 flex-1 truncate',
              !selected && 'text-ink-faint',
            )}
          >
            {selected?.label ?? placeholder}
          </span>
          <ChevronUpDownIcon
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-ink-subtle"
          />
        </ListboxButton>
        <ListboxOptions className="absolute right-0 left-0 z-50 mt-2 max-h-72 overflow-auto rounded-xl bg-surface-popover p-1 text-sm shadow-popover ring-1 ring-hairline backdrop-blur outline-none">
          {options.map((option) => (
            <ListboxOption
              key={option.value}
              value={option.value}
              className="group flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-ink data-focus:bg-surface-strong-hover"
            >
              <span className="min-w-0 flex-1 truncate">{option.label}</span>
              <CheckIcon
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-brand-text opacity-0 group-data-selected:opacity-100"
              />
            </ListboxOption>
          ))}
        </ListboxOptions>
      </div>
    </Listbox>
  )
}
