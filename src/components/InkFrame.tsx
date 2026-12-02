import type { ReactNode } from 'react'

/** Hồi văn (key-fret) corner, drawn once and rotated per corner. */
function Fret({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 18 18" className={`absolute h-[18px] w-[18px] text-paper-edge ${className}`} aria-hidden="true">
      <path d="M1 17V1h16M5 17V5h8v8H9V9" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

/** Double hairline frame like a scroll mount (3.4). */
export function InkFrame({ children, className = '', inner = '' }: { children: ReactNode; className?: string; inner?: string }) {
  return (
    <div className={`relative border border-paper-edge p-[6px] ${className}`}>
      <Fret className="-left-px -top-px" />
      <Fret className="-right-px -top-px rotate-90" />
      <Fret className="-bottom-px -right-px rotate-180" />
      <Fret className="-bottom-px -left-px -rotate-90" />
      <div className={`border border-paper-edge ${inner}`}>{children}</div>
    </div>
  )
}
