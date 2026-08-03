import { type Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { RootLayout } from '@/components/layout/RootLayout'
import { Border } from '@/components/ui/Border'
import { FadeIn, FadeInStagger } from '@/components/ui/FadeIn'
import { Section } from '@/components/ui/Section'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { loadPosts, type BlogPost } from '@/lib/blog'

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Notes on shipping: the token system, the theming model, and the decisions behind this starter.',
  alternates: { canonical: '/blog' },
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

function PostListing({ post }: { post: BlogPost }) {
  return (
    <article>
      <Border
        position="left"
        className="relative flex flex-col items-start pl-8"
      >
        <time
          dateTime={post.date}
          className="order-first text-sm text-ink-subtle"
        >
          {formatDate(post.date)}
        </time>
        <h2 className="mt-6 font-display text-2xl font-semibold text-ink">
          {post.title}
        </h2>
        <p className="mt-4 max-w-2xl text-base text-ink-muted">
          {post.description}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="mt-6 flex items-center gap-x-3 text-base font-semibold text-ink transition hover:text-ink-muted"
          aria-label={`Read more: ${post.title}`}
        >
          Read more
          <ArrowRight aria-hidden="true" className="size-4 flex-none" />
          {/* Stretched hit area: the whole article is one click target. */}
          <span className="absolute inset-0" />
        </Link>
      </Border>
    </article>
  )
}

export default async function BlogPage() {
  const posts = await loadPosts()

  return (
    <RootLayout>
      <Section>
        <SectionHeader level={1} eyebrow="Blog" title="Notes on shipping">
          Field notes from building this template — the token system, the
          theming model, and the decisions that keep a rebrand down to one
          file.
        </SectionHeader>
      </Section>

      <Section gap="y">
        <FadeInStagger className="space-y-16 sm:space-y-24">
          {posts.map((post) => (
            <FadeIn key={post.slug}>
              <PostListing post={post} />
            </FadeIn>
          ))}
        </FadeInStagger>
      </Section>
    </RootLayout>
  )
}
