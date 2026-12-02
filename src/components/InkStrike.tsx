import type { ReactNode } from 'react'

/**
 * Brush-stroke strike-through. Painted as an inline background so every
 * wrapped line gets its own stroke (box-decoration-break: clone).
 */
const stroke = (color: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 10' preserveAspectRatio='none'><path d='M1 6 C25 3.5 50 7 80 4.5 S112 5.5 119 4' fill='none' stroke='${color}' stroke-width='1.6' stroke-linecap='round'/></svg>`,
  )}")`

export function InkStrike({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <span
      className={`transition-colors duration-200 ${on ? 'text-ink-soft' : ''}`}
      style={{
        backgroundImage: on ? stroke('rgb(120,112,100)') : 'none',
        backgroundRepeat: 'repeat-x',
        backgroundPosition: '0 58%',
        backgroundSize: '120px 0.55em',
        WebkitBoxDecorationBreak: 'clone',
        boxDecorationBreak: 'clone',
      }}
    >
      {children}
    </span>
  )
}
