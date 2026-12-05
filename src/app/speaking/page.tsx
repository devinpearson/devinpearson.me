import { type Metadata } from 'next'

import { Button } from '@/components/Button'
import { Card } from '@/components/Card'
import { Section } from '@/components/Section'
import { SimpleLayout } from '@/components/SimpleLayout'
import portraitImage from '@/images/portrait.jpg'
import { mailto } from '@/lib/site'

function SpeakingSection({
  children,
  ...props
}: React.ComponentPropsWithoutRef<typeof Section>) {
  return (
    <Section {...props}>
      <div className="space-y-16">{children}</div>
    </Section>
  )
}

function Appearance({
  title,
  description,
  event,
  cta,
  href,
}: {
  title: string
  description: string
  event: string
  cta?: string
  href?: string
}) {
  return (
    <Card as="article">
      <Card.Title as="h3" href={href}>
        {title}
      </Card.Title>
      <Card.Eyebrow decorate>{event}</Card.Eyebrow>
      <Card.Description>{description}</Card.Description>
      {href && cta && <Card.Cta>{cta}</Card.Cta>}
    </Card>
  )
}

function Topic({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <Card as="article">
      <Card.Title as="h3">{title}</Card.Title>
      <Card.Description>{children}</Card.Description>
    </Card>
  )
}

const shortBio =
  'Devin Pearson is an API Platform Engineer at Investec in Johannesburg, where he works on the API platforms, tooling and standards that developers build on. He is a Distinguished Toastmaster and Program Quality Director for Toastmasters District 74.'

const longBio = [
  'Devin Pearson is an API Platform Engineer at Investec in Johannesburg, South Africa. He has built software professionally since 2008, from reseller APIs and payments to crypto wallets, and spent three years on Investec’s developer experience team before moving to its API platform. Along the way he has built open source tools for Investec’s programmable banking community, including a command-line app and a card code emulator.',
  'Outside of code, Devin is a Distinguished Toastmaster and Program Quality Director for District 74, which covers South Africa, Botswana, Namibia and Lesotho. He builds free tools for Toastmasters clubs and leaders, including daily performance dashboards and an open API with an AI connector, and writes about Toastmasters data and leadership on his blog, From Data to Decisions.',
]

export const metadata: Metadata = {
  title: 'Speaking',
  description:
    'Talks on API platforms, developer experience and data-driven leadership, and how to invite me to speak at your event.',
}

export default function Speaking() {
  return (
    <SimpleLayout
      title="I speak about API platforms, developer experience and leadership."
      intro="I’ve spoken at conferences, meetups and universities, mostly in Johannesburg. Speaking lets me share my work and spark people’s creativity, and I’m always happy to talk to a new audience."
    >
      <div className="space-y-20">
        <SpeakingSection title="Invite me to speak" id="invite">
          <div className="space-y-6">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              I speak at developer conferences, meetups, universities and
              Toastmasters events. Send me the date, the audience and what you
              have in mind, and I’ll get back to you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href={mailto('Speaking invitation')}>
                Invite me to speak
              </Button>
              <Button
                href={portraitImage.src}
                variant="secondary"
                download="Devin-Pearson-headshot.jpg"
              >
                Download headshot
              </Button>
            </div>
          </div>
        </SpeakingSection>
        <SpeakingSection title="Talk topics">
          <Topic title="API platforms and developer experience">
            What it takes to build an API platform developers enjoy using:
            standards, tooling, documentation and community, drawn from my work
            on Investec’s programmable banking APIs.
          </Topic>
          <Topic title="Data-driven volunteer leadership">
            How volunteer leaders can use the data they already have to spot
            risks early and make better decisions, using the Toastmasters
            dashboards I built for District 74 as the example.
          </Topic>
          <Topic title="Building AI connectors on open data">
            Turning an open API into something people can question in plain
            language: designing the API, the AI connector on top of it, and what
            I learned along the way.
          </Topic>
        </SpeakingSection>
        <SpeakingSection title="Speaker bio">
          <div className="space-y-6 text-sm text-zinc-600 dark:text-zinc-400">
            <div>
              <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                Short
              </h3>
              <p className="mt-2">{shortBio}</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">
                Long
              </h3>
              {longBio.map((paragraph) => (
                <p key={paragraph} className="mt-2">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </SpeakingSection>
        <SpeakingSection title="Conferences">
          <Appearance
            href="https://www.devconf.co.za/"
            title="Co-creating API Banking"
            description="A technical deep-dive into the Investec API, this technical walkthrough will demonstrate real-world applications and community-driven projects."
            event="ZA DevConf 2024"
            cta="Event Page"
          />
          <Appearance
            href="https://youtu.be/tmZvwh9syZY?si=9_hg0Bh5ugSe6ZC-"
            title="Shedding Some Light-ning on Lightning Integrations"
            description="I gave a technical breakdown on how my team experienced integrating with the lightning network, as one of the first projects to do it successfully."
            event="Magical Crypto Friends 2019"
            cta="Watch video"
          />
        </SpeakingSection>
        <SpeakingSection title="Meetup Talks">
          <Appearance
            title="Investec Blockly - A new way to code"
            description="Demonstrated how you can use Blockly to create your own programmable card code for your Investec card using code blocks."
            event="Programmable Banking Meetup, March 2024"
          />
          <Appearance
            href="https://www.meetup.com/johannesburg-ms-dev-user-group/events/299629750/"
            title="Co-creating API Banking"
            description="Demonstrated how Investec bank enables developers to access and interact with programmable cards and bank accounts."
            event="Johannesburg MS Developer User Group, March 2024"
            cta="Meetup Page"
          />
          <Appearance
            href="https://www.wits.ac.za/wsoa/"
            title="NFTs - The future of digital art"
            description="Guest Seminar at University of the Witwatersrand. I showed different ways that NFTs are being used in the art world and how they can be used to create new revenue streams for artists."
            event="Wits School of the Arts Creative Research Postgraduate Seminar and Workshop Programme, September 2022"
            cta="Wits School of the Arts"
          />
        </SpeakingSection>
      </div>
    </SimpleLayout>
  )
}
