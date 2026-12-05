// Shared facts about the site and its author, used by metadata, the sitemap and JSON-LD.

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://devinpearson.me'
).replace(/\/$/, '')

export const blogUrl = 'https://blog.devinpearson.me'

// The blog's RSS feed. /feed.xml on this site redirects here (see next.config.mjs).
export const blogFeedUrl = `${blogUrl}/rss/`

export const contactEmail = 'devin@devinpearson.me'

export function mailto(subject?: string) {
  return subject
    ? `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`
    : `mailto:${contactEmail}`
}

export const siteName = 'Devin Pearson'

export const siteTitle =
  'Devin Pearson - Platform engineer, open source developer, and speaker'

export const siteDescription =
  'I’m Devin, a platform engineer and engineering leader in Johannesburg, South Africa, working on API platforms, developer experience and open source tools.'

export const socialProfiles = {
  github: 'https://github.com/devinpearson',
  linkedin: 'https://www.linkedin.com/in/pearsondevin',
  x: 'https://x.com/devin_pearson',
}

export const twitterHandle = '@devin_pearson'

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: 'Devin Pearson',
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    jobTitle: 'API Platform Engineer',
    description: siteDescription,
    worksFor: { '@type': 'Organization', name: 'Investec' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Johannesburg',
      addressCountry: 'ZA',
    },
    memberOf: {
      '@type': 'Organization',
      name: 'Toastmasters International District 74',
    },
    knowsAbout: [
      'API platforms',
      'Developer experience',
      'Platform engineering',
      'Open source',
      'Programmable banking',
      'Public speaking',
    ],
    sameAs: [
      socialProfiles.github,
      socialProfiles.linkedin,
      socialProfiles.x,
      blogUrl,
    ],
  }
}
