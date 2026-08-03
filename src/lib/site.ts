/**
 * The site's single canonical address.
 *
 * Everything that needs an absolute URL — page metadata, the sitemap,
 * Open Graph / Twitter tags — must derive it from here so there is exactly
 * one source of truth for the host. Don't hard-code the domain anywhere else.
 *
 * Defaults to a placeholder; override with `NEXT_PUBLIC_SITE_URL` once the
 * project has a real domain.
 */
const FALLBACK_SITE_URL = 'https://example.com'

/** Canonical origin, with no trailing slash. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_SITE_URL
).replace(/\/+$/, '')

/** Human-readable site / brand name. */
export const SITE_NAME = 'Acme'

/** Resolve a root-relative path to an absolute URL on the canonical host. */
export function absoluteUrl(path = '/'): string {
  return new URL(path, SITE_URL).toString()
}
