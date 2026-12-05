import { type MetadataRoute } from 'next'

import { getAllArticles } from '@/lib/articles'
import { siteUrl } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let pages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: 'weekly', priority: 1 },
    ...[
      'about',
      'toastmasters',
      'projects',
      'speaking',
      'articles',
      'uses',
    ].map((page) => ({
      url: `${siteUrl}/${page}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]

  let articles = (await getAllArticles()).map((article) => ({
    url: `${siteUrl}/articles/${article.slug}`,
    lastModified: new Date(article.date),
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }))

  return [...pages, ...articles]
}
