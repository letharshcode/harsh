import type { ElementType } from 'react'

type Props = {
  text: string
  as?: ElementType
  className?: string
  hero?: boolean
  by?: 'char' | 'word'
  stagger?: number
}

// Renders deterministic markup (no client-side splitting), so there is nothing to mismatch on hydration.
export function Split({ text, as: Tag = 'span', className, hero, by = 'char', stagger }: Props) {
  const words = text.split(' ')
  return (
    <Tag
      className={className}
      aria-label={text}
      data-split=""
      data-hero={hero ? '' : undefined}
      data-stagger={stagger}
    >
      {words.map((word, i) => (
        <span key={i} aria-hidden="true">
          <span className="w">
            {by === 'char'
              ? Array.from(word).map((ch, j) => (
                  <span key={j} className="c">
                    {ch}
                  </span>
                ))
              : <span className="c">{word}</span>}
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  )
}
