import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

const POSTS_DIR = path.join(process.cwd(), 'content', 'blog')

export type BlogPost = {
  slug: string
  title: string
  date: string
  description: string
  author: string
  content: string
}

// Front matter is the '---'-delimited block of flat 'key: value' lines at the
// top of each post. Parsed by hand — four string keys don't warrant a
// dependency. Values may contain ':'; only the first one splits.
function parsePost(slug: string, raw: string): BlogPost | null {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(raw)
  if (!match) return null

  const fields: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const separator = line.indexOf(':')
    if (separator === -1) continue
    const key = line.slice(0, separator).trim()
    if (key) fields[key] = line.slice(separator + 1).trim()
  }

  const { title, date, description, author } = fields
  if (!title || !date || !description || !author) return null

  return {
    slug,
    title,
    date,
    description,
    author,
    content: raw.slice(match[0].length),
  }
}

export async function loadPosts(): Promise<BlogPost[]> {
  let files: string[]
  try {
    files = await readdir(POSTS_DIR)
  } catch {
    return []
  }

  const posts = await Promise.all(
    files
      .filter((file) => file.endsWith('.md'))
      .map(async (file) => {
        const raw = await readFile(path.join(POSTS_DIR, file), 'utf8')
        return parsePost(file.slice(0, -'.md'.length), raw)
      }),
  )

  return posts
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => b.date.localeCompare(a.date)) // ISO dates sort lexically
}

export async function loadPost(slug: string): Promise<BlogPost | null> {
  // Slugs arrive from the URL; reject anything that could escape POSTS_DIR.
  if (!/^[\w-]+$/.test(slug)) return null

  let raw: string
  try {
    raw = await readFile(path.join(POSTS_DIR, `${slug}.md`), 'utf8')
  } catch {
    return null
  }
  return parsePost(slug, raw)
}
