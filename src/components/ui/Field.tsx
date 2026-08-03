import clsx from 'clsx'
import { useId } from 'react'

// The plain control recipe — shared by Select's trigger and NumberInput so
// every non-floating form control renders identically.
export const controlClassName =
  'w-full rounded-xl border border-hairline bg-surface-strong px-4 py-3 text-sm text-ink transition placeholder:text-ink-faint focus:border-focus/50 focus:ring-1 focus:ring-focus/50 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50'

// z-0 → focus-within:z-10 lets the focused border win the -space-y-px overlap
// when fields are stacked.
const wrapperClassName = 'group relative z-0 transition-all focus-within:z-10'

const floatingControlClassName =
  'peer block w-full border border-hairline-strong bg-transparent px-6 pt-12 pb-4 text-base/6 text-ink ring-4 ring-transparent transition focus:border-focus focus:ring-focus/10 focus:outline-hidden'

const inputLabelClassName =
  'pointer-events-none absolute top-1/2 left-6 -mt-3 origin-left text-base/6 text-ink-subtle transition-all duration-200 peer-not-placeholder-shown:-translate-y-4 peer-not-placeholder-shown:scale-75 peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-ink peer-focus:-translate-y-4 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-ink'

const textareaLabelClassName =
  'pointer-events-none absolute top-6 left-6 -mt-3 origin-left text-base/6 text-ink-subtle transition-all duration-200 peer-not-placeholder-shown:-translate-y-2 peer-not-placeholder-shown:scale-75 peer-not-placeholder-shown:font-semibold peer-not-placeholder-shown:text-ink peer-focus:-translate-y-2 peer-focus:scale-75 peer-focus:font-semibold peer-focus:text-ink'

export function Field({
  label,
  stacked = false,
  className,
  inputClassName,
  ...inputProps
}: React.ComponentPropsWithoutRef<'input'> & {
  label: string
  stacked?: boolean
  /* Merges onto the <input> itself — e.g. pr-14 to clear an overlaid action
     button. `className` targets the wrapper, which owns layout. */
  inputClassName?: string
}) {
  const id = useId()

  return (
    <div className={clsx(wrapperClassName, className)}>
      {/* placeholder=" " (single space) is load-bearing: the floating label
          keys on peer-not-placeholder-shown, which needs a placeholder that
          exists but paints nothing. It stays after the spread so no caller
          can replace it. */}
      <input
        type="text"
        {...inputProps}
        id={id}
        placeholder=" "
        className={clsx(
          floatingControlClassName,
          stacked
            ? 'group-first:rounded-t-2xl group-last:rounded-b-2xl'
            : 'rounded-2xl',
          inputClassName,
        )}
      />
      <label htmlFor={id} className={inputLabelClassName}>
        {label}
      </label>
    </div>
  )
}

export function TextArea({
  label,
  rows = 4,
  className,
  ...textareaProps
}: React.ComponentPropsWithoutRef<'textarea'> & { label: string }) {
  const id = useId()

  return (
    <div className={clsx(wrapperClassName, className)}>
      {/* placeholder=" " is load-bearing — see Field above. */}
      <textarea
        rows={rows}
        {...textareaProps}
        id={id}
        placeholder=" "
        className={clsx(floatingControlClassName, 'resize-none rounded-2xl')}
      />
      <label htmlFor={id} className={textareaLabelClassName}>
        {label}
      </label>
    </div>
  )
}
