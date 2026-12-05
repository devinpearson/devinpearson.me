import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { GitHubIcon, LinkedInIcon, XIcon } from '@/components/SocialIcons'
import portraitImage from '@/images/portrait.jpg'

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

function AboutList({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section>
      <h2 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
        {title}
      </h2>
      <ul
        role="list"
        className="mt-4 space-y-3 text-sm text-zinc-600 dark:text-zinc-400"
      >
        {children}
      </ul>
    </section>
  )
}

export const metadata: Metadata = {
  title: 'About',
  description:
    'I’m Devin Pearson, a platform engineer and engineering leader in Johannesburg, South Africa.',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src={portraitImage}
              alt="Portrait of Devin Pearson"
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            I’m Devin Pearson. I live in Johannesburg, South Africa, where I
            build platforms that developers can rely on.
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>
              I’ve always been a tinkerer. I loved taking electronic devices
              apart and putting them back together before moving on to
              programming. I wrote my first program in the first grade, in
              BASIC: it printed my name on the screen, and I was hooked.
            </p>
            <p>
              Since then I don’t think a month has passed where I haven’t
              programmed something. I’ve been building software professionally
              since 2008, starting with PHP and backend systems at Firewalk
              Systems and domains.co.za, where I built reseller APIs and
              coordinated the first ICANN technical integration assessment in
              South Africa. From there I worked on APIs for mobile and frontend
              teams at Webfluential and Lava Lamp Lab, and then moved into
              payments and crypto as software architect and team lead at GloBee
              and lead maintainer of MyMonero, looking after its development,
              DevOps, releases and support.
            </p>
            <p>
              As Head of Engineering at Slaz Labs I led a team developing new
              offerings. Today I’m an API Platform Engineer at Investec, after
              three years on its developer experience team: I work on the API
              platforms, tooling and standards that make it easy for developers
              to build on the bank, and I’ve built a lot of open source tooling
              for Investec’s programmable banking community along the way. I
              also run Reline Digital, building software for clients.
            </p>
            <p>
              Outside of code I’m a Distinguished Toastmaster. I serve as
              Program Quality Director for District 74, which covers South
              Africa, Botswana, Namibia and Lesotho, leading the district’s
              education and leadership training, after a year as Club Growth
              Director and a year as a Division Director in Johannesburg. I
              built the district’s performance dashboards to help club and
              district leaders see where they stand.
            </p>
            <p>
              Most of what I know I taught myself, and I’m still learning: I’m
              currently completing a Postgraduate Diploma in Management Practice
              at Henley Business School Africa.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2">
            <AboutList title="Education">
              <li>
                Postgraduate Diploma in Management Practice, Henley Business
                School Africa (in progress)
              </li>
              <li>
                Advanced Diploma in Management Practice, Henley Business School
                Africa, 2026
              </li>
              <li>
                Advanced Certificate in Management Practice, Henley Business
                School Africa, 2025
              </li>
              <li>
                Certificate in Business Analysis, Faculty Training Institute,
                2014
              </li>
              <li>
                Diploma in Information Systems (Software Development), Computer
                Training Institute, 2008
              </li>
            </AboutList>
            <AboutList title="Certifications">
              <li>Microsoft Certified: Azure AI Fundamentals, 2026</li>
              <li>Microsoft Certified: Azure Fundamentals, 2025</li>
              <li>Distinguished Toastmaster (DTM)</li>
            </AboutList>
            <AboutList title="What I work with">
              <li>API platforms, API design and standards</li>
              <li>Developer experience and developer tooling</li>
              <li>TypeScript, Node.js and PHP</li>
              <li>Programmable banking and payments</li>
              <li>Microsoft Azure</li>
            </AboutList>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink href="https://x.com/devin_pearson" icon={XIcon}>
              Follow on X
            </SocialLink>
            <SocialLink
              href="https://github.com/devinpearson"
              icon={GitHubIcon}
              className="mt-4"
            >
              Follow on GitHub
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/pearsondevin"
              icon={LinkedInIcon}
              className="mt-4"
            >
              Follow on LinkedIn
            </SocialLink>
            <SocialLink
              href="mailto:devin@devinpearson.me"
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              devin@devinpearson.me
            </SocialLink>
          </ul>
        </div>
      </div>
    </Container>
  )
}
