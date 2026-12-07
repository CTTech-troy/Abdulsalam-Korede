export type Page =
  | 'home'
  | 'projects'
  | 'case-study'
  | 'experience'
  | 'skills'
  | 'about'
  | 'credentials'
  | 'contact'

export type Navigate = (page: Page, slug?: string) => void

export const pagePaths: Record<Page, string> = {
  home: '/',
  projects: '/projects',
  'case-study': '/projects',
  experience: '/experience',
  skills: '/skills',
  about: '/about',
  credentials: '/credentials',
  contact: '/contact',
}
