import type { NextConfig } from 'next'

/**
 * Deliberately minimal. Security headers (CSP, HSTS, frame/referrer policy)
 * are NOT wired here — the recommended pattern (a pure, tested header-builder
 * module imported into `headers()`) is documented in docs/agents/security.md.
 * Add it when the project grows a backend surface worth protecting.
 */
const nextConfig: NextConfig = {}

export default nextConfig
