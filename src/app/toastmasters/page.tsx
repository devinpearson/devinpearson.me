import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { mailto } from '@/lib/site'
import iconAcademicCap from '@/images/icons/academic-cap.svg'
import iconCalendar from '@/images/icons/calendar.svg'
import iconChartBar from '@/images/icons/chart-bar.svg'
import iconCodeBracket from '@/images/icons/code-bracket.svg'
import iconDocumentText from '@/images/icons/document-text.svg'
import iconLink from '@/images/icons/link.svg'
import iconScale from '@/images/icons/scale.svg'
import iconTrophy from '@/images/icons/trophy.svg'

type Tool = {
  name: string
  description: string
  audience: string
  link: { href: string; label: string }
  logo: typeof iconChartBar
}

const tools: Array<Tool> = [
  {
    name: 'Devin’s Dashboards',
    description:
      'Daily performance dashboards for every club, area, division, district and region: membership, payments, Distinguished progress and history, with planning tools and a directory of Toastmasters tools.',
    audience: 'Club officers and district leaders',
    link: {
      href: 'https://reports.devinpearson.me',
      label: 'reports.devinpearson.me',
    },
    logo: iconChartBar,
  },
  {
    name: 'Dashboards API and AI connector',
    description:
      'An open API over the same daily data, plus an AI connector so leaders can ask questions about their clubs, areas and divisions in plain language.',
    audience: 'Developers and district teams',
    link: {
      href: 'https://reports.devinpearson.me/api-docs',
      label: 'reports.devinpearson.me/api-docs',
    },
    logo: iconCodeBracket,
  },
  {
    name: '24 Days of Toastmasters',
    description:
      'A December advent calendar of daily speaking challenges, with a leaderboard so clubs can compete.',
    audience: 'Members and clubs',
    link: { href: 'https://24.toast.li', label: '24.toast.li' },
    logo: iconCalendar,
  },
  {
    name: 'Club Links',
    description:
      'Short, memorable links for clubs, with click counts so you can see which ones get used.',
    audience: 'Club officers',
    link: { href: 'https://toast.li', label: 'toast.li' },
    logo: iconLink,
  },
  {
    name: 'Tally Room',
    description:
      'Run a speech contest from your phone: judging, timing and tallying in one place.',
    audience: 'Contest chairs, judges and counters',
    link: {
      href: 'https://contest.devinpearson.me',
      label: 'contest.devinpearson.me',
    },
    logo: iconTrophy,
  },
  {
    name: 'Take the Chair',
    description:
      'A 13-module course on chairing a business meeting with Robert’s Rules of Order.',
    audience: 'Club presidents and anyone chairing a meeting',
    link: {
      href: 'https://rules.devinpearson.me',
      label: 'rules.devinpearson.me',
    },
    logo: iconScale,
  },
  {
    name: 'Take the Floor',
    description:
      'A step-by-step path through a new member’s first 90 days: mentor assigned, Ice Breaker booked, first role taken.',
    audience: 'New members and their mentors',
    link: {
      href: 'https://floor.devinpearson.me',
      label: 'floor.devinpearson.me',
    },
    logo: iconAcademicCap,
  },
  {
    name: 'Toasty Invoices',
    description:
      'Membership invoices with dues and pro-rata amounts worked out for you.',
    audience: 'Club treasurers',
    link: {
      href: 'https://invoice.devinpearson.me',
      label: 'invoice.devinpearson.me',
    },
    logo: iconDocumentText,
  },
]

function LinkIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l-1.06-1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l1.06 1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06-1.06Zm3.359.53-.884.884 1.06 1.06.885-.883-1.061-1.06Zm-4.95-2.12 1.414-1.415L12 6.344l-1.415 1.413 1.061 1.061Zm0 3.535a2.5 2.5 0 0 1 0-3.536l-1.06-1.06a4 4 0 0 0 0 5.656l1.06-1.06Zm4.95-4.95a2.5 2.5 0 0 1 0 3.535L17.656 12a4 4 0 0 0 0-5.657l-1.06 1.06Zm1.06-1.06a4 4 0 0 0-5.656 0l1.06 1.06a2.5 2.5 0 0 1 3.536 0l1.06-1.06Zm-7.07 7.07.176.177 1.06-1.06-.176-.177-1.06 1.06Zm-3.183-.353.884-.884-1.06-1.06-.884.883 1.06 1.06Zm4.95 2.121-1.414 1.414 1.06 1.06 1.415-1.413-1.06-1.061Zm0-3.536a2.5 2.5 0 0 1 0 3.536l1.06 1.06a4 4 0 0 0 0-5.656l-1.06 1.06Zm-4.95 4.95a2.5 2.5 0 0 1 0-3.535L6.344 12a4 4 0 0 0 0 5.656l1.06-1.06Zm-1.06 1.06a4 4 0 0 0 5.657 0l-1.061-1.06a2.5 2.5 0 0 1-3.535 0l-1.061 1.06Zm7.07-7.07-.176-.177-1.06 1.06.176.178 1.06-1.061Z"
        fill="currentColor"
      />
    </svg>
  )
}

export const metadata: Metadata = {
  title: 'Toastmasters tools',
  description:
    'Free tools I build for Toastmasters clubs and leaders: performance dashboards, an API, contest tallying, meeting procedure training, a new-member path, invoices, short links and a December speaking challenge.',
}

export default function Toastmasters() {
  return (
    <SimpleLayout
      title="Tools I build for Toastmasters."
      intro="I’m a Distinguished Toastmaster and District 74’s Program Quality Director. I build free tools that take the busywork out of running clubs, areas and districts, and turn Toastmasters data into decisions. Everything here is live and free to use."
    >
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      >
        {tools.map((tool) => (
          <Card as="li" key={tool.name}>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image src={tool.logo} alt="" className="h-8 w-8" unoptimized />
            </div>
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link href={tool.link.href}>{tool.name}</Card.Link>
            </h2>
            <Card.Description>{tool.description}</Card.Description>
            <p className="relative z-10 mt-2 text-sm text-zinc-500 dark:text-zinc-400">
              For: {tool.audience}
            </p>
            <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon className="h-6 w-6 flex-none" />
              <span className="ml-2">{tool.link.label}</span>
            </p>
          </Card>
        ))}
      </ul>
      <div className="mt-20 max-w-2xl rounded-2xl border border-zinc-100 p-6 text-sm text-zinc-600 dark:border-zinc-700/40 dark:text-zinc-400">
        <p>
          These tools are free and unofficial. They are independent projects and
          are not affiliated with or endorsed by Toastmasters International.
        </p>
        <p className="mt-4">
          <Link
            href={mailto('Toastmasters tools feedback')}
            className="font-medium text-teal-500 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
          >
            Suggest a feature or report a problem
          </Link>
        </p>
      </div>
      <p className="mt-12 max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
        I write about the thinking behind these tools, and about Toastmasters
        data and leadership, on my blog,{' '}
        <Link
          href="https://blog.devinpearson.me"
          className="font-medium text-teal-500 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300"
        >
          From Data to Decisions
        </Link>
        .
      </p>
    </SimpleLayout>
  )
}
