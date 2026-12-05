import nextMDX from '@next/mdx'

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  // The Docker image (Dockerfile) builds with NEXT_OUTPUT=standalone: a self-contained
  // server.js with only the node_modules it needs. Local builds keep `next start`.
  output: process.env.NEXT_OUTPUT === 'standalone' ? 'standalone' : undefined,
  // Trace from this folder, not a stray lockfile higher up on a dev machine.
  outputFileTracingRoot: import.meta.dirname,
  turbopack: { root: import.meta.dirname },
  // The old Articles section is retired in favour of the blog. The three article pages stay up
  // so existing links keep working; the index and the RSS feed point at the blog.
  async redirects() {
    return [
      {
        source: '/articles',
        destination: 'https://blog.devinpearson.me',
        permanent: true,
      },
      {
        source: '/feed.xml',
        destination: 'https://blog.devinpearson.me/rss/',
        permanent: true,
      },
    ]
  },
}

// Plugins are named, not imported: Turbopack passes loader options across to Rust, so they
// have to be serialisable.
const withMDX = nextMDX({
  extension: /\.mdx?$/,
  options: {
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: ['@mapbox/rehype-prism'],
  },
})

export default withMDX(nextConfig)
