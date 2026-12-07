import React from 'react'

type ActionProps = {
  href: string
  onClick?: () => void
  variant?: 'primary' | 'secondary'
  children: React.ReactNode
  type?: never
}

/** A link styled as a button. Internal links call onClick instead of leaving the page. */
export function ActionButton({ href, onClick, variant = 'primary', children }: ActionProps) {
  const base =
    'inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 text-sm font-medium transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98]'
  const look =
    variant === 'primary'
      ? 'bg-accent text-ink hover:bg-[#f0c369]'
      : 'border border-line-strong text-fg hover:border-fg-subtle hover:bg-white/[0.03]'
  return (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault()
          onClick()
        }
      }}
      className={`${base} ${look}`}
    >
      {children}
    </a>
  )
}

type TextLinkProps = {
  href: string
  onClick?: () => void
  external?: boolean
  download?: boolean
  children: React.ReactNode
}

export function TextLink({ href, onClick, external, download, children }: TextLinkProps) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault()
          onClick()
        }
      }}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: '' } : {})}
      className="inline-flex max-w-full items-center gap-1.5 break-words font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent [&>svg]:shrink-0"
    >
      {children}
    </a>
  )
}
