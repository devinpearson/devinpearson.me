import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import {
  blogFeedUrl,
  personJsonLd,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
  twitterHandle,
} from '@/lib/site'

import '@/styles/tailwind.css'
import '@/styles/prism.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: '%s - Devin Pearson',
    default: siteTitle,
  },
  description: siteDescription,
  authors: [{ name: 'Devin Pearson', url: siteUrl }],
  creator: 'Devin Pearson',
  alternates: {
    canonical: './',
    types: {
      'application/rss+xml': blogFeedUrl,
    },
  },
  openGraph: {
    type: 'website',
    siteName,
    locale: 'en_ZA',
    url: './',
  },
  twitter: {
    card: 'summary_large_image',
    site: twitterHandle,
    creator: twitterHandle,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd()).replace(/</g, '\\u003c'),
          }}
        />
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
