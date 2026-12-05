import Image, { type ImageProps } from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Container } from '@/components/Container'
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/SocialIcons'
import logoMyMonero from '@/images/logos/mymonero.svg'
import logoGlobee from '@/images/logos/globee.svg'
import logoSlazLabs from '@/images/logos/slaz.svg'
import logoLavaLampLab from '@/images/logos/lava-lamp-lab.svg'
import image1 from '@/images/photos/straw.jpg'
import image2 from '@/images/photos/sleep.jpg'
import image3 from '@/images/photos/talking.jpg'
import image4 from '@/images/photos/peek.jpg'
import image5 from '@/images/photos/dino.jpg'
import { type ArticleWithSlug, getAllArticles } from '@/lib/articles'
import { type BlogPost, getLatestBlogPosts } from '@/lib/blog'
import { blogUrl, mailto } from '@/lib/site'
import { formatDate } from '@/lib/formatDate'

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 7.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="m4 6 6.024 5.479a2.915 2.915 0 0 0 3.952 0L20 6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function BriefcaseIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M2.75 9.75a3 3 0 0 1 3-3h12.5a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3H5.75a3 3 0 0 1-3-3v-8.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M3 14.25h6.249c.484 0 .952-.002 1.316.319l.777.682a.996.996 0 0 0 1.316 0l.777-.682c.364-.32.832-.319 1.316-.319H21M8.75 6.5V4.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V6.5"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function MicrophoneIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M8.75 6.75a3.25 3.25 0 0 1 6.5 0v4.5a3.25 3.25 0 0 1-6.5 0v-4.5Z"
        className="fill-zinc-100 stroke-zinc-400 dark:fill-zinc-100/10 dark:stroke-zinc-500"
      />
      <path
        d="M5.75 11.25a6.25 6.25 0 0 0 12.5 0M12 17.5v3.75M9 21.25h6"
        className="stroke-zinc-400 dark:stroke-zinc-500"
      />
    </svg>
  )
}

function ArrowDownIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}>
      <path
        d="M4.75 8.75 8 12.25m0 0 3.25-3.5M8 12.25v-8.5"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Article({ article }: { article: ArticleWithSlug }) {
  return (
    <Card as="article">
      <Card.Title href={`/articles/${article.slug}`}>
        {article.title}
      </Card.Title>
      <Card.Eyebrow as="time" dateTime={article.date} decorate>
        {formatDate(article.date)}
      </Card.Eyebrow>
      <Card.Description>{article.description}</Card.Description>
      <Card.Cta>Read article</Card.Cta>
    </Card>
  )
}

function BlogPostCard({ post }: { post: BlogPost }) {
  return (
    <Card as="article">
      <Card.Title href={post.url}>{post.title}</Card.Title>
      <Card.Eyebrow as="time" dateTime={post.date} decorate>
        {formatDate(post.date)}
      </Card.Eyebrow>
      {post.description && (
        <Card.Description>{post.description}</Card.Description>
      )}
      <Card.Cta>Read on the blog</Card.Cta>
    </Card>
  )
}

