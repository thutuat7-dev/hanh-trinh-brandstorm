import type { ReactNode } from 'react'
/** Vertical margin label; turns horizontal under md (3.4). */
export function VerticalLabel({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span className={`label block md:rotate-180 md:border-l md:border-paper-edge md:pl-3 md:[writing-mode:vertical-rl] ${className}`}>{children}</span>
  )
}
