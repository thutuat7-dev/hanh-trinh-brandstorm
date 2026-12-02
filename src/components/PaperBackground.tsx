/** Fixed rice-paper grain over the whole app (3.5). */
export function PaperBackground() {
  return (
    <svg aria-hidden="true" className="pointer-events-none fixed inset-0 h-full w-full" style={{ zIndex: 0, opacity: 0.07 }}>
      <filter id="paper-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#paper-grain)" />
    </svg>
  )
}
