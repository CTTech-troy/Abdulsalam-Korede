import React, { useMemo } from 'react'
import { ArrowLeft, ArrowRight, Info, Lock } from 'lucide-react'

import { SiteShell } from '../shared/site/SiteShell'
import { ActionButton, TextLink } from '../shared/site/Buttons'
import { ArchitectureDiagram } from '../shared/site/ArchitectureDiagram'
import { ProjectLinks } from '../shared/site/ProjectLinks'
import type { Navigate } from '../shared/site/types'
import { featuredSlugs, getProject, projects } from '../shared/data/projects'
import { profile } from '../shared/data/profile'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function CaseStudy(props: Props) {
  const { project: slug, onNavigate } = { ...args, ...props }
  const nav: Navigate = onNavigate ?? (() => {})
  const p = getProject(slug) ?? projects[0]

  const toc = useMemo(
    () =>
      [
        { id: 'context', label: 'Context' },
        { id: 'problem', label: 'Business problem' },
        p.objectives.length ? { id: 'objectives', label: 'Engineering objectives' } : null,
        { id: 'role', label: 'My role' },
        { id: 'architecture', label: 'Architecture' },
        ...p.sections.map((s) => ({ id: anchor(s.title), label: s.title })),
        { id: 'stack', label: 'Technologies' },
      ].filter(Boolean) as { id: string; label: string }[],
    [p],
  )

  const order = [...featuredSlugs, ...projects.filter((x) => !featuredSlugs.includes(x.slug)).map((x) => x.slug)]
  const idx = order.indexOf(p.slug)
  const next = getProject(order[(idx + 1) % order.length])!
  const related = p.related.map(getProject).filter(Boolean) as typeof projects

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${p.name} — engineering case study`,
    description: p.seoDescription,
    author: { '@type': 'Person', name: profile.name, url: profile.linkedin },
    about: { '@type': 'SoftwareApplication', name: p.name, applicationCategory: p.industry },
  }

  return (
    <SiteShell
      current="case-study"
      onNavigate={nav}
      path={`/projects/${p.slug}`}
      title={`${p.name} case study — ${p.industry} | Abdulsalam Korede`}
      description={p.seoDescription}
      structuredData={schema}
    >
      <article>
        <header className="border-b border-line">
          <div className="mx-auto max-w-6xl px-5 pt-10 pb-14 sm:px-8 sm:pt-12">
            <TextLink href="/projects" onClick={() => nav('projects')}>
              <ArrowLeft className="size-4" aria-hidden /> All projects
            </TextLink>
            <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-muted">
              <span>{p.industry}</span>
              <span aria-hidden className="text-fg-subtle">·</span>
              <span>{p.engagement}</span>
              <span aria-hidden className="text-fg-subtle">·</span>
              <span className="font-mono text-xs">{p.period}</span>
            </p>
            <h1 className="mt-3 max-w-4xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              {p.name}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-fg-muted text-pretty">{p.summary}</p>
            <ProjectLinks links={p.links} name={p.name} className="mt-6" />

            <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-[minmax(0,240px)_1fr]">
              <div>
                <p className="text-sm text-fg-subtle">My role</p>
                <p className="mt-1 font-medium">{p.role}</p>
              </div>
              {p.metrics.length > 0 ? (
                <dl className="flex flex-wrap gap-x-12 gap-y-5">
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <dt className="sr-only">{m.label}</dt>
                      <dd className="font-display text-3xl font-semibold tracking-tight tabular-nums sm:text-4xl">{m.value}</dd>
                      <dd className="mt-1 text-sm text-fg-muted">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <div>
                  <p className="text-sm text-fg-subtle">Stack</p>
                  <p className="mt-1 font-mono text-sm text-fg-muted">{p.stack.join(' · ')}</p>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
          <nav aria-label="On this page" className="hidden lg:block">
            <ol className="sticky top-24 space-y-2.5 border-l border-line pl-4 text-sm">
              {toc.map((t) => (
                <li key={t.id}>
                  <a href={`#${t.id}`} className="text-fg-muted transition-colors duration-150 hover:text-fg">
                    {t.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 max-w-3xl">
            {p.teamNote && (
              <p className="mb-12 flex gap-3 rounded-lg border border-line bg-ink-raised p-4 text-sm leading-relaxed text-fg-muted">
                <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                {p.teamNote}
              </p>
            )}

            <Block id="context" title="Context">
              <p>{p.context}</p>
            </Block>
            <Block id="problem" title="Business problem">
              <p>{p.problem}</p>
            </Block>
            {p.objectives.length > 0 && (
              <Block id="objectives" title="Engineering objectives">
                <ul className="space-y-2.5">
                  {p.objectives.map((o) => (
                    <li key={o} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-fg-subtle" />
                      {o}
                    </li>
                  ))}
                </ul>
              </Block>
            )}
            <Block id="role" title="My role and responsibilities">
              <p className="text-fg">{p.role}</p>
              <ul className="mt-4 space-y-2.5">
                {p.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                    {r}
                  </li>
                ))}
              </ul>
            </Block>
          </div>
        </div>

        {/* Architecture runs full width so the diagram has room */}
        <section id="architecture" aria-labelledby="architecture-title" className="scroll-mt-24 border-y border-line bg-ink-sunken">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <p className="text-sm text-fg-subtle">Architecture overview</p>
            <h2 id="architecture-title" className="mt-1 font-display text-2xl font-semibold tracking-tight">
              {p.architecture.title}
            </h2>
            <div className="mt-8">
              <ArchitectureDiagram layers={p.architecture.layers} />
            </div>
            <p className="mt-8 max-w-3xl leading-relaxed text-fg-muted">{p.architecture.note}</p>
            <p className="mt-4 text-xs text-fg-subtle">
              Illustration of responsibilities between components. Not a product screenshot or an infrastructure map.
            </p>
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
          <div className="hidden lg:block" />
          <div className="min-w-0 max-w-3xl">
            {p.sections.map((s) => (
              <Block key={s.title} id={anchor(s.title)} title={s.title}>
                {s.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </Block>
            ))}

            <Block id="stack" title="Technologies">
              <ul className="flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <li key={t} className="rounded-md border border-line-strong px-2.5 py-1 font-mono text-xs text-fg">
                    {t}
                  </li>
                ))}
              </ul>
            </Block>

            {(p.confidentiality || p.links.length > 0) && (
              <div className="mt-4 space-y-5 border-t border-line pt-8">
                {p.confidentiality && (
                  <p className="flex gap-3 text-sm leading-relaxed text-fg-subtle">
                    <Lock className="mt-0.5 size-4 shrink-0" aria-hidden />
                    {p.confidentiality}
                  </p>
                )}
                <ProjectLinks links={p.links} name={p.name} />
              </div>
            )}
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related" className="border-t border-line">
          <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
            <h2 id="related" className="font-display text-xl font-semibold tracking-tight">
              Related projects
            </h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug} className="border-t border-line">
                  <a
                    href={`/projects/${r.slug}`}
                    onClick={(e) => {
                      e.preventDefault()
                      nav('case-study', r.slug)
                    }}
                    className="group block py-5"
                  >
                    <span className="block font-medium transition-colors duration-150 group-hover:text-accent">{r.name}</span>
                    <span className="mt-1 block text-sm text-fg-muted">{r.industry}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-t border-line bg-ink-raised">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between">
          <a
            href={`/projects/${next.slug}`}
            onClick={(e) => {
              e.preventDefault()
              nav('case-study', next.slug)
            }}
            className="group"
          >
            <span className="text-sm text-fg-subtle">Next case study</span>
            <span className="mt-1 flex items-center gap-2 font-display text-2xl font-semibold tracking-tight transition-colors duration-150 group-hover:text-accent">
              {next.name} <ArrowRight className="size-5" aria-hidden />
            </span>
          </a>
          <ActionButton variant="secondary" href="/contact" onClick={() => nav('contact')}>
            Discuss a similar system
          </ActionButton>
        </div>
      </section>
    </SiteShell>
  )
}

export const args = {
  project: 'xstream-videos',
}

export const argTypes = {
  project: {
    control: 'select',
    options: [
      'xstream-videos',
      'brij-logistics',
      'propitix',
      'ajowise',
      'darey-io',
      'checmate',
      'yetland-school-management',
      'anchornews',
      'tixevent',
      'acad-lens',
      'asap-logistics',
      'yetland-montessori-website',
    ],
  },
}

function Block({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mb-12 scroll-mt-24">
      <h2 id={`${id}-title`} className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 leading-relaxed text-fg-muted">{children}</div>
    </section>
  )
}

function anchor(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
