import type { MetadataRoute } from 'next'

import { loadPosts } from '@/lib/blog'
import { absoluteUrl } from '@/lib/site'

/**
 * The static pages plus every blog post. Posts come from `loadPosts`, the
 * same source `/blog` and `/blog/[slug]` render with, so the sitemap can't
 * list a post the site would 404.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await loadPosts()

  const staticPages: MetadataRoute.Sitemap = [
    { url: absoluteUrl('/'), changeFrequency: 'monthly', priority: 1 },
    { url: absoluteUrl('/blog'), changeFrequency: 'weekly', priority: 0.7 },
    {
      url: absoluteUrl('/kitchen-sink'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticPages, ...postPages]
}
