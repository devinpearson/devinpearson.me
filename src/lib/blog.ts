import * as cheerio from 'cheerio'

import { blogUrl } from '@/lib/site'

export interface BlogPost {
  title: string
  url: string
  date: string
  description: string
}

// How often the homepage re-reads the blog's RSS feed, in seconds.
export const BLOG_REVALIDATE_SECONDS = 3600

function excerpt(text: string, maxLength = 180) {
  let clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= maxLength) return clean
  let cut = clean.slice(0, maxLength)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[,.;:]$/, '')}…`
}

// Latest posts from the Ghost blog's RSS feed. Returns [] when the feed can't be read, so the
// homepage still renders (and falls back to the site's own articles).
export async function getLatestBlogPosts(limit = 4): Promise<Array<BlogPost>> {
  try {
    let response = await fetch(`${blogUrl}/rss/`, {
      next: { revalidate: BLOG_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) return []

    let $ = cheerio.load(await response.text(), { xmlMode: true })

    return $('item')
      .toArray()
      .slice(0, limit)
      .map((item) => {
        let $item = $(item)
        // Descriptions can hold HTML; keep the text only.
        let description = cheerio
          .load($item.children('description').text())
          .root()
          .text()

        return {
          title: $item.children('title').text().trim(),
          url: $item.children('link').text().trim(),
          date: new Date($item.children('pubDate').text()).toISOString(),
          description: excerpt(description),
        }
      })
      .filter((post) => post.title && post.url.startsWith(blogUrl))
  } catch {
    return []
  }
}
