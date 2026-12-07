
import { SiteShell } from '../shared/site/SiteShell'
import { SectionHeading } from '../shared/site/SectionHeading'
import type { Navigate } from '../shared/site/types'
import { expertise } from '../shared/data/expertise'
import { practices, skillGroups, tools } from '../shared/data/skills'
import { projects } from '../shared/data/projects'

type Props = { onNavigate?: Navigate }

export default function Skills({ onNavigate }: Props) {
  const nav: Navigate = onNavigate ?? (() => {})
  const slugFor = (name: string) =>
    projects.find((p) => p.name.toLowerCase().startsWith(name.toLowerCase().split(' ')[0].replace('.ng', '')))?.slug

  return (
    <SiteShell
      current="skills"
      onNavigate={nav}
      title="Skills & Expertise — Backend, Fintech & Application Security | Abdulsalam Korede"
      description="Technical skills from my CV: AI engineering, RAG, agents, React, Next.js, Vue, .NET, Node.js, PostgreSQL, AWS, GCP, Kubernetes, cybersecurity and observability."
    >
      <section className="mx-auto max-w-6xl px-5 pt-16 pb-14 sm:px-8 sm:pt-20">
        <SectionHeading
          as="h1"
          title="Skills & expertise"
          lede="My engineering experience and the technical skills listed in my CV, from full-stack systems to AI engineering."
        />
      </section>

      <section aria-labelledby="areas" className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <h2 id="areas" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Engineering expertise
          </h2>
          <div className="mt-10 grid gap-x-14 md:grid-cols-2">
            {expertise.map((e) => (
              <article key={e.title} className="border-t border-line py-8">
                <h3 className="font-display text-lg font-semibold tracking-tight">{e.title}</h3>
                <p className="mt-3 leading-relaxed text-fg">{e.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">{e.detail}</p>
                <p className="mt-4 flex flex-wrap gap-x-1.5 gap-y-1 text-sm text-fg-subtle">
                  <span>Evidence:</span>
                  {e.evidence.map((name, i) => {
                    const slug = slugFor(name)
                    return (
                      <span key={name}>
                        {slug ? (
                          <a
                            href={`/projects/${slug}`}
                            onClick={(ev) => {
                              ev.preventDefault()
                              nav('case-study', slug)
                            }}
                            className="text-fg-muted underline decoration-line-strong underline-offset-4 hover:text-accent hover:decoration-accent"
                          >
                            {name}
                          </a>
                        ) : (
                          <span className="text-fg-muted">{name}</span>
                        )}
                        {i < e.evidence.length - 1 ? ',' : ''}
                      </span>
                    )
                  })}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="stack" className="border-t border-line bg-ink-sunken">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <SectionHeading
            id="stack"
            title="Technical stack"
            lede="Skills from my CV, grouped by engineering area. Related experience provides context."
          />
          <dl className="mt-10 divide-y divide-line border-y border-line md:hidden">
            {skillGroups.map((g) => (
              <div key={g.title} className="py-6">
                <dt className="font-display text-lg font-semibold">{g.title}</dt>
                <dd className="mt-4 text-sm leading-relaxed text-fg">{g.core.join(', ')}</dd>
                {g.usedIn.length > 0 && (
                  <dd className="mt-3 text-sm leading-relaxed text-fg-muted">
                    <span className="text-fg-subtle">Related experience: </span>{g.usedIn.join(', ')}
                  </dd>
                )}
              </div>
            ))}
          </dl>
          <div className="mt-10 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line-strong text-fg-subtle">
                  <th scope="col" className="w-36 py-3 pr-6 font-medium">Area</th>
                  <th scope="col" className="py-3 pr-6 font-medium">Technical skills</th>
                  <th scope="col" className="w-52 py-3 font-medium">Related experience</th>
                </tr>
              </thead>
              <tbody>
                {skillGroups.map((g) => (
                  <tr key={g.title} className="border-b border-line align-top">
                    <th scope="row" className="py-5 pr-6 font-medium text-fg">
                      {g.title}
                    </th>
                    <td className="py-5 pr-6 leading-relaxed text-fg">{g.core.length ? g.core.join(', ') : <span className="text-fg-subtle">—</span>}</td>
                    <td className="py-5 leading-relaxed text-fg-muted">{g.usedIn.length ? g.usedIn.join(', ') : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight">Engineering practices</h2>
            <p className="mt-4 leading-relaxed text-fg-muted">{practices.join(' · ')}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight">Day-to-day tools</h2>
            <p className="mt-4 leading-relaxed text-fg-muted">{tools.join(' · ')}</p>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}

