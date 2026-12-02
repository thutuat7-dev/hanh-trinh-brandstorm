import type { ReactNode } from 'react'

type Props = { value: string; caption?: string; children?: ReactNode; width?: number; state?: 'past' | 'current' | 'future' }

/** Postage stamp with perforated edge (4.4). Future stamps fade to line-art. */
export function Stamp({ value, caption, children, width = 148, state = 'past' }: Props) {
  const h = Math.round(width * 1.22)
  const r = 4.5, gap = 12
  const holes = (len: number) => Array.from({ length: Math.floor(len / gap) + 1 }, (_, i) => i * gap + (len % gap) / 2)
  return (
    <figure className="relative m-0 shrink-0" style={{ width, height: h, filter: 'drop-shadow(2px 3px 0 rgb(var(--paper-edge)))' }}>
      <svg className="absolute inset-0" width={width} height={h} aria-hidden="true">
        <defs>
          <mask id={`perf-${value}-${width}`}>
            <rect width={width} height={h} fill="#fff" />
            {holes(width).map((x) => <circle key={'t' + x} cx={x} cy={0} r={r} fill="#000" />)}
            {holes(width).map((x) => <circle key={'b' + x} cx={x} cy={h} r={r} fill="#000" />)}
            {holes(h).map((y) => <circle key={'l' + y} cx={0} cy={y} r={r} fill="#000" />)}
            {holes(h).map((y) => <circle key={'r' + y} cx={width} cy={y} r={r} fill="#000" />)}
          </mask>
        </defs>
        <rect width={width} height={h} fill={state === 'current' ? 'rgb(var(--paper-deep))' : 'rgb(var(--paper))'} mask={`url(#perf-${value}-${width})`} />
      </svg>
      <div className="absolute inset-[10px] flex flex-col border border-paper-edge">
        <div className={`relative flex-1 overflow-hidden transition-[filter,opacity] duration-300 ${state === 'future' ? 'opacity-45 grayscale group-hover:opacity-100 group-hover:grayscale-0' : ''}`}>{children}</div>
        <figcaption className="flex items-baseline justify-between gap-1 border-t border-paper-edge px-[6px] py-[5px]">
          <span className="font-mono text-[9px] uppercase tracking-label text-ink-soft">{caption}</span>
          <span className="font-display text-16 italic leading-none text-ink">{value}</span>
        </figcaption>
      </div>
    </figure>
  )
}
