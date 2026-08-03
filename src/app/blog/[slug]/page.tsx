import { type Metadata } from 'next'
import { notFound } from 'next/navigation'
import ReactMarkdown from 'react-markdown'
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'

import { Container } from '@/components/layout/Container'
import { RootLayout } from '@/components/layout/RootLayout'
import { FadeIn } from '@/components/ui/FadeIn'
import { PageLinks } from '@/components/ui/PageLinks'
import { loadPost, loadPosts } from '@/lib/blog'

type Params = Promise<{ slug: string }>

// rehype-sanitize's default schema allows `id` everywhere but lists it in
// `clobber`, which prefixes every value with `user-content-`. Posts are
// authored in-repo, so drop `id` from clobber to keep rehype-slug's heading
// anchors clean (`#my-heading`) for fragment links. `language-*` classes on
// <code> are allowed through so fenced blocks keep their language for any
// syntax highlighter you add later.
const sanitizeSchema = {
  ...defaultSchema,
  clobber: (defaultSchema.clobber ?? []).filter((attr) => attr !== 'id'),
  attributes: {
    ...defaultSchema.attributes,
    code: [
      ...((defaultSchema.attributes?.code as unknown[]) ?? []),
      ['className', /^language-./],
    ],
  },
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

export async function generateStaticParams() {
  const posts = await loadPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Params
}): Promise<Metadata> {
  const { slug } = await params
  const post = await loadPost(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
  }
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params
  const post = await loadPost(slug)
  if (!post) notFound()

  const morePosts = (await loadPosts())
    .filter((other) => other.slug !== post.slug)
    .slice(0, 2)
    .map((other) => ({
      href: `/blog/${other.slug}`,
      date: other.date,
      title: other.title,
      description: other.description,
    }))

  return (
    <RootLayout>
      <Container as="article" className="section-gap">
        <FadeIn>
          <header className="mx-auto flex max-w-3xl flex-col text-center">
            <time
              dateTime={post.date}
              className="order-first text-sm text-ink-subtle"
            >
              {formatDate(post.date)}
            </time>
            <h1 className="mt-6 font-display text-4xl font-medium tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 text-sm font-semibold text-ink">
              by {post.author}
            </p>
          </header>
        </FadeIn>

        <FadeIn>
          <div className="typography mx-auto mt-16 max-w-165 sm:mt-20">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeSlug, [rehypeSanitize, sanitizeSchema]]}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </FadeIn>
      </Container>

      {morePosts.length > 0 && (
        <PageLinks title="Keep reading" pages={morePosts} />
      )}
    </RootLayout>
  )
}
