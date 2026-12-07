import { Github, Linkedin } from '../shared/site/SocialIcons'
import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'

import { SiteShell } from '../shared/site/SiteShell'
import { ActionButton, TextLink } from '../shared/site/Buttons'
import { SectionHeading } from '../shared/site/SectionHeading'
import { ArchitectureDiagram } from '../shared/site/ArchitectureDiagram'
import { ProjectLinks } from '../shared/site/ProjectLinks'
import type { Navigate } from '../shared/site/types'
import { profile } from '../shared/data/profile'
import { impactLedger } from '../shared/data/impact'
import { projects, featuredSlugs } from '../shared/data/projects'
import { experience } from '../shared/data/experience'
import { expertise } from '../shared/data/expertise'
import { skillGroups } from '../shared/data/skills'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Home(props: Props) {
  const { showAvailability, onNavigate } = { ...args, ...props }
  const nav: Navigate = onNavigate ?? (() => {})
  const featured = featuredSlugs.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean)
  const [lead, second, ...rest] = featured

  return (
    <SiteShell
      current="home"
      onNavigate={nav}
      title="Abdulsalam Korede — Senior Software Engineer (Backend, Fintech, Application Security)"
      description="Senior Software Engineer in Lagos, Nigeria, working remotely. Backend systems, full-stack applications, payment and wallet infrastructure, and application security."
    >
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 sm:pt-24 lg:pt-28">
        {showAvailability && (
          <p className="mb-8 inline-flex items-center gap-2.5 text-sm text-fg-muted">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full rounded-full bg-ok opacity-60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            {profile.availability}
          </p>
        )}
        <h1 className="max-w-4xl font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-[4.25rem]">
          I Engineer Secure, Scalable Software for Real-World Problems.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-fg-muted text-pretty">
          I’m Abdulsalam Korede, a Senior Software Engineer specialising in backend systems, full-stack applications,
          financial infrastructure and application security. I build production software across fintech, logistics,
          education, media and enterprise technology.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <ActionButton href="/projects" onClick={() => nav('projects')}>
            Explore My Work <ArrowRight className="size-4" aria-hidden />
          </ActionButton>
          <ActionButton variant="secondary" href="/contact" onClick={() => nav('contact')}>
            Let’s Discuss a Project
          </ActionButton>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <li>
            <TextLink href={profile.github} external>
              <Github className="size-4" aria-hidden /> GitHub
            </TextLink>
          </li>
          <li>
            <TextLink href={profile.linkedin} external>
              <Linkedin className="size-4" aria-hidden /> LinkedIn
            </TextLink>
          </li>
          <li>
            <TextLink href={profile.cvUrl} download>
              <Download className="size-4" aria-hidden /> Download CV
            </TextLink>
          </li>
        </ul>
      </section>

      {/* Impact ledger */}
      <section aria-labelledby="impact" className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[280px_1fr] lg:gap-16">
          <SectionHeading
            id="impact"
            title="Scale I’ve worked at"
            lede="Every figure belongs to one product and comes from my CV. None are combined across systems."
          />
          <ol className="divide-y divide-line border-y border-line">
            {impactLedger.map((row) => (
              <li key={row.slug}>
                <a
                  href={`/projects/${row.slug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    nav('case-study', row.slug)
                  }}
                  className="group grid gap-3 py-6 sm:grid-cols-[200px_1fr_auto] sm:items-baseline sm:gap-8"
                >
                  <span className="text-sm text-fg-muted">
                    <span className="block font-medium text-fg">{row.project}</span>
                    {row.industry}
                  </span>
                  <span className="flex flex-wrap gap-x-10 gap-y-4">
                    {row.metrics.map((m) => (
                      <span key={m.label} className="min-w-0">
                        <span className="block font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">
                          {m.value}
                        </span>
                        <span className="mt-1 block text-sm text-fg-muted">{m.label}</span>
                      </span>
                    ))}
                  </span>
                  <ArrowUpRight
                    className="hidden size-5 text-fg-subtle transition-[color,transform] duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent sm:block"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Featured work */}
      <section aria-labelledby="work" className="border-t border-line bg-ink-sunken">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="work"
              title="Selected engineering work"
              lede="Production systems where I owned meaningful parts of the architecture, from payment ledgers to three-app logistics platforms."
            />
            <TextLink href="/projects" onClick={() => nav('projects')}>
              Full project archive <ArrowRight className="size-4" aria-hidden />
            </TextLink>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {[lead, second].filter(Boolean).map((p) => (
              <article key={p.slug} className="flex min-w-0 flex-col rounded-xl border border-line bg-ink-raised">
                <div className="border-b border-line p-5">
                  <ArchitectureDiagram layers={p.architecture.layers} compact />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-sm text-fg-muted">
                    {p.industry} · {p.role}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-3 leading-relaxed text-fg-muted">{p.contribution}</p>
                  {p.metrics.length > 0 && <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                    {p.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <dt className="sr-only">{m.label}</dt>
                        <dd className="font-display text-xl font-semibold tabular-nums">{m.value}</dd>
                        <dd className="text-xs text-fg-subtle">{m.label}</dd>
                      </div>
                    ))}
                  </dl>}
                  <p className="mt-6 font-mono text-xs leading-relaxed text-fg-subtle">{p.stack.slice(0, 6).join(' · ')}</p>
                  <div className="mt-auto pt-7">
                    <TextLink href={`/projects/${p.slug}`} onClick={() => nav('case-study', p.slug)}>
                      Read the case study <ArrowRight className="size-4" aria-hidden />
                    </TextLink>
                    <ProjectLinks links={p.links} name={p.name} className="mt-5" />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <ol className="mt-10 divide-y divide-line border-y border-line">
            {rest.map((p) => (
              <li key={p.slug}>
                <a
                  href={`/projects/${p.slug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    nav('case-study', p.slug)
                  }}
                  className="group grid gap-2 py-6 md:grid-cols-[220px_1fr_200px] md:gap-8"
                >
                  <span>
                    <span className="block font-display text-lg font-semibold tracking-tight transition-colors duration-150 group-hover:text-accent">
                      {p.name}
                    </span>
                    <span className="text-sm text-fg-muted">{p.industry}</span>
                  </span>
                  <span className="text-sm leading-relaxed text-fg-muted">
                    <span className="text-fg">{p.role}.</span> {p.contribution}
                  </span>
                  <span className="text-sm md:text-right">
                    {p.metrics[0] ? (
                      <>
                        <span className="font-display text-lg font-semibold tabular-nums">{p.metrics[0].value}</span>{' '}
                        <span className="text-fg-subtle">{p.metrics[0].label}</span>
                      </>
                    ) : (
                      <span className="font-mono text-xs text-fg-subtle">{p.stack.slice(0, 3).join(' · ')}</span>
                    )}
                  </span>
                </a>
                <ProjectLinks links={p.links} name={p.name} className="pb-6" />
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Expertise */}
      <section aria-labelledby="expertise" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
          <SectionHeading
            id="expertise"
            title="What I’m hired to do"
            lede="Eight areas of engineering work, each tied to the projects where I did it."
          />
          <dl className="mt-12 grid gap-x-12 sm:grid-cols-2">
            {expertise.map((e) => (
              <div key={e.title} className="border-t border-line py-7">
                <dt className="font-display text-lg font-semibold tracking-tight">{e.title}</dt>
                <dd className="mt-2 leading-relaxed text-fg-muted">{e.summary}</dd>
                <dd className="mt-3 text-sm text-fg-subtle">
                  Shown in <span className="text-fg-muted">{e.evidence.join(', ')}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Experience preview */}
      <section aria-labelledby="experience" className="border-t border-line bg-ink-sunken">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[280px_1fr] lg:gap-16">
          <div>
            <SectionHeading id="experience" title="Experience" lede="Five years across fintech, EdTech, logistics, real estate and media." />
            <div className="mt-6">
              <TextLink href="/experience" onClick={() => nav('experience')}>
                Full career timeline <ArrowRight className="size-4" aria-hidden />
              </TextLink>
            </div>
          </div>
          <ol className="border-l border-line">
            {experience.map((role) => (
              <li key={role.company + role.period} className="relative pb-9 pl-7 last:pb-0">
                <span className="absolute top-2 -left-[5px] size-2.5 rounded-full border-2 border-ink-sunken bg-line-strong" aria-hidden />
                <p className="font-mono text-xs text-fg-subtle">{role.period}</p>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-tight">
                  {role.title} <span className="text-fg-muted">· {role.company}</span>
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted">{role.short}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Skills + About */}
      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div aria-labelledby="skills">
            <SectionHeading id="skills" title="Technical stack" lede="Grouped by the kind of engineering it supports." />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {skillGroups.slice(0, 6).map((g) => (
                <li key={g.title} className="grid gap-1 py-4 sm:grid-cols-[170px_1fr] sm:gap-6">
                  <span className="text-sm font-medium">{g.title}</span>
                  <span className="text-sm text-fg-muted">{g.core.join(', ')}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <TextLink href="/skills" onClick={() => nav('skills')}>
                Skills in detail <ArrowRight className="size-4" aria-hidden />
              </TextLink>
            </div>
          </div>
          <div aria-labelledby="about">
            <SectionHeading id="about" title="About" />
            <div className="mt-8 space-y-4 leading-relaxed text-fg-muted">
              <p>{profile.aboutShort[0]}</p>
              <p>{profile.aboutShort[1]}</p>
            </div>
            <div className="mt-6">
              <TextLink href="/about" onClick={() => nav('about')}>
                Full profile <ArrowRight className="size-4" aria-hidden />
              </TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section aria-labelledby="contact-cta" className="border-t border-line bg-ink-raised">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="contact-cta" className="font-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Hiring for a backend, full-stack or fintech role? Building a product that has to be right?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-fg-muted">
              I work remotely across time zones from Lagos. Tell me about the role, or the system you need built, and what
              success looks like.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ActionButton href="/contact" onClick={() => nav('contact')}>
              Start a conversation <ArrowRight className="size-4" aria-hidden />
            </ActionButton>
            <ActionButton variant="secondary" href={`mailto:${profile.email}`}>
              Email me directly
            </ActionButton>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}

export const args = {
  showAvailability: true,
}

export const argTypes = {
  showAvailability: { control: 'boolean' },
}
