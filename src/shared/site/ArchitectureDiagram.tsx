import React from 'react'

import type { Layer } from '../data/projects'

type Props = { layers: Layer[]; compact?: boolean }

/**
 * An abstract architecture illustration drawn from a project's layers.
 * It is a diagram of responsibilities, never a stand-in for a product screenshot.
 */
export function ArchitectureDiagram({ layers, compact }: Props) {
  if (compact) {
    return (
      <figure aria-label="Architecture overview" className="flex min-w-0 flex-col items-stretch gap-1.5 sm:flex-row">
        {layers.map((l, i) => (
          <React.Fragment key={l.name}>
            <div className="min-w-0 flex-1 rounded-md border border-line-strong bg-ink px-2.5 py-3">
              <p className="text-[11px] leading-snug font-medium text-pretty break-words text-fg">{l.name}</p>
              <p className="mt-1 font-mono text-[10px] leading-snug break-words text-fg-subtle">{l.tech}</p>
            </div>
            {i < layers.length - 1 && (
              <span aria-hidden className="flex shrink-0 rotate-90 items-center self-center text-fg-subtle sm:rotate-0 sm:self-auto">
                <svg width="10" height="10" viewBox="0 0 10 10">
                  <path d="M1 5h7M5.5 2.5 8 5 5.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </span>
            )}
          </React.Fragment>
        ))}
      </figure>
    )
  }

  return (
    <figure aria-label="Architecture overview">
      <ol className="flex flex-col gap-0 lg:flex-row lg:items-stretch">
        {layers.map((l, i) => (
          <li key={l.name} className="flex flex-col lg:min-w-0 lg:flex-1 lg:flex-row">
            <div className="flex-1 rounded-lg border border-line-strong bg-ink p-4">
              <p className="font-mono text-[11px] text-accent">{l.tech}</p>
              <p className="mt-2 font-medium text-fg">{l.name}</p>
              <p className="mt-1 text-sm leading-snug text-fg-muted">{l.role}</p>
            </div>
            {i < layers.length - 1 && (
              <span aria-hidden className="flex items-center justify-center py-1.5 text-fg-subtle lg:px-1.5 lg:py-0">
                <svg width="14" height="14" viewBox="0 0 14 14" className="rotate-90 lg:rotate-0">
                  <path d="M1 7h10M8 3.5 11.5 7 8 10.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            )}
          </li>
        ))}
      </ol>
    </figure>
  )
}
