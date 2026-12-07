import { ArrowRight } from 'lucide-react'

import { SiteShell } from '../shared/site/SiteShell'
import { SectionHeading } from '../shared/site/SectionHeading'
import { TextLink } from '../shared/site/Buttons'
import type { Navigate } from '../shared/site/types'

type Props = { onNavigate?: Navigate }

export default function Credentials({ onNavigate }: Props) {
  const nav: Navigate = onNavigate ?? (() => {})

  return (
    <SiteShell
      current="credentials"
      onNavigate={nav}
      title="Education & Certifications — Abdulsalam Korede"
      description="B.Sc. Cybersecurity from Elizade University, plus certifications in full-stack web development, Node.js and CompTIA A+ hardware."
    >
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-20">
        <SectionHeading as="h1" title="Education & certifications" />
      </section>

      <section aria-labelledby="education" className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[240px_1fr] md:gap-16">
          <h2 id="education" className="font-display text-xl font-semibold tracking-tight">
            Education
          </h2>
          <div>
            <p className="font-display text-2xl font-semibold tracking-tight">Bachelor of Science, Cybersecurity</p>
            <p className="mt-2 text-fg-muted">Elizade University, Ilara-Mokin, Ondo State, Nigeria</p>
            <p className="mt-6 max-w-2xl leading-relaxed text-fg-muted">
              A security degree is why access control, session design and secure coding show up as architecture in my work —
              in the RBAC at Darey.io and Yetland, the time-bound sessions in Checmate and the OWASP-aligned financial
              endpoints at Xstream Videos.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="certs" className="border-t border-line bg-ink-sunken">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[240px_1fr] md:gap-16">
          <h2 id="certs" className="font-display text-xl font-semibold tracking-tight">
            Certifications
          </h2>
          <ul className="divide-y divide-line border-y border-line">
            {certifications.map((c) => (
              <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
                <span className="font-medium">{c.name}</span>
                {c.issuer && <span className="text-sm text-fg-muted">{c.issuer}</span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-4 px-5 py-12 sm:px-8">
          <TextLink href="/experience" onClick={() => nav('experience')}>
            Experience <ArrowRight className="size-4" aria-hidden />
          </TextLink>
          <TextLink href="/skills" onClick={() => nav('skills')}>
            Skills & expertise <ArrowRight className="size-4" aria-hidden />
          </TextLink>
        </div>
      </section>
    </SiteShell>
  )
}

const certifications = [
  { name: 'CompTIA A+ (Hardware)', issuer: 'CompTIA' },
  { name: 'Full Stack Web Development', issuer: 'Udemy' },
  { name: 'Complete Full-Stack Development', issuer: 'Udemy' },
  { name: 'Node.js Developer', issuer: 'Udemy' },
  { name: 'Software Development Certification', issuer: '' },
]
