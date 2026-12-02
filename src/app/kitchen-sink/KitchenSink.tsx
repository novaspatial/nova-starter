'use client'

import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline'
import clsx from 'clsx'
import { ArrowRight, Plus, Rocket, Settings, Zap } from 'lucide-react'
import { useState } from 'react'

import { Badge } from '@/components/ui/Badge'
import { Border } from '@/components/ui/Border'
import { Button } from '@/components/ui/Button'
import { Callout } from '@/components/ui/Callout'
import { Card } from '@/components/ui/Card'
import { Checkbox } from '@/components/ui/Checkbox'
import { Field, TextArea } from '@/components/ui/Field'
import { GradientBorder } from '@/components/ui/GradientBorder'
import { IconButton } from '@/components/ui/IconButton'
import { IconTile } from '@/components/ui/IconTile'
import { NumberInput } from '@/components/ui/NumberInput'
import { Pagination } from '@/components/ui/Pagination'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Select } from '@/components/ui/Select'
import { StatList, StatListItem } from '@/components/ui/StatList'
import { overlaySurface, tones, type Tone } from '@/components/ui/tones'

// Full class strings only: Tailwind's scanner reads source text, so a
// constructed `bg-${token}` would silently emit nothing.
const colorFamilies: Array<{ family: string; swatches: string[] }> = [
  { family: 'Canvas', swatches: ['bg-canvas', 'bg-canvas-inset'] },
  {
    family: 'Surface',
    swatches: [
      'bg-surface',
      'bg-surface-hover',
      'bg-surface-subtle',
      'bg-surface-strong',
      'bg-surface-strong-hover',
      'bg-surface-sunken',
      'bg-surface-popover',
      'bg-overlay',
    ],
  },
  {
    family: 'Inverse island (same in both modes)',
    swatches: [
      'bg-surface-inverse',
      'bg-surface-inverse-hover',
      'bg-surface-inverse-deep',
      'bg-hairline-inverse',
      'bg-ink-inverse',
      'bg-ink-inverse-strong',
    ],
  },
  {
    family: 'Ink',
    swatches: [
      'bg-ink',
      'bg-ink-muted',
      'bg-ink-subtle',
      'bg-ink-faint',
      'bg-ink-on-brand',
    ],
  },
  {
    family: 'Brand',
    swatches: [
      'bg-brand',
      'bg-brand-text',
      'bg-brand-tint',
      'bg-brand-tint-hover',
      'bg-brand-ring',
      'bg-brand-ring-hover',
      'bg-brand-on-inverse',
      'bg-focus',
    ],
  },
  {
    family: 'Hairline',
    swatches: ['bg-hairline', 'bg-hairline-strong', 'bg-hairline-subtle'],
  },
  {
    family: 'Status',
    swatches: [
      'bg-danger',
      'bg-danger-tint',
      'bg-success',
      'bg-success-tint',
      'bg-warning',
      'bg-warning-tint',
    ],
  },
  {
    family: 'Media & mesh',
    swatches: [
      'bg-media-backdrop',
      'bg-media-skeleton',
      'bg-mesh-fill',
      'bg-mesh-stroke',
    ],
  },
]

const typeScale = [
  'text-xs',
  'text-sm',
  'text-base',
  'text-lg',
  'text-xl',
  'text-2xl',
  'text-3xl',
  'text-4xl',
  'text-5xl',
  'text-6xl',
]

const buttonVariants = ['primary', 'secondary', 'ghost'] as const
const buttonSizes = ['sm', 'md', 'lg'] as const

const badgeTones = ['neutral', 'brand', 'success', 'warning', 'danger'] as const
const badgeSizes = ['sm', 'md'] as const

const tileSizes = ['xs', 'sm', 'md', 'lg'] as const
const tileCombos = [
  { shape: 'square', tone: 'neutral' },
  { shape: 'circle', tone: 'neutral' },
  { shape: 'square', tone: 'brand' },
  { shape: 'circle', tone: 'brand' },
] as const

const iconButtonVariants = ['outline', 'ghost', 'brand'] as const

const toneIcons: Record<Tone, React.ComponentType<{ className?: string }>> = {
  danger: ExclamationTriangleIcon,
  success: CheckCircleIcon,
  brand: SparklesIcon,
  warning: ExclamationCircleIcon,
}

type Plan = 'starter' | 'pro' | 'enterprise'

const planOptions: Array<{ value: Plan; label: string }> = [
  { value: 'starter', label: 'Starter — $0' },
  { value: 'pro', label: 'Pro — $29' },
  { value: 'enterprise', label: 'Enterprise — custom' },
]

const marqueeNames = [
  'Meridian',
  'Hexlab',
  'Northwind',
  'Quanta',
  'Fablecraft',
  'Orbital',
]

