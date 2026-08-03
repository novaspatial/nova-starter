import type { MetadataRoute } from 'next'

import { SITE_URL, absoluteUrl } from '@/lib/site'

/**
 * Crawler instructions. Allows the marketing site and blog, hides the
 * kitchen-sink component gallery, and points crawlers at the sitemap. All
 * absolute references use the canonical origin from `@/lib/site`.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/kitchen-sink'],
    },
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE_URL,
  }
}
