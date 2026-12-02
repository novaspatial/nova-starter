'use client'

import { CheckIcon } from '@heroicons/react/24/solid'
import clsx from 'clsx'
import { useRef } from 'react'
import {
  type AriaCheckboxProps,
  mergeProps,
  useCheckbox,
  useFocusRing,
  VisuallyHidden,
} from 'react-aria'
import { useToggleState } from 'react-stately'

type CheckboxProps = AriaCheckboxProps & {
  className?: string
}

export function Checkbox({ className, ...props }: CheckboxProps) {
  const { children, isDisabled, isIndeterminate } = props
  const state = useToggleState(props)
  const inputRef = useRef<HTMLInputElement>(null)
  const { inputProps, labelProps } = useCheckbox(props, state, inputRef)
  const { isFocusVisible, focusProps } = useFocusRing()

  const isSelected = state.isSelected && !isIndeterminate
  const isActive = isSelected || isIndeterminate

  return (
    <label
      {...labelProps}
      className={clsx(
        'group inline-flex items-start gap-3 text-sm text-ink-muted',
        isDisabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer',
        className,
      )}
    >
      <VisuallyHidden>
        <input {...mergeProps(inputProps, focusProps)} ref={inputRef} />
      </VisuallyHidden>
      <span
        aria-hidden="true"
        className={clsx(
          'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border transition',
          isActive
            ? 'border-transparent brand-gradient text-ink-on-brand'
            : 'border-hairline-strong bg-transparent',
          isFocusVisible && 'ring-4 ring-focus/20',
          !isDisabled && !isActive && 'group-hover:border-brand',
        )}
      >
        {isSelected && <CheckIcon className="size-3.5" />}
        {isIndeterminate && (
          <span className="h-0.5 w-2.5 rounded-full bg-ink-on-brand" />
        )}
      </span>
      {children && <span className="leading-snug">{children}</span>}
    </label>
  )
}
