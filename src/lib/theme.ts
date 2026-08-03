export const THEME_STORAGE_KEY = 'theme'

/**
 * Default when the visitor has no stored choice.
 *   'system' — follow prefers-color-scheme (recommended)
 *   'dark' | 'light' — force a house default; the OS preference is ignored
 *   on first visit
 */
export const THEME_DEFAULT: 'system' | 'light' | 'dark' = 'system'

export type ThemeChoice = 'light' | 'dark' | 'system'

/** The two themeColor values mirrored in layout.tsx's viewport export. */
export const THEME_COLOR_LIGHT = '#f4f4f5'
export const THEME_COLOR_DARK = '#09090b'

/**
 * Runs synchronously in <head>, BEFORE first paint, so the correct theme is
 * on <html> by the time the browser has anything to paint. Any async approach
 * (useEffect, next/script) paints the wrong theme first and flashes.
 *
 * Wrapped in try/catch because localStorage throws in Safari private mode and
 * in cross-origin iframes — a thrown error here would take the whole document
 * down before React ever mounts.
 *
 * Also sets style.colorScheme so native scrollbars, <select> popups, and form
 * controls match immediately rather than one frame later.
 *
 * If you later add a Content-Security-Policy, allow this script by SHA-256
 * hash — not a nonce (it is a build-time constant on a statically rendered
 * document, so a per-request nonce cannot work) and not 'unsafe-inline'.
 * See docs/agents/security.md.
 */
export const themeInitScript = `(function(){try{var e=document.documentElement,t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)}),d=${JSON.stringify(
  THEME_DEFAULT,
)},m=window.matchMedia("(prefers-color-scheme: dark)").matches,r=t==="light"||t==="dark"?t:d==="system"?(m?"dark":"light"):d;e.classList.toggle("dark",r==="dark");e.style.colorScheme=r==="dark"?"dark":"light"}catch(_){}})()`

/**
 * Resolve a stored choice to the concrete theme, mirroring themeInitScript's
 * logic. Kept as one function so the pre-paint script and the ThemeToggle
 * can never disagree about what 'system' means.
 */
export function resolveTheme(
  choice: ThemeChoice,
  systemPrefersDark: boolean,
): 'light' | 'dark' {
  if (choice === 'light' || choice === 'dark') return choice
  return systemPrefersDark ? 'dark' : 'light'
}