function DemoLabel({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-xs text-ink-subtle">{children}</p>
}

export function KitchenSink() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [message, setMessage] = useState('')
  const [plan, setPlan] = useState<Plan>('starter')
  const [seats, setSeats] = useState('2')
  const [agreed, setAgreed] = useState(false)
  const [pageNum, setPageNum] = useState(3)

  return (
    <div className="pb-24">
      <Section>
        <SectionHeader
          level={1}
          size="lg"
          eyebrow="Acme starter"
          title="Kitchen sink"
        >
          Every primitive in the template on one page — the regression surface
          for tokens, components, and animations. Completeness over beauty.
        </SectionHeader>
      </Section>

      <Section id="colors">
        <SectionHeader
          eyebrow="Tokens"
          title="Semantic color swatches"
          size="sm"
        >
          Each swatch is the token utility itself — if a rename breaks a class,
          it breaks here first.
        </SectionHeader>
        <div className="mt-10 space-y-8">
          {colorFamilies.map(({ family, swatches }) => (
            <div key={family}>
              <h3 className="text-sm font-semibold text-ink">{family}</h3>
              <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
                {swatches.map((swatch) => (
                  <div key={swatch} className="flex flex-col gap-1.5">
                    <div
                      className={clsx(
                        'h-12 rounded-lg ring-1 ring-hairline-strong',
                        swatch,
                      )}
                    />
                    <DemoLabel>{swatch}</DemoLabel>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="type-scale">
        <SectionHeader eyebrow="Tokens" title="Type scale" size="sm">
          The 13-step ramp is version-locked in theme.css; these are the ten
          steps a page actually uses.
        </SectionHeader>
        <div className="mt-10 space-y-4">
          {typeScale.map((size) => (
            <div key={size} className="flex items-baseline gap-6">
              <span className="w-24 shrink-0 font-mono text-xs text-ink-subtle">
                {size}
              </span>
              <p className={clsx(size, 'min-w-0 text-ink')}>
                The five boxing wizards jump quickly
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="buttons">
        <SectionHeader eyebrow="Primitives" title="Button" size="sm">
          Three variants, three sizes, a disabled state, and the Link branch of
          the discriminated union.
        </SectionHeader>
        <div className="mt-10 space-y-6">
          {buttonVariants.map((variant) => (
            <div key={variant} className="flex flex-wrap items-center gap-4">
              <span className="w-24 shrink-0 font-mono text-xs text-ink-subtle">
                {variant}
              </span>
              {buttonSizes.map((size) => (
                <Button key={size} variant={variant} size={size}>
                  Button
                </Button>
              ))}
              <Button variant={variant} disabled>
                Disabled
              </Button>
            </div>
          ))}
          <div className="flex flex-wrap items-center gap-4">
            <span className="w-24 shrink-0 font-mono text-xs text-ink-subtle">
              href
            </span>
            <Button href="/#pricing" size="sm">
              Renders a Link
            </Button>
          </div>
        </div>
      </Section>

      <Section id="badges">
        <SectionHeader eyebrow="Primitives" title="Badge" size="sm">
          Five tones in two sizes.
        </SectionHeader>
        <div className="mt-10 space-y-6">
          {badgeSizes.map((size) => (
            <div key={size} className="flex flex-wrap items-center gap-3">
              <span className="w-24 shrink-0 font-mono text-xs text-ink-subtle">
                {size}
              </span>
              {badgeTones.map((tone) => (
                <Badge key={tone} tone={tone} size={size}>
                  {tone}
                </Badge>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section id="cards">
        <SectionHeader eyebrow="Primitives" title="Card" size="sm">
          Default, interactive, and featured — then the padding scale. Cards
          never claim the bare group class; the interactive demo opts in.
        </SectionHeader>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          <Card>
            <h3 className="font-display font-semibold text-ink">Default</h3>
            <p className="mt-2 text-sm text-ink-muted">
              Glass surface with a hairline ring.
            </p>
          </Card>
          <Card interactive className="group">
            <IconTile icon={Zap} tone="brand" />
            <h3 className="mt-4 font-display font-semibold text-ink">
              Interactive
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Hover lifts the card and scales the nested IconTile via the
              caller-owned group.
            </p>
          </Card>
          <Card featured>
            <Badge tone="brand">Featured</Badge>
            <h3 className="mt-4 font-display font-semibold text-ink">
              Featured
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Brand ring plus the large lift shadow.
            </p>
          </Card>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <Card padding="sm">
            <DemoLabel>padding=&quot;sm&quot;</DemoLabel>
          </Card>
          <Card padding="md">
            <DemoLabel>padding=&quot;md&quot;</DemoLabel>
          </Card>
          <Card padding="lg" radius="md">
            <DemoLabel>padding=&quot;lg&quot; radius=&quot;md&quot;</DemoLabel>
          </Card>
        </div>
      </Section>

      <Section id="icon-tiles">
        <SectionHeader eyebrow="Primitives" title="IconTile" size="sm">
          Sizes, shapes, and both tones — each wrapped in a group parent so the
          hover scale shows.
        </SectionHeader>
        <div className="mt-10 flex flex-wrap items-end gap-8">
          {tileSizes.map((size) => (
            <div key={size} className="group flex flex-col items-center gap-2">
              <IconTile icon={Zap} size={size} />
              <DemoLabel>{size}</DemoLabel>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-end gap-8">
          {tileCombos.map(({ shape, tone }) => (
            <div
              key={`${shape}-${tone}`}
              className="group flex flex-col items-center gap-2"
            >
              <IconTile icon={Rocket} size="md" shape={shape} tone={tone} />
              <DemoLabel>
                {shape} / {tone}
              </DemoLabel>
            </div>
          ))}
        </div>
      </Section>

      <Section id="icon-buttons">
        <SectionHeader eyebrow="Primitives" title="IconButton" size="sm">
          Three variants across the three sizes, plus disabled.
        </SectionHeader>
        <div className="mt-10 space-y-6">
          {iconButtonVariants.map((variant) => (
            <div key={variant} className="flex flex-wrap items-center gap-4">
              <span className="w-24 shrink-0 font-mono text-xs text-ink-subtle">
                {variant}
              </span>
              <IconButton
                label={`Add (${variant})`}
                size="xs"
                variant={variant}
              >
                <Plus className="size-3" />
              </IconButton>
              <IconButton
                label={`Settings (${variant})`}
                size="sm"
                variant={variant}
              >
                <Settings className="size-3.5" />
              </IconButton>
              <IconButton
                label={`Continue (${variant})`}
                size="md"
                variant={variant}
              >
                <ArrowRight className="size-4" />
              </IconButton>
              <IconButton
                label={`Disabled (${variant})`}
                size="md"
                variant={variant}
                disabled
              >
                <ArrowRight className="size-4" />
              </IconButton>
            </div>
          ))}
        </div>
      </Section>

      <Section id="forms">
        <SectionHeader eyebrow="Primitives" title="Form controls" size="sm">
          All controlled with local state: stacked and standalone Fields,
          TextArea, Select, NumberInput, Checkbox, and Pagination.
        </SectionHeader>
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="space-y-6">
            <div>
              <DemoLabel>Field (stacked, -space-y-px)</DemoLabel>
              <div className="isolate mt-2 -space-y-px">
                <Field
                  label="Name"
                  stacked
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Field
                  label="Email"
                  type="email"
                  stacked
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <DemoLabel>Field (standalone + disabled)</DemoLabel>
              <div className="mt-2 space-y-4">
                <Field
                  label="Company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
                <Field label="Disabled" value="Read only" disabled readOnly />
              </div>
            </div>
            <div>
              <DemoLabel>TextArea</DemoLabel>
              <div className="mt-2">
                <TextArea
                  label="Message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <DemoLabel>Select</DemoLabel>
              <Select
                value={plan}
                onChange={setPlan}
                options={planOptions}
                placeholder="Choose a plan"
                className="mt-2"
              />
            </div>
            <div>
              <DemoLabel>NumberInput</DemoLabel>
              <NumberInput
                value={seats}
                onChange={setSeats}
                label="Seats"
                min={1}
                max={99}
                className="mt-2"
              />
            </div>
            <div>
              <DemoLabel>Checkbox</DemoLabel>
              <div className="mt-2 flex flex-col gap-3">
                <Checkbox isSelected={agreed} onChange={setAgreed}>
                  Agree to the terms
                </Checkbox>
                <Checkbox isIndeterminate>Some rows selected</Checkbox>
                <Checkbox defaultSelected isDisabled>
                  Disabled and selected
                </Checkbox>
              </div>
            </div>
            <div>
              <DemoLabel>Pagination</DemoLabel>
              <div className="mt-2">
                <Pagination
                  page={pageNum}
                  pageCount={8}
                  onPageChange={setPageNum}
                />
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="tones">
        <SectionHeader eyebrow="Vocabulary" title="Tones" size="sm">
          The shared tone table: rail, icon pair, eyebrow, and note slots per
          tone, plus the overlay surface recipe.
        </SectionHeader>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(tones) as Tone[]).map((tone) => {
            const t = tones[tone]
            const Icon = toneIcons[tone]
            return (
              <div
                key={tone}
                className="overflow-hidden rounded-2xl bg-surface ring-1 ring-hairline"
              >
                <div className={clsx('h-1', t.rail)} />
                <div className="p-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={clsx(
                        'flex size-9 shrink-0 items-center justify-center rounded-lg',
                        t.iconWrap,
                      )}
                    >
                      <Icon className={clsx('size-5', t.icon)} />
                    </span>
                    <span
                      className={clsx(
                        'font-display text-xs font-semibold tracking-widest uppercase',
                        t.eyebrow,
                      )}
                    >
                      {tone}
                    </span>
                  </div>
                  <div
                    className={clsx(
                      'mt-4 rounded-lg border p-3 text-xs',
                      t.noteBg,
                      t.noteBorder,
                      t.noteText,
                    )}
                  >
                    noteBg / noteBorder / noteText
                  </div>
                </div>
              </div>
            )
          })}
        </div>
        <div
          className={clsx(
            'mt-6 rounded-2xl p-4 text-sm text-ink-muted',
            overlaySurface,
          )}
        >
          overlaySurface — the shared popover, dialog, and toast card recipe
        </div>
      </Section>

      <Section id="gradient-border">
        <SectionHeader eyebrow="Primitives" title="GradientBorder" size="sm">
          The conic animated ring, on hover and always-on.
        </SectionHeader>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <GradientBorder className="rounded-2xl" innerClassName="p-6">
            <h3 className="font-display font-semibold text-ink">
              active=&quot;hover&quot;
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Hover this card to run the conic ring.
            </p>
          </GradientBorder>
          <GradientBorder
            active="always"
            className="rounded-2xl"
            innerClassName="p-6"
          >
            <h3 className="font-display font-semibold text-ink">
              active=&quot;always&quot;
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              The ring animates constantly.
            </p>
          </GradientBorder>
        </div>
      </Section>

      <Section id="stat-list">
        <SectionHeader eyebrow="Primitives" title="StatList" size="sm">
          Bordered stat items in the staggered reveal grid.
        </SectionHeader>
        <div className="mt-10">
          <StatList>
            <StatListItem value="40+" label="Components" />
            <StatListItem value="2" label="Themes, one token map" />
            <StatListItem value="13" label="Type-scale steps" />
            <StatListItem value="1" label="File to rebrand" />
          </StatList>
        </div>
      </Section>

      <Section id="border">
        <SectionHeader eyebrow="Primitives" title="Border" size="sm">
          The two-segment hairline in both positions.
        </SectionHeader>
        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <Border className="pt-6">
            <p className="text-sm text-ink-muted">
              position=&quot;top&quot; — short ink segment, long hairline.
            </p>
          </Border>
          <Border position="left" className="pl-6">
            <p className="text-sm text-ink-muted">
              position=&quot;left&quot; — the same rule rotated.
            </p>
          </Border>
        </div>
      </Section>

      <Section id="callout">
        <SectionHeader eyebrow="Primitives" title="Callout" size="sm">
          The boxed aside for long-form content.
        </SectionHeader>
        <Callout title="Top tip" className="mt-10">
          <p className="text-sm text-ink-muted">
            Rebrand by swapping the raw ramps in section 1 of theme.css — both
            modes follow automatically.
          </p>
        </Callout>
      </Section>

      <Section id="animations">
        <SectionHeader eyebrow="Motion" title="Animations" size="sm">
          The looping keyframes; all of them go static under reduced motion.
        </SectionHeader>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl bg-surface p-6 ring-1 ring-hairline">
            <DemoLabel>animate-marquee + group-hover:pause</DemoLabel>
            <div className="group mt-4 flex gap-14 overflow-hidden">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1 ? true : undefined}
                  className="flex shrink-0 animate-marquee items-center gap-14 group-hover:pause"
                >
                  {marqueeNames.map((brand) => (
                    <span
                      key={brand}
                      className="font-display text-lg font-semibold whitespace-nowrap text-ink-faint"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-surface p-6 ring-1 ring-hairline">
            <DemoLabel>animate-hero-glow gradient text</DemoLabel>
            <p className="mt-4 animate-hero-glow bg-linear-to-r from-brand-400 via-accent-400 to-brand-400 bg-[length:200%_auto] bg-clip-text font-display text-3xl font-medium text-transparent">
              Twice as fast
            </p>
          </div>
          <div className="rounded-2xl bg-surface p-6 ring-1 ring-hairline">
            <DemoLabel>animate-gradient-shimmer pill</DemoLabel>
            <span className="mt-4 inline-flex animate-gradient-shimmer rounded-full brand-gradient bg-[length:200%_auto] px-4 py-1.5 text-sm font-semibold text-ink-on-brand">
              Shimmer pill
            </span>
          </div>
          <div className="rounded-2xl bg-surface p-6 ring-1 ring-hairline">
            <DemoLabel>animate-border-flow (GradientBorder)</DemoLabel>
            <div className="mt-4">
              <GradientBorder
                active="always"
                className="inline-flex rounded-full"
                innerClassName="px-4 py-1.5"
              >
                <span className="text-sm font-semibold text-ink">
                  Border flow
                </span>
              </GradientBorder>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}