function LatestWriting({
  posts,
  articles,
}: {
  posts: Array<BlogPost>
  articles: Array<ArticleWithSlug>
}) {
  if (posts.length === 0) {
    return (
      <div className="flex flex-col gap-16">
        {articles.map((article) => (
          <Article key={article.slug} article={article} />
        ))}
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-16">
      <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        Latest from{' '}
        <Link
          href={blogUrl}
          className="text-teal-500 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
        >
          my blog
        </Link>
      </h2>
      {posts.map((post) => (
        <BlogPostCard key={post.url} post={post} />
      ))}
      <Link
        href={blogUrl}
        className="text-sm font-medium text-teal-500 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
      >
        All posts on blog.devinpearson.me <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-zinc-500 transition group-hover:fill-zinc-600 dark:fill-zinc-400 dark:group-hover:fill-zinc-300" />
    </Link>
  )
}

function Newsletter() {
  return (
    <form
      action="/thank-you"
      className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40"
    >
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <MailIcon className="h-6 w-6 flex-none" />
        <span className="ml-3">Stay up to date</span>
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        Get notified when I publish something new, and unsubscribe at any time.
      </p>
      <div className="mt-6 flex">
        <input
          type="email"
          placeholder="Email address"
          aria-label="Email address"
          required
          className="min-w-0 flex-auto appearance-none rounded-md border border-zinc-900/10 bg-white px-3 py-[calc(theme(spacing.2)-1px)] shadow-md shadow-zinc-800/5 placeholder:text-zinc-400 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-500/10 sm:text-sm dark:border-zinc-700 dark:bg-zinc-700/[0.15] dark:text-zinc-200 dark:placeholder:text-zinc-500 dark:focus:border-teal-400 dark:focus:ring-teal-400/10"
        />
        <Button type="submit" className="ml-4 flex-none">
          Join
        </Button>
      </div>
    </form>
  )
}

interface Role {
  company: string
  title: string
  logo?: ImageProps['src']
  start: string | { label: string; dateTime: string }
  end: string | { label: string; dateTime: string }
}

function Role({ role }: { role: Role }) {
  let startLabel =
    typeof role.start === 'string' ? role.start : role.start.label
  let startDate =
    typeof role.start === 'string' ? role.start : role.start.dateTime

  let endLabel = typeof role.end === 'string' ? role.end : role.end.label
  let endDate = typeof role.end === 'string' ? role.end : role.end.dateTime

  return (
    <li className="flex gap-4">
      <div className="relative mt-1 flex h-10 w-10 flex-none items-center justify-center rounded-full shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
        {role.logo ? (
          <Image src={role.logo} alt="" className="h-7 w-7" unoptimized />
        ) : (
          <span
            aria-hidden="true"
            className="text-xs font-semibold text-zinc-500 dark:text-zinc-400"
          >
            {role.company
              .split(' ')
              .map((word) => word[0])
              .join('')
              .slice(0, 2)}
          </span>
        )}
      </div>
      <dl className="flex flex-auto flex-wrap gap-x-2">
        <dt className="sr-only">Company</dt>
        <dd className="w-full flex-none text-sm font-medium text-zinc-900 dark:text-zinc-100">
          {role.company}
        </dd>
        <dt className="sr-only">Role</dt>
        <dd className="text-xs text-zinc-500 dark:text-zinc-400">
          {role.title}
        </dd>
        <dt className="sr-only">Date</dt>
        <dd
          className="ml-auto text-xs text-zinc-400 dark:text-zinc-500"
          aria-label={`${startLabel} until ${endLabel}`}
        >
          <time dateTime={startDate}>{startLabel}</time>{' '}
          <span aria-hidden="true">—</span>{' '}
          <time dateTime={endDate}>{endLabel}</time>
        </dd>
      </dl>
    </li>
  )
}

const present = {
  label: 'Present',
  dateTime: new Date().getFullYear().toString(),
}

function RoleList({
  title,
  icon: Icon,
  roles,
  children,
}: {
  title: string
  icon: React.ComponentType<{ className?: string }>
  roles: Array<Role>
  children?: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-zinc-100 p-6 dark:border-zinc-700/40">
      <h2 className="flex text-sm font-semibold text-zinc-900 dark:text-zinc-100">
        <Icon className="h-6 w-6 flex-none" />
        <span className="ml-3">{title}</span>
      </h2>
      <ol className="mt-6 space-y-4">
        {roles.map((role, roleIndex) => (
          <Role key={roleIndex} role={role} />
        ))}
      </ol>
      {children}
    </div>
  )
}

function Resume() {
  let resume: Array<Role> = [
    {
      company: 'Investec',
      title: 'API Platform Engineer',
      start: '2025',
      end: present,
    },
    {
      company: 'Investec',
      title: 'Developer Experience (contract)',
      start: '2022',
      end: '2025',
    },
    {
      company: 'Slaz Labs',
      title: 'Head of Engineering',
      logo: logoSlazLabs,
      start: '2022',
      end: '2025',
    },
    {
      company: 'MyMonero',
      title: 'Lead Maintainer',
      logo: logoMyMonero,
      start: '2020',
      end: '2022',
    },
    {
      company: 'GloBee',
      title: 'Software Architect & Team Lead',
      logo: logoGlobee,
      start: '2017',
      end: '2020',
    },
    {
      company: 'Reline Digital',
      title: 'Managing Director',
      start: '2017',
      end: present,
    },
    {
      company: 'Lava Lamp Lab',
      title: 'Senior Developer',
      logo: logoLavaLampLab,
      start: '2016',
      end: '2017',
    },
  ]

  return (
    <RoleList title="Work" icon={BriefcaseIcon} roles={resume}>
      <Button
        href="/Devin-Pearson-Resume.pdf"
        variant="secondary"
        className="group mt-6 w-full"
      >
        Download CV
        <ArrowDownIcon className="h-4 w-4 stroke-zinc-400 transition group-active:stroke-zinc-600 dark:group-hover:stroke-zinc-50 dark:group-active:stroke-zinc-50" />
      </Button>
    </RoleList>
  )
}

function Leadership() {
  let roles: Array<Role> = [
    {
      company: 'Toastmasters District 74',
      title: 'Program Quality Director',
      start: '2026',
      end: present,
    },
    {
      company: 'Toastmasters District 74',
      title: 'Club Growth Director',
      start: '2025',
      end: '2026',
    },
    {
      company: 'Toastmasters District 74',
      title: 'Division Director',
      start: '2024',
      end: '2025',
    },
  ]

  return (
    <RoleList
      title="Volunteer leadership"
      icon={MicrophoneIcon}
      roles={roles}
    />
  )
}

const photos = [
  {
    src: image1,
    alt: 'Devin in a straw hat and sunglasses, outdoors on a sunny veranda',
  },
  { src: image2, alt: 'Devin dozing in a black hoodie' },
  {
    src: image3,
    alt: 'Devin speaking with a microphone in front of a projected slide',
  },
  { src: image4, alt: 'Devin peeking through the opening of a red inflatable' },
  {
    src: image5,
    alt: 'Devin taking a mirror selfie in a green dinosaur onesie',
  },
]

function Photos() {
  let rotations = ['rotate-2', '-rotate-2', 'rotate-2', 'rotate-2', '-rotate-2']

  return (
    <div className="mt-16 sm:mt-20">
      <div className="-my-4 flex justify-center gap-5 overflow-hidden py-4 sm:gap-8">
        {photos.map((photo, imageIndex) => (
          <div
            key={photo.src.src}
            className={clsx(
              'relative aspect-[9/10] w-44 flex-none overflow-hidden rounded-xl bg-zinc-100 sm:w-72 sm:rounded-2xl dark:bg-zinc-800',
              rotations[imageIndex % rotations.length],
            )}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              sizes="(min-width: 640px) 18rem, 11rem"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

// Re-render at most hourly so new blog posts show up without a deploy. Must be a literal;
// keep it in step with BLOG_REVALIDATE_SECONDS in src/lib/blog.ts.
export const revalidate = 3600

export default async function Home() {
  let [posts, articles] = await Promise.all([
    getLatestBlogPosts(4),
    getAllArticles().then((articles) => articles.slice(0, 4)),
  ])

  return (
    <>
      <Container className="mt-9">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            Platform engineer, open source developer, and speaker.
          </h1>
          <p className="mt-6 text-base text-zinc-600 dark:text-zinc-400">
            I’m Devin, a platform engineer and engineering leader based in
            Johannesburg, South Africa. I work on API platforms and developer
            experience at Investec, build open source tools for programmable
            banking, and serve as Program Quality Director for Toastmasters in
            Southern Africa.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button href={mailto()}>Get in touch</Button>
            <Button href="/speaking#invite" variant="secondary">
              Invite me to speak
            </Button>
          </div>
          <div className="mt-6 flex gap-6">
            <SocialLink
              href="https://x.com/devin_pearson"
              aria-label="Follow on X"
              icon={XIcon}
            />
            <SocialLink
              href="https://github.com/devinpearson"
              aria-label="Follow on GitHub"
              icon={GitHubIcon}
            />
            <SocialLink
              href="https://www.linkedin.com/in/pearsondevin"
              aria-label="Follow on LinkedIn"
              icon={LinkedInIcon}
            />
          </div>
        </div>
      </Container>
      <Photos />
      <Container className="mt-24 md:mt-28">
        <div className="mx-auto grid max-w-xl grid-cols-1 gap-y-20 lg:max-w-none lg:grid-cols-2">
          <LatestWriting posts={posts} articles={articles} />
          {/* Work comes first on small screens, so engineering visitors see it before the blog. */}
          <div className="order-first space-y-10 lg:order-none lg:pl-16 xl:pl-24">
            {/* <Newsletter /> */}
            <Resume />
            <Leadership />
          </div>
        </div>
      </Container>
    </>
  )
}
