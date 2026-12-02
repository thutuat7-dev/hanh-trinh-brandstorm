import type { ReactNode } from 'react'

/** Tiny caption + hairline leader with a dot at its end (4.2). */
export function MarginNote({ children, length = 56, side = 'right', className = '' }: { children: ReactNode; length?: number; side?: 'left' | 'right'; className?: string }) {
  const line = (
    <span className="flex shrink-0 items-center" style={{ width: length }} aria-hidden="true">
      {side === 'left' && <span className="h-[6px] w-[6px] rounded-full bg-ink" />}
      <span className="h-[0.75px] flex-1 bg-ink-soft" />
      {side === 'right' && <span className="h-[6px] w-[6px] rounded-full bg-ink" />}
    </span>
  )
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      {side === 'left' && line}
      <span className="label max-w-[22ch] leading-[1.5]">{children}</span>
      {side === 'right' && line}
    </span>
  )
}
