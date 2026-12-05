import { type Metadata } from 'next'
import Image from 'next/image'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import iconAcademicCap from '@/images/icons/academic-cap.svg'
import iconBoltSlash from '@/images/icons/bolt-slash.svg'
import iconWallet from '@/images/icons/wallet.svg'
import iconCreditCard from '@/images/icons/credit-card.svg'
import iconCodeBracket from '@/images/icons/code-bracket.svg'

const projects = [
  {
    name: 'Toastmasters Performance Dashboards',
    description:
      'Interactive dashboards for club, area, division and district performance: membership growth, club health, payments and Distinguished progress, with history, so leaders can spot trends and risks earlier.',
    link: {
      href: 'https://reports.devinpearson.me',
      label: 'reports.devinpearson.me',
    },
    logo: iconAcademicCap,
  },
  {
    name: 'Toastmasters Dashboards API and AI connector',
    description:
      'An open API over the same daily Toastmasters data, plus an AI connector so leaders can ask questions about their clubs, areas and divisions in plain language.',
    link: {
      href: 'https://reports.devinpearson.me/api-docs',
      label: 'API docs',
    },
    logo: iconCodeBracket,
  },
  {
    name: 'More Toastmasters tools',
    description:
      'Free tools for clubs and leaders, from contest tallying and meeting procedure training to a new-member path, invoices, short links and a December speaking challenge.',
    link: { href: '/toastmasters', label: 'See all Toastmasters tools' },
    logo: iconAcademicCap,
  },
  {
    name: 'Investec Programmable Banking CLI',
    description:
      'A command-line app for managing Investec programmable card code from your editor, with AI-generated card code and a local simulator to test it before deploying.',
    link: {
      href: 'https://github.com/devinpearson/ipb',
      label: 'devinpearson/ipb on GitHub',
    },
    logo: iconCreditCard,
  },
  {
    name: 'Investec Programmable Card Emulator',
    description:
      'An emulator for Investec’s programmable card code. It uses Node’s VM module to run code in a sandboxed environment.',
    link: {
      href: 'https://github.com/devinpearson/programmable-card-code-emulator',
      label: 'devinpearson/programmable-card-code-emulator on GitHub',
    },
    logo: iconCreditCard,
  },
  {
    name: 'Programmed a Boston Dynamics Spot',
    description:
      'I was asked to assist the University of Johannesburg with their Boston Dynamics robot. I helped program its first steps to demo to media and the university chancellor.',
    link: {
      href: 'https://x.com/devin_pearson/status/1435562945438752770?s=20',
      label: 'See the post on X',
    },
    logo: iconAcademicCap,
  },
  {
    name: 'MyMonero Monero Client',
    description:
      'Recreated a very complex library into a new JS package that used a WASM with decent error handling.',
    link: {
      href: 'https://github.com/mymonero/mymonero-utils/tree/master/packages/mymonero-monero-client',
      label: 'mymonero/mymonero-utils on GitHub',
    },
    logo: iconWallet,
  },
  {
    name: 'EskomSePush Electronic Badge',
    description:
      'Built a loadshedding status badge for a community challenge that worked when the power was off.',
    link: {
      href: 'https://x.com/devin_pearson/status/1585967183448125440?s=20',
      label: 'See the post on X',
    },
    logo: iconBoltSlash,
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
  title: 'Projects',
  description: 'Things I’ve made trying to put my dent in the universe.',
}

export default function Projects() {
  return (
    <SimpleLayout
      title="Projects I’m proud of."
      intro="I love working on small projects that interest me, many haven’t made it here yet, but more will in future."
    >
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => (
          <Card as="li" key={project.name}>
            <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
              <Image
                src={project.logo}
                alt=""
                className="h-8 w-8"
                unoptimized
              />
            </div>
            <h2 className="mt-6 text-base font-semibold text-zinc-800 dark:text-zinc-100">
              <Card.Link href={project.link.href}>{project.name}</Card.Link>
            </h2>
            <Card.Description>{project.description}</Card.Description>
            <p className="relative z-10 mt-6 flex text-sm font-medium text-zinc-400 transition group-hover:text-teal-500 dark:text-zinc-200">
              <LinkIcon className="h-6 w-6 flex-none" />
              <span className="ml-2">{project.link.label}</span>
            </p>
          </Card>
        ))}
      </ul>
    </SimpleLayout>
  )
}
