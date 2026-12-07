import { Github, Linkedin } from '../shared/site/SocialIcons'
import { ArrowRight, Download, Mail } from 'lucide-react'

import { SiteShell } from '../shared/site/SiteShell'
import { ActionButton, TextLink } from '../shared/site/Buttons'
import type { Navigate } from '../shared/site/types'
import { profile } from '../shared/data/profile'

type Props = { onNavigate?: Navigate }

export default function About({ onNavigate }: Props) {
  const nav: Navigate = onNavigate ?? (() => {})

  return (
    <SiteShell
      current="about"
      onNavigate={nav}
      title="About Abdulsalam Korede — Senior Software Engineer in Lagos, Nigeria (Remote)"
      description="Senior Software Engineer with five years building fintech, EdTech, logistics, real estate and media systems. Backend, full-stack, payments and application security."
    >
      <section className="mx-auto grid max-w-6xl gap-14 px-5 pt-16 pb-16 sm:px-8 sm:pt-20 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
        <div className="min-w-0">
          <h1 className="font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
            I build the parts of a product that have to be right.
          </h1>
          <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed text-fg-muted">
            {profile.aboutShort.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p>
              Over five years I’ve worked on systems supporting more than 20,000 learners, 25+ B2B logistics clients, 5,000+
              monthly financial transactions, 700+ students, and a video platform with 369,915+ active videos and 2.17
              billion+ page views. The work has included transaction systems and wallet infrastructure, payment services,
              secure authentication, REST APIs, mobile applications, a logistics management platform, a school management
              system and an automated news publishing pipeline.
            </p>
            <p>
              I care about understanding how a system’s pieces talk to each other — which component owns a rule, where a
              request is authorised, what happens to a payment that fails halfway — because that is where production
              software usually breaks, and where good architecture earns its keep.
            </p>
          </div>
        </div>

        <aside aria-label="Profile details" className="lg:pt-3">
          <dl className="divide-y divide-line border-y border-line text-sm">
            {[
              ['Role', profile.title],
              ['Focus', 'Backend systems, full-stack, fintech, application security'],
              ['Experience', `${profile.years} years`],
              ['Based in', profile.location],
              ['Works', profile.arrangement],
              ['Education', 'B.Sc. Cybersecurity, Elizade University'],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[96px_1fr] gap-4 py-3.5">
                <dt className="text-fg-subtle">{k}</dt>
                <dd className="text-fg">{v}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-6 space-y-3 text-sm">
            <li>
              <TextLink href={`mailto:${profile.email}`}>
                <Mail className="size-4" aria-hidden /> Email
              </TextLink>
            </li>
            <li>
              <TextLink href={profile.linkedin} external>
                <Linkedin className="size-4" aria-hidden /> LinkedIn
              </TextLink>
            </li>
            <li>
              <TextLink href={profile.github} external>
                <Github className="size-4" aria-hidden /> GitHub
              </TextLink>
            </li>
            <li>
              <TextLink href={profile.cvUrl} download>
                <Download className="size-4" aria-hidden /> Download CV
              </TextLink>
            </li>
          </ul>
        </aside>
      </section>

      <section aria-labelledby="principles" className="border-t border-line bg-ink-sunken">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <h2 id="principles" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            How I work
          </h2>
          <dl className="mt-10 grid gap-x-14 md:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-line py-7">
                <dt className="font-display text-lg font-semibold tracking-tight">{p.title}</dt>
                <dd className="mt-2 leading-relaxed text-fg-muted">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="industries" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <h2 id="industries" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Industries
          </h2>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {industries.map((i) => (
              <li key={i.name} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-8">
                <span className="font-medium">{i.name}</span>
                <span className="text-fg-muted">{i.where}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line bg-ink-raised">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-display text-2xl font-semibold tracking-tight text-balance">
            See the systems behind these numbers.
          </p>
          <div className="flex flex-wrap gap-3">
            <ActionButton href="/projects" onClick={() => nav('projects')}>
              Read the case studies <ArrowRight className="size-4" aria-hidden />
            </ActionButton>
            <ActionButton variant="secondary" href="/contact" onClick={() => nav('contact')}>
              Get in touch
            </ActionButton>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}

const principles = [
  {
    title: 'Put each rule in one place',
    body: 'At Brij.ng, a React admin and a React Native app share one ASP.NET Core backend, so a business rule is written once and enforced everywhere. Clients present; services decide.',
  },
  {
    title: 'Make money explainable',
    body: 'At Ajowise, Propitix and Xstream Videos, every movement of money is validated against a double-entry ledger and kept auditable, so a balance can always be explained by its history.',
  },
  {
    title: 'Treat security as architecture',
    body: 'My degree is in cybersecurity. Role-based access, time-bound sessions and OWASP-aligned code go into the design from the start — on the server, not just in the interface.',
  },
  {
    title: 'Optimise what people feel',
    body: 'Time-to-first-frame for viewers at Xstream Videos; dashboard and report speed for school administrators at Yetland, improved by more than 60%.',
  },
]

const industries = [
  { name: 'Fintech', where: 'Ajowise — wallets, transfers, ledgers and audit trails' },
  { name: 'Real estate banking', where: 'Propitix — wallet and payment services for property finance' },
  { name: 'Logistics', where: 'Brij.ng — a three-application platform for B2B clients' },
  { name: 'EdTech', where: 'Darey.io and Yetland Group of Schools' },
  { name: 'Media', where: 'Xstream Videos and AnchorNews' },
  { name: 'Personal safety', where: 'Checmate — meeting verification and emergency tracking' },
]
