import React, { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import type { Navigate, Page } from './types'
import { pagePaths } from './types'
import { profile } from '../data/profile'
import { applyPageMeta } from './seo'

type Props = {
  current: Page
  onNavigate: Navigate
  title: string
  description: string
  path?: string
  structuredData?: object
  children: React.ReactNode
}

const navItems: { page: Page; label: string }[] = [
  { page: 'projects', label: 'Work' },
  { page: 'experience', label: 'Experience' },
  { page: 'skills', label: 'Skills' },
  { page: 'about', label: 'About' },
  { page: 'credentials', label: 'Credentials' },
]

export function SiteShell({ current, onNavigate, title, description, path, structuredData, children }: Props) {
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const closeOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false)
    }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  useEffect(() => {
    applyPageMeta({ title, description, path: path ?? pagePaths[current], structuredData })
  }, [title, description, path, current, structuredData])

  const go = (page: Page) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    onNavigate(page)
  }

  const isActive = (p: Page) => current === p || (p === 'projects' && current === 'case-study')

  return (
    <div className="site-shell flex min-h-dvh min-w-0 flex-col bg-ink font-sans text-fg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <header className="site-header sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8">
          <a href="/" onClick={go('home')} className="flex min-h-11 min-w-0 items-center gap-2 whitespace-nowrap">
            <span className="truncate font-display text-base font-semibold tracking-tight">Abdulsalam Korede</span>
            <span className="hidden text-sm text-fg-subtle xl:inline">Senior Software Engineer</span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.page}
                href={pagePaths[item.page]}
                onClick={go(item.page)}
                aria-current={isActive(item.page) ? 'page' : undefined}
                className={`inline-flex min-h-11 items-center rounded-md px-3 py-2 text-sm whitespace-nowrap transition-colors duration-150 ${
                  isActive(item.page) ? 'text-fg' : 'text-fg-muted hover:text-fg'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/contact"
              onClick={go('contact')}
              aria-current={current === 'contact' ? 'page' : undefined}
              className="ml-3 inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 text-sm font-medium whitespace-nowrap transition-colors duration-150 hover:border-accent hover:text-accent"
            >
              Contact
            </a>
          </nav>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md text-fg-muted hover:text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              initial={reduce ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="mobile-navigation border-t border-line px-5 py-3 lg:hidden"
            >
              {[...navItems, { page: 'contact' as Page, label: 'Contact' }].map((item) => (
                <a
                  key={item.page}
                  href={pagePaths[item.page]}
                  onClick={go(item.page)}
                  aria-current={isActive(item.page) ? 'page' : undefined}
                  className={`block py-3 text-base ${isActive(item.page) ? 'text-fg' : 'text-fg-muted'}`}
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main" className="min-w-0 flex-1">{children}</main>

      <footer className="site-footer border-t border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-base font-semibold">Abdulsalam Korede</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-fg-muted">
              Senior Software Engineer. Backend systems, financial infrastructure and application security. {profile.location},
              working remotely.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-2 text-sm">
            {[{ page: 'home' as Page, label: 'Home' }, ...navItems, { page: 'contact' as Page, label: 'Contact' }].map((item) => (
              <a key={item.page} href={pagePaths[item.page]} onClick={go(item.page)} className="inline-flex min-h-11 items-center text-fg-muted hover:text-fg">
                {item.label}
              </a>
            ))}
          </nav>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={`mailto:${profile.email}`} className="break-all text-fg-muted hover:text-fg">
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-fg-muted hover:text-fg">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-fg-muted hover:text-fg">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.cvUrl} download className="text-fg-muted hover:text-fg">
                Download CV (PDF)
              </a>
            </li>
          </ul>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-10 text-xs text-fg-subtle sm:px-8">
          © {new Date().getFullYear()} Abdulsalam Korede. Client work is described at a high level; no private code, data or
          credentials are published here.
        </div>
      </footer>
    </div>
  )
}
