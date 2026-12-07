import { lazy, Suspense, useEffect, useRef, useState } from 'react'

import Home from '../om97Vo8eg5n5XDgpFphfec.frame'
const Projects = lazy(() => import('../bnANts9EDMtJuF2CvPEJnr.frame'))
const CaseStudy = lazy(() => import('../v61AwCoxGqBsgADMZqPHr2.frame'))
const Experience = lazy(() => import('../pABtCUzCzEaNVdHjxgdTKQ.frame'))
const Skills = lazy(() => import('../jejvuc7GbuyGpAQXfn37RP.frame'))
const About = lazy(() => import('../gZna8Fnms5JkDk7RSx5JBH.frame'))
const Credentials = lazy(() => import('../fuigDri8iqXRFyYNYn1XGF.frame'))
const Contact = lazy(() => import('../mzrMGgNgAmXxfrciUFK6PY.frame'))

import type { Page } from '../shared/site/types'
import { pagePaths } from '../shared/site/types'
import { getProject } from '../shared/data/projects'

function readRoute(): { page: Page; slug: string; missing: boolean } {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const legacy = path.replace(/^\/pages\//, '/').replace(/\/index\.html$/, '') || '/'
  const aliases: Record<string, Page> = {
    '/home': 'home', '/engineering-portfolio': 'home',
    '/skills-expertise': 'skills', '/case-study': 'case-study',
  }
  const slug = path.startsWith('/projects/') ? path.slice('/projects/'.length) : 'xstream-videos'
  if (path.startsWith('/projects/')) return { page: 'case-study', slug, missing: !getProject(slug) }
  const page = aliases[legacy] ?? (Object.keys(pagePaths) as Page[]).find((p) => pagePaths[p] === legacy)
  return { page: page ?? 'home', slug, missing: !page }
}

const FRAME_TO_PAGE: Record<string, Page> = {
  om97Vo8eg5n5XDgpFphfec: 'home',
  bnANts9EDMtJuF2CvPEJnr: 'projects',
  v61AwCoxGqBsgADMZqPHr2: 'case-study',
  pABtCUzCzEaNVdHjxgdTKQ: 'experience',
  jejvuc7GbuyGpAQXfn37RP: 'skills',
  gZna8Fnms5JkDk7RSx5JBH: 'about',
  fuigDri8iqXRFyYNYn1XGF: 'credentials',
  mzrMGgNgAmXxfrciUFK6PY: 'contact',
}

/** The size every frame draws at, unless one exports its own. */
export const viewport = 'web'

export const folders = [
  { id: 'work', name: 'Work', frames: ['om97Vo8eg5n5XDgpFphfec', 'bnANts9EDMtJuF2CvPEJnr', 'v61AwCoxGqBsgADMZqPHr2'] },
  {
    id: 'profile',
    name: 'Profile',
    frames: ['pABtCUzCzEaNVdHjxgdTKQ', 'jejvuc7GbuyGpAQXfn37RP', 'gZna8Fnms5JkDk7RSx5JBH', 'fuigDri8iqXRFyYNYn1XGF', 'mzrMGgNgAmXxfrciUFK6PY'],
  },
]

type Props = { start?: string }

export default function Portfolio({ start }: Props) {
  const [route, setRoute] = useState(() => start && FRAME_TO_PAGE[start]
    ? { page: FRAME_TO_PAGE[start], slug: 'xstream-videos', missing: false }
    : readRoute())
  const { page, slug, missing } = route
  const top = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const restore = () => setRoute(readRoute())
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])

  useEffect(() => {
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1))
    if (target) target.scrollIntoView()
    else top.current?.scrollIntoView({ block: 'start' })
  }, [page, slug])

  const navigate = (next: Page, nextSlug?: string) => {
    const selectedSlug = nextSlug ?? slug
    const path = next === 'case-study' ? `/projects/${selectedSlug}` : pagePaths[next]
    if (window.location.pathname + window.location.search + window.location.hash !== path) {
      window.history.pushState(null, '', path)
    }
    setRoute({ page: next, slug: selectedSlug, missing: false })
  }

  if (missing) return (
    <main className="mx-auto max-w-3xl px-5 py-24">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-4 font-display text-4xl font-semibold">Page not found</h1>
      <p className="mt-5 text-fg-muted">This page or project is unavailable.</p>
      <a href="/" className="mt-8 inline-flex text-accent underline">Return to the portfolio</a>
    </main>
  )

  return (
    <div ref={top} className="min-h-full bg-ink">
      <Suspense fallback={<p role="status" className="px-5 py-24 text-center text-fg-muted">Loading page…</p>}>
      {page === 'home' && <Home onNavigate={navigate} />}
      {page === 'projects' && <Projects onNavigate={navigate} />}
      {page === 'case-study' && <CaseStudy key={slug} project={slug} onNavigate={navigate} />}
      {page === 'experience' && <Experience onNavigate={navigate} />}
      {page === 'skills' && <Skills onNavigate={navigate} />}
      {page === 'about' && <About onNavigate={navigate} />}
      {page === 'credentials' && <Credentials onNavigate={navigate} />}
      {page === 'contact' && <Contact onNavigate={navigate} />}
      </Suspense>
    </div>
  )
}
