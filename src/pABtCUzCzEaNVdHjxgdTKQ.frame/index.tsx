import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronDown, Download } from 'lucide-react'

import { SiteShell } from '../shared/site/SiteShell'
import { SectionHeading } from '../shared/site/SectionHeading'
import { TextLink } from '../shared/site/Buttons'
import { ProjectLinks } from '../shared/site/ProjectLinks'
import { getProject } from '../shared/data/projects'
import type { Navigate } from '../shared/site/types'
import { contracts, experience, type Role } from '../shared/data/experience'
import { profile } from '../shared/data/profile'

type Props = Partial<typeof args> & { onNavigate?: Navigate }

export default function Experience(props: Props) {
  const { expanded, onNavigate } = { ...args, ...props }
  const nav: Navigate = onNavigate ?? (() => {})
  const all = [...experience, ...contracts]
  const [open, setOpen] = useState<Set<string>>(() =>
    expanded === 'all' ? new Set(all.map(key)) : expanded === 'first' ? new Set([key(experience[0])]) : new Set(),
  )
  const toggle = (k: string) =>
    setOpen((s) => {
      const n = new Set(s)
      if (n.has(k)) n.delete(k)
      else n.add(k)
      return n
    })

  return (
    <SiteShell
      current="experience"
      onNavigate={nav}
      title="Experience — Abdulsalam Korede, Senior Software Engineer"
      description="Software engineering across Tixevent.App, Propitix, Darey.io, Ajowise and Brij.ng, plus contract work for Xstream Videos, AnchorNews and Yetland Group of Schools."
    >
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-12 sm:px-8 sm:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            as="h1"
            title="Experience"
            lede="Building production systems for event ticketing, e-commerce, real estate banking, EdTech, fintech, logistics and media. Open any role for the full detail."
          />
          <TextLink href={profile.cvUrl} download>
            <Download className="size-4" aria-hidden /> Download CV
          </TextLink>
        </div>
      </section>

      <section aria-labelledby="employment" className="mx-auto max-w-6xl px-5 pb-16 sm:px-8">
        <h2 id="employment" className="mb-6 font-display text-xl font-semibold tracking-tight">
          Employment
        </h2>
        <ol className="border-t border-line">
          {experience.map((r) => (
            <RoleItem key={key(r)} role={r} open={open.has(key(r))} onToggle={() => toggle(key(r))} onCaseStudy={() => nav('case-study', r.caseStudy)} />
          ))}
        </ol>
      </section>

      <section aria-labelledby="contract" className="border-t border-line bg-ink-sunken">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <SectionHeading
            id="contract"
            title="Contract engineering"
            lede="Engagements delivered as a contractor, each scoped to a specific system."
          />
          <ol className="mt-8 border-t border-line">
            {contracts.map((r) => (
              <RoleItem key={key(r)} role={r} open={open.has(key(r))} onToggle={() => toggle(key(r))} onCaseStudy={() => nav('case-study', r.caseStudy)} />
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight">Education</h2>
            <p className="mt-3 text-fg-muted">
              B.Sc. Cybersecurity, Elizade University, Ilara-Mokin, Ondo State.
            </p>
          </div>
          <div className="flex items-end md:justify-end">
            <TextLink href="/credentials" onClick={() => nav('credentials')}>
              Education and certifications <ArrowRight className="size-4" aria-hidden />
            </TextLink>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}

export const args = {
  expanded: 'first',
}

export const argTypes = {
  expanded: { control: 'radio', options: ['first', 'all', 'none'] },
}

function key(r: Role) {
  return `${r.company}-${r.period}`
}

function RoleItem({
  role: r,
  open,
  onToggle,
  onCaseStudy,
}: {
  role: Role
  open: boolean
  onToggle: () => void
  onCaseStudy: () => void
}) {
  const reduce = useReducedMotion()
  const panelId = `panel-${key(r).replace(/[^a-z0-9]/gi, '')}`
  const githubUrl = r.githubUrl?.trim()
  const websiteUrl = r.websiteUrl?.trim()
  const projectLinks = r.caseStudy ? getProject(r.caseStudy)?.links ?? [] : []
  const links = projectLinks.filter((link) => {
    const github = link.href.startsWith('https://github.com/')
    return github ? r.githubUrl === undefined : r.websiteUrl === undefined
  })
  if (githubUrl) links.push({ label: 'GitHub repository', href: githubUrl })
  if (websiteUrl) links.push({ label: 'Live website', href: websiteUrl })
  return (
    <li className="border-b border-line">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={onToggle}
        className="group grid w-full gap-2 py-7 text-left md:grid-cols-[200px_1fr_auto] md:gap-8"
      >
        <span className="text-sm text-fg-muted">
          <span className="block font-mono text-xs text-fg-subtle">{r.period}</span>
          <span className="mt-1 block">
            {r.domain} · {r.arrangement}
          </span>
        </span>
        <span className="min-w-0">
          <span className="block font-display text-xl font-semibold tracking-tight">
            {r.title} <span className="text-fg-muted">· {r.company}</span>
          </span>
          <span className="mt-2 block max-w-3xl text-sm leading-relaxed text-fg-muted">{r.short}</span>
        </span>
        <ChevronDown
          aria-hidden
          className={`hidden size-5 text-fg-subtle transition-transform duration-200 ease-out group-hover:text-fg md:block ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <ProjectLinks links={links} name={r.company} className="pb-6 md:ml-[232px]" />
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-8 pb-10 md:grid-cols-[200px_1fr] md:gap-8">
              <div className="hidden md:block" />
              <div className="grid gap-10 lg:grid-cols-[1fr_240px]">
                <div className="min-w-0">
                  <p className="leading-relaxed text-fg">{r.overview}</p>
                  <h4 className="mt-7 text-sm font-medium text-fg">What I did</h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-fg-muted">
                    {r.contributions.map((c) => (
                      <li key={c} className="flex gap-3">
                        <span aria-hidden className="mt-[0.65em] h-px w-3 shrink-0 bg-accent" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-6 text-sm">
                  {r.outcome && (
                    <div>
                      <p className="text-fg-subtle">Outcome</p>
                      <p className="mt-1 text-fg">{r.outcome}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-fg-subtle">Technical focus</p>
                    <p className="mt-1 font-mono text-xs leading-relaxed text-fg-muted">{r.focus.join(' · ')}</p>
                  </div>
                  {r.caseStudy && (
                    <TextLink href={`/projects/${r.caseStudy}`} onClick={onCaseStudy}>
                      Read the case study <ArrowRight className="size-4" aria-hidden />
                    </TextLink>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}
