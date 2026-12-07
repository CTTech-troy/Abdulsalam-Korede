import { useMemo, useState } from 'react'
import { ArrowUpRight, Lock } from 'lucide-react'

import { SiteShell } from '../shared/site/SiteShell'
import { SectionHeading } from '../shared/site/SectionHeading'
import { ArchitectureDiagram } from '../shared/site/ArchitectureDiagram'
import { ProjectLinks } from '../shared/site/ProjectLinks'
import type { Navigate } from '../shared/site/types'
import { categories, projects, type Category, type Project } from '../shared/data/projects'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Projects(props: Props) {
  const { category: initial, onNavigate } = { ...args, ...props }
  const nav: Navigate = onNavigate ?? (() => {})
  const [category, setCategory] = useState<string>(initial)

  const visible = useMemo(
    () => projects.filter((p) => category === 'All' || p.categories.includes(category as Category)),
    [category],
  )
  const caseStudies = visible.filter((p) => p.depth === 'case-study')
  const archive = visible.filter((p) => p.depth === 'archive')

  return (
    <SiteShell
      current="projects"
      onNavigate={nav}
      title="Projects — Abdulsalam Korede, Backend & Full-Stack Software Engineer"
      description="Case studies in event ticketing, e-commerce, fintech, logistics, EdTech and media: web and mobile apps, payment systems, ASP.NET Core platforms and automated content pipelines."
    >
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-10 sm:px-8 sm:pt-20">
        <SectionHeading
          as="h1"
          title="Projects"
          lede="Production systems from my employment and contract work, written up as case studies, followed by smaller projects from my public repositories."
        />
        <div
          role="group"
          aria-label="Filter by category"
          className="-mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
        >
          {['All', ...categories].map((c) => {
            const active = c === category
            const count = c === 'All' ? projects.length : projects.filter((p) => p.categories.includes(c as Category)).length
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(c)}
                className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm whitespace-nowrap transition-colors duration-150 ${
                  active ? 'border-fg bg-fg text-ink' : 'border-line-strong text-fg-muted hover:border-fg-subtle hover:text-fg'
                }`}
              >
                {c}
                <span className={`font-mono text-xs ${active ? 'text-ink/60' : 'text-fg-subtle'}`}>{count}</span>
              </button>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="case-studies" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <h2 id="case-studies" className="sr-only">
          Case studies
        </h2>
        {caseStudies.length === 0 && archive.length === 0 && (
          <p className="border-t border-line py-10 text-fg-muted">No projects in this category yet.</p>
        )}
        <ol className="divide-y divide-line border-y border-line">
          {caseStudies.map((p) => (
            <li key={p.slug}>
              <ProjectRow project={p} onOpen={() => nav('case-study', p.slug)} />
            </li>
          ))}
        </ol>
      </section>

      {archive.length > 0 && (
        <section aria-labelledby="archive" className="border-t border-line bg-ink-sunken">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
            <SectionHeading
              id="archive"
              title="From the archive"
              lede="Smaller and independent projects, described only from what their public repositories show."
            />
            <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {archive.map((p) => (
                <li key={p.slug} className="flex flex-col border-t border-line py-6">
                  <a
                    href={`/projects/${p.slug}`}
                    onClick={(e) => {
                      e.preventDefault()
                      nav('case-study', p.slug)
                    }}
                    className="group flex flex-1 flex-col"
                  >
                    <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="font-display text-lg font-semibold tracking-tight transition-colors duration-150 group-hover:text-accent">
                        {p.name}
                      </span>
                      <span className="text-sm whitespace-nowrap text-fg-subtle">{p.industry}</span>
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-fg-muted">{p.contribution}</span>
                    <span className="mt-auto pt-4 font-mono text-xs text-fg-subtle">{p.stack.join(' · ')}</span>
                  </a>
                  <ProjectLinks links={p.links} name={p.name} className="mt-5" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </SiteShell>
  )
}

export const args = {
  category: 'All',
}

export const argTypes = {
  category: {
    control: 'select',
    options: [
      'All',
      'Fintech & Financial Systems',
      'Logistics',
      'Education Technology',
      'Media & Content',
      'Mobile Applications',
      'Business & Enterprise',
      'Web Applications',
      'Application Security',
    ],
  },
}

function ProjectRow({ project: p, onOpen }: { project: Project; onOpen: () => void }) {
  const hasCodeLink = p.links.some((link) => link.href.startsWith('https://github.com/') && !link.label.toLowerCase().includes('marketing'))
  return (
    <div className="py-9">
    <a
      href={`/projects/${p.slug}`}
      onClick={(e) => {
        e.preventDefault()
        onOpen()
      }}
      className="group grid gap-6 lg:grid-cols-[1fr_380px] lg:gap-12"
    >
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-fg-muted">
          <span>{p.industry}</span>
          <span aria-hidden className="text-fg-subtle">·</span>
          <span>{p.engagement}</span>
          <span aria-hidden className="text-fg-subtle">·</span>
          <span className="font-mono text-xs">{p.period}</span>
        </p>
        <h3 className="mt-2 flex items-center gap-2 font-display text-2xl font-semibold tracking-tight">
          <span className="transition-colors duration-150 group-hover:text-accent">{p.name}</span>
          <ArrowUpRight
            aria-hidden
            className="size-5 text-fg-subtle transition-[color,transform] duration-150 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          />
        </h3>
        <p className="mt-1 text-sm text-fg">{p.role}</p>
        <p className="mt-4 max-w-2xl leading-relaxed text-fg-muted">{p.contribution}</p>
        <p className="mt-5 font-mono text-xs leading-relaxed text-fg-subtle">{p.stack.join(' · ')}</p>
        {p.engagement !== 'Independent' && !hasCodeLink && (
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-fg-subtle">
            <Lock className="size-3.5" aria-hidden /> Private client codebase · described at architecture level
          </p>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-6">
        {p.metrics.length > 0 && (
          <dl className="flex flex-wrap gap-x-8 gap-y-3">
            {p.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="font-display text-2xl font-semibold tabular-nums">{m.value}</dd>
                <dd className="text-xs text-fg-subtle">{m.label}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="rounded-lg border border-line bg-ink-raised p-3">
          <ArchitectureDiagram layers={p.architecture.layers.slice(0, 4)} compact />
        </div>
      </div>
    </a>
    <ProjectLinks links={p.links} name={p.name} className="mt-5" />
    </div>
  )
}
