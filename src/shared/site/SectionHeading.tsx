
type Props = { id?: string; title: string; lede?: string; as?: 'h1' | 'h2' }

export function SectionHeading({ id, title, lede, as = 'h2' }: Props) {
  const Tag = as
  return (
    <div className="max-w-xl">
      <Tag
        id={id}
        className={
          as === 'h1'
            ? 'font-display text-4xl font-semibold tracking-tight text-balance sm:text-5xl'
            : 'font-display text-2xl font-semibold tracking-tight sm:text-3xl'
        }
      >
        {title}
      </Tag>
      {lede && <p className="mt-3 leading-relaxed text-fg-muted text-pretty">{lede}</p>}
    </div>
  )
}
