'use client'

import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import { IconButton } from '@/components/ui/IconButton'

export function Pagination({
  page,
  pageCount,
  onPageChange,
}: {
  page: number
  pageCount: number
  onPageChange: (page: number) => void
}) {
  return (
    <div className="flex items-center justify-center gap-4">
      <IconButton
        label="Previous page"
        size="md"
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
      >
        <ChevronLeftIcon className="size-4" />
      </IconButton>
      <span className="text-xs text-ink-subtle tabular-nums sm:text-sm">
        Page {page} of {pageCount}
      </span>
      <IconButton
        label="Next page"
        size="md"
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page === pageCount}
      >
        <ChevronRightIcon className="size-4" />
      </IconButton>
    </div>
  )
}
