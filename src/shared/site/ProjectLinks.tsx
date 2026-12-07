import { Globe } from 'lucide-react'
import { Github } from './SocialIcons'

type Props = {
  links: { label: string; href: string }[]
  name: string
  className?: string
}

export function ProjectLinks({ links, name, className = '' }: Props) {
  const validLinks = links.flatMap((link) => {
    try {
      const url = new URL(link.href.trim())
      if (url.protocol !== 'https:' && url.protocol !== 'http:') return []
      return [{ ...link, href: url.href, github: url.hostname === 'github.com' }]
    } catch {
      return []
    }
  })

  if (!validLinks.length) return null

  return (
    <div role="group" aria-label={`${name} project links`} className={`flex flex-wrap gap-2 ${className}`}>
      {validLinks.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.label} — ${name}`}
          className="inline-flex min-h-10 max-w-full items-center gap-2 rounded-lg border border-line-strong px-3 py-2 text-sm font-medium text-fg transition-colors hover:border-accent hover:text-accent"
        >
          {link.github ? <Github className="size-4 shrink-0" /> : <Globe className="size-4 shrink-0" aria-hidden />}
          <span>{link.label}</span>
        </a>
      ))}
    </div>
  )
}
