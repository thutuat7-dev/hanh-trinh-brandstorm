/** Giant faded condensed word placed behind illustrations. Decorative only. */
export function GhostTitle({ text, className = '', size = 'clamp(88px, 12vw, 190px)' }: { text: string; className?: string; size?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none select-none font-ghost uppercase leading-[.82] text-paper-edge ${className}`}
      style={{ fontSize: size, whiteSpace: 'nowrap', opacity: 0.55, letterSpacing: '-.01em' }}>
      {text}
    </span>
  )
}
