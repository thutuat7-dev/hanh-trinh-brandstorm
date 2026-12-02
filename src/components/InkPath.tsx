import { useEffect, useId, useRef, useState } from 'react'

type Pt = { x: number; y: number }
/** Smooth hand-ish bezier through points. */
export function pathThrough(pts: Pt[]) {
  if (pts.length < 2) return ''
  let d = `M${pts[0].x},${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i]
    const mx = (a.x + b.x) / 2
    d += ` C${mx},${a.y} ${mx},${b.y} ${b.x},${b.y}`
  }
  return d
}

/** Dotted ochre route that draws itself once up to `progress` (0..1) (4.2). */
export function InkPath({ d, progress = 1, width, height }: { d: string; progress?: number; width: number; height: number }) {
  const ref = useRef<SVGPathElement>(null)
  const [len, setLen] = useState(0)
  const [drawn, setDrawn] = useState(false)
  const mid = 'route-' + useId().replace(/:/g, '')
  useEffect(() => {
    if (ref.current) setLen(ref.current.getTotalLength())
    const t = requestAnimationFrame(() => setDrawn(true))
    return () => cancelAnimationFrame(t)
  }, [d])
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} className="block max-w-none overflow-visible" aria-hidden="true">
      <defs>
        <mask id={mid}>
          <path d={d} fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round"
            strokeDasharray={len || 1} strokeDashoffset={drawn ? len * (1 - progress) : len}
            style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(.45,.05,.3,1)' }} />
        </mask>
      </defs>
      {/* the whole route, faint, like pencil underdrawing */}
      <path d={d} fill="none" stroke="rgb(var(--paper-edge))" strokeWidth="1.5" strokeDasharray="1 9" strokeLinecap="round" />
      <path ref={ref} d={d} fill="none" stroke="rgb(var(--ochre))" strokeWidth="4" strokeDasharray="0.5 11" strokeLinecap="round" mask={`url(#${mid})`} />
    </svg>
  )
}
