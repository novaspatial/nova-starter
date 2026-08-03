// The tone vocabulary, in one place: colored rail + tinted icon/eyebrow/note
// trio. Every surface that speaks in tones imports from here so a tone
// renders identically wherever it appears. Each slot rides the semantic
// status tokens, so both modes come for free.

export type Tone = 'danger' | 'success' | 'brand' | 'warning'

export const tones: Record<
  Tone,
  {
    rail: string
    iconWrap: string
    icon: string
    eyebrow: string
    noteBg: string
    noteBorder: string
    noteText: string
  }
> = {
  danger: {
    rail: 'bg-danger',
    iconWrap: 'bg-danger-tint ring-1 ring-danger/20',
    icon: 'text-danger',
    eyebrow: 'text-danger',
    noteBg: 'bg-danger-tint',
    noteBorder: 'border-danger/20',
    noteText: 'text-danger',
  },
  success: {
    rail: 'bg-success',
    iconWrap: 'bg-success-tint ring-1 ring-success/20',
    icon: 'text-success',
    eyebrow: 'text-success',
    noteBg: 'bg-success-tint',
    noteBorder: 'border-success/20',
    noteText: 'text-success',
  },
  brand: {
    rail: 'bg-brand',
    iconWrap: 'bg-brand-tint ring-1 ring-brand-ring',
    icon: 'text-brand-text',
    eyebrow: 'text-brand-text',
    noteBg: 'bg-brand-tint',
    noteBorder: 'border-brand-ring',
    noteText: 'text-brand-text',
  },
  warning: {
    rail: 'bg-warning',
    iconWrap: 'bg-warning-tint ring-1 ring-warning/20',
    icon: 'text-warning',
    eyebrow: 'text-warning',
    noteBg: 'bg-warning-tint',
    noteBorder: 'border-warning/20',
    noteText: 'text-warning',
  },
}

// The overlay surface — dialog and toast card minus its radius, so each
// caller can size it (dialog: rounded-3xl, toast: rounded-2xl).
export const overlaySurface =
  'bg-surface-popover ring-1 ring-hairline shadow-popover'

// One spring for overlay surfaces entering and leaving.
export const overlaySpring = {
  type: 'spring',
  stiffness: 280,
  damping: 28,
} as const
