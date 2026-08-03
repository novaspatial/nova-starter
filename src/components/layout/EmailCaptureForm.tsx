'use client'

import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

import { Field } from '@/components/ui/Field'
import { IconButton } from '@/components/ui/IconButton'

export function EmailCaptureForm({
  // TODO: wire to your email provider — the default swallows the address.
  onSubmit = () => {},
}: {
  onSubmit?: (email: string) => void
}) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!email) return
    onSubmit(email)
    setEmail('')
    setSubmitted(true)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm">
      <h2 className="font-display text-sm font-semibold text-ink">
        Stay in the loop
      </h2>
      <p className="mt-2 text-sm text-ink-subtle">
        Product updates and release notes. No spam, unsubscribe anytime.
      </p>
      <div className="relative mt-6">
        <Field
          label="Email address"
          type="email"
          required
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setSubmitted(false)
          }}
          autoComplete="email"
          inputClassName="pr-14"
        />
        <div className="absolute inset-y-0 right-2 flex items-center">
          <IconButton type="submit" variant="brand" label="Subscribe" size="md">
            <ArrowRight className="size-4" aria-hidden="true" />
          </IconButton>
        </div>
      </div>
      {submitted && (
        <p role="status" className="mt-3 text-sm text-success">
          Thanks — you&apos;re on the list.
        </p>
      )}
    </form>
  )
}
