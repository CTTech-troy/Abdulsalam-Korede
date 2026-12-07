import { profile } from '../data/profile'

type Meta = { title: string; description: string; path: string; structuredData?: object }

/** Sets title, description, canonical, Open Graph and JSON-LD for the current page. */
export function applyPageMeta({ title, description, path, structuredData }: Meta) {
  if (typeof document === 'undefined') return
  document.title = title
  const origin = profile.siteUrl || window.location.origin
  const url = origin.replace(/\/$/, '') + path

  setMeta('name', 'description', description)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:type', path.startsWith('/projects/') ? 'article' : 'website')
  setMeta('property', 'og:url', url)
  setMeta('name', 'twitter:card', 'summary')

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = url

  const data = structuredData ?? personSchema()
  let script = document.head.querySelector<HTMLScriptElement>('script[data-page-schema]')
  if (!script) {
    script = document.createElement('script')
    script.type = 'application/ld+json'
    script.dataset.pageSchema = 'true'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}

function setMeta(attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = value
}

export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Elizade University' },
    sameAs: [profile.linkedin, profile.github],
    knowsAbout: [
      'Backend engineering',
      'Full-stack development',
      'Payment and wallet systems',
      'ASP.NET Core',
      'Node.js',
      'React',
      'PostgreSQL',
      'Application security',
    ],
  }
}
