import { render, screen } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { Button } from '@/components/ui/Button'

describe('Button rendering', () => {
  test('renders a <button> when href is absent', () => {
    render(<Button>Save</Button>)
    expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
  })

  test('renders a link when href is present', () => {
    render(<Button href="/#pricing">Get started</Button>)
    const link = screen.getByRole('link', { name: 'Get started' })
    expect(link).toHaveAttribute('href', '/#pricing')
  })

  test('forwards button props like type and onClick target', () => {
    render(<Button type="submit">Send</Button>)
    expect(screen.getByRole('button', { name: 'Send' })).toHaveAttribute(
      'type',
      'submit',
    )
  })
})

describe('Button variants', () => {
  test('primary is the default and carries the gradient classes', () => {
    render(<Button>Go</Button>)
    const button = screen.getByRole('button', { name: 'Go' })
    expect(button).toHaveClass('brand-gradient', 'text-ink-on-brand')
  })

  test('primary renders the shimmer sweep span', () => {
    const { container } = render(<Button>Go</Button>)
    expect(container.querySelector('span.via-white\\/15')).not.toBeNull()
  })

  test('secondary carries the surface classes and no shimmer', () => {
    const { container } = render(<Button variant="secondary">Go</Button>)
    const button = screen.getByRole('button', { name: 'Go' })
    expect(button).toHaveClass('bg-surface-strong', 'text-ink')
    expect(button).not.toHaveClass('brand-gradient')
    expect(container.querySelector('span.via-white\\/15')).toBeNull()
  })

  test('ghost carries the muted ink classes', () => {
    render(<Button variant="ghost">Go</Button>)
    expect(screen.getByRole('button', { name: 'Go' })).toHaveClass(
      'text-ink-muted',
      'hover:text-ink',
    )
  })
})

describe('Button sizes', () => {
  test('md is the default', () => {
    render(<Button>Go</Button>)
    expect(screen.getByRole('button', { name: 'Go' })).toHaveClass(
      'h-10',
      'px-5',
    )
  })

  test('sm and lg apply their height and padding', () => {
    render(
      <>
        <Button size="sm">Small</Button>
        <Button size="lg">Large</Button>
      </>,
    )
    expect(screen.getByRole('button', { name: 'Small' })).toHaveClass(
      'h-8',
      'px-4',
    )
    expect(screen.getByRole('button', { name: 'Large' })).toHaveClass(
      'h-12',
      'px-7',
    )
  })

  test('merges a caller className', () => {
    render(<Button className="w-full">Go</Button>)
    expect(screen.getByRole('button', { name: 'Go' })).toHaveClass('w-full')
  })
})

describe('Button disabled state', () => {
  test('disabled reaches the native button', () => {
    render(<Button disabled>Go</Button>)
    expect(screen.getByRole('button', { name: 'Go' })).toBeDisabled()
  })
})
