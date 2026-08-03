'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

import { IconButton } from '@/components/ui/IconButton'
import {
  THEME_COLOR_DARK,
  THEME_COLOR_LIGHT,
  THEME_STORAGE_KEY,
  resolveTheme,
  type ThemeChoice,
} from '@/lib/theme'

const cycleOrder: ThemeChoice[] = ['light', 'dark', 'system']

const icons: Record<ThemeChoice, typeof Sun> = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

function applyTheme(resolved: 'light' | 'dark') {
  const root = document.documentElement
  root.classList.toggle('dark', resolved === 'dark')
  root.style.colorScheme = resolved
  // Patch every theme-color meta (Next may render one per media query) so the
  // browser chrome follows the choice, not just the OS preference.
  const color = resolved === 'dark' ? THEME_COLOR_DARK : THEME_COLOR_LIGHT
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', color)
  })
}

export function ThemeToggle({
  variant = 'outline',
}: {
  variant?: 'outline' | 'ghost'
}) {
  const [choice, setChoice] = useState<ThemeChoice>('system')

  // localStorage is read post-mount — never during render — so the server
  // markup and the first client render always agree.
  useEffect(() => {
    let stored: string | null = null
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY)
    } catch {
      // localStorage unavailable (Safari private mode) — stay on 'system'.
    }
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
      setChoice(stored)
    }
  }, [])

  // While following the system, track OS preference changes live.
  useEffect(() => {
    if (choice !== 'system') return
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => applyTheme(resolveTheme('system', media.matches))
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [choice])

  function cycle() {
    const next =
      cycleOrder[(cycleOrder.indexOf(choice) + 1) % cycleOrder.length]
    setChoice(next)
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Persistence failed — the choice still applies for this page view.
    }
    applyTheme(
      resolveTheme(
        next,
        window.matchMedia('(prefers-color-scheme: dark)').matches,
      ),
    )
  }

  const Icon = icons[choice]

  return (
    <IconButton
      label={`Switch theme (current: ${choice})`}
      variant={variant}
      onClick={cycle}
    >
      <span suppressHydrationWarning>
        <Icon aria-hidden="true" className="size-4" />
      </span>
    </IconButton>
  )
}
