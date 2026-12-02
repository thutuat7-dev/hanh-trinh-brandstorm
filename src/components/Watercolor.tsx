/**
 * Placeholder watercolor art drawn in SVG (4.1). Each export has the name of
 * the real asset it stands in for, so a WebP can replace it later through
 * <WatercolorImage src="/art/<name>.webp" fallback={<Mountains/>} />.
 */
import type { ReactNode } from 'react'

const c = (t: string, a = 1) => `rgb(var(--${t}) / ${a})`

export function WatercolorImage({ src, alt = '', fallback, className = '' }: { src?: string; alt?: string; fallback: ReactNode; className?: string }) {
  if (!src) return <span className={`wash block ${className}`}>{fallback}</span>
  return <img src={src} alt={alt} loading="lazy" className={`wash block ${className}`} />
}

/** Distant layered ink-wash mountains, mist to indigo. */
export function Mountains({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 260" className={className} aria-hidden="true">
      <g filter="url(#wash-bleed)">
        <path d="M0 170 C60 120 90 140 130 105 C170 70 200 110 240 90 C290 60 320 30 360 70 C400 110 440 80 480 100 C530 120 560 95 600 110 V260 H0Z" fill={c('mist', .45)} />
        <path d="M0 200 C50 170 100 175 150 140 C190 115 215 150 260 135 C300 120 330 85 375 120 C420 150 470 125 520 150 C560 165 580 160 600 170 V260 H0Z" fill={c('mist', .75)} />
        <path d="M0 232 C70 205 120 220 180 190 C230 168 260 200 310 188 C360 175 400 150 450 182 C500 210 550 196 600 205 V260 H0Z" fill={c('indigo', .55)} />
        <path d="M200 260 C260 238 300 245 350 228 C400 214 440 236 500 230 C540 226 580 240 600 236 V260Z" fill={c('indigo', .8)} />
      </g>
      {/* ink contour on the front ridge */}
      <path d="M0 232 C70 205 120 220 180 190 C230 168 260 200 310 188 C360 175 400 150 450 182" fill="none" stroke={c('ink', .35)} strokeWidth="1" filter="url(#ink-wobble)" />
    </svg>
  )
}

/** Ochre sun bleeding into a cloud. */
export function SunInCloud({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 160" className={className} aria-hidden="true">
      <g filter="url(#wash-bleed)">
        <circle cx="120" cy="70" r="46" fill={c('ochre', .7)} />
        <path d="M20 118 C40 96 66 104 80 112 C92 92 122 92 134 110 C150 96 182 100 198 118 C178 132 40 134 20 118Z" fill={c('mist', .65)} />
        <path d="M46 128 C70 118 100 120 118 128 C140 118 170 122 186 130 C150 140 80 140 46 128Z" fill={c('lotus', .45)} />
      </g>
      <path d="M44 117 C60 104 76 108 84 116 M96 104 C112 98 126 104 132 112 M144 106 C160 102 176 108 186 116" fill="none" stroke={c('ink', .4)} strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

/** Auspicious curling cloud band, used as a section divider. */
export function CloudBand({ className = '' }: { className?: string }) {
  const swirl = (x: number, s: number) =>
    `M${x} 40 c0 -${12 * s} ${18 * s} -${18 * s} ${26 * s} -${8 * s} c${8 * s} ${8 * s} 0 ${18 * s} -${10 * s} ${14 * s}`
  return (
    <svg viewBox="0 0 600 70" preserveAspectRatio="none" className={className} aria-hidden="true">
      <path d="M0 52 C80 30 140 58 220 44 C300 30 360 56 440 42 C510 30 560 48 600 40 V70 H0Z" fill={c('mist', .35)} filter="url(#wash-bleed)" />
      <g fill="none" stroke={c('indigo', .55)} strokeWidth="1.2" strokeLinecap="round">
        {[30, 150, 290, 430, 540].map((x, i) => <path key={x} d={swirl(x, i % 2 ? 1 : 1.3)} />)}
        <path d="M0 50 C80 28 140 56 220 42 C300 28 360 54 440 40 C510 28 560 46 600 38" />
      </g>
    </svg>
  )
}

/** Lotus flower with leaf. */
export function Lotus({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden="true">
      <g filter="url(#wash-bleed)">
        <ellipse cx="70" cy="132" rx="56" ry="16" fill={c('willow', .55)} />
        <path d="M80 104 C60 90 52 62 66 40 C76 58 82 80 80 104Z" fill={c('lotus', .8)} />
        <path d="M80 104 C100 90 108 62 94 40 C84 58 78 80 80 104Z" fill={c('lotus', .75)} />
        <path d="M80 106 C58 104 36 88 30 66 C50 70 68 84 80 106Z" fill={c('lotus', .6)} />
        <path d="M80 106 C102 104 124 88 130 66 C110 70 92 84 80 106Z" fill={c('lotus', .6)} />
        <path d="M80 102 C74 82 74 62 80 30 C86 62 86 82 80 102Z" fill={c('lotus', .95)} />
      </g>
      <g fill="none" stroke={c('cinnabar', .5)} strokeWidth=".9">
        <path d="M80 102 C74 82 74 62 80 30 C86 62 86 82 80 102Z" />
        <path d="M80 104 C60 90 52 62 66 40" /><path d="M80 104 C100 90 108 62 94 40" />
      </g>
      <path d="M80 106 C79 118 80 126 82 140" stroke={c('willow')} strokeWidth="1.5" fill="none" />
    </svg>
  )
}

/** Plum branch with white blossoms, for the Tết station. */
export function PlumBranch({ className = '', tone = 'lotus' }: { className?: string; tone?: 'lotus' | 'paper' }) {
  const flowers = [[60, 40], [108, 30], [150, 52], [196, 36], [92, 68]]
  return (
    <svg viewBox="0 0 240 100" className={className} aria-hidden="true">
      <path d="M4 90 C40 76 70 60 100 52 C130 44 160 50 236 20 M100 52 C108 40 104 30 110 20 M160 46 C170 60 182 64 196 70"
        fill="none" stroke={c('ink', .75)} strokeWidth="2.4" strokeLinecap="round" filter="url(#ink-wobble)" />
      {flowers.map(([x, y]) => (
        <g key={x} filter="url(#wash-bleed)">
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx={x} cy={y - 6} rx="4.4" ry="6.2" fill={tone === 'lotus' ? c('lotus', .85) : c('paper')} stroke={c('cinnabar', .35)} strokeWidth=".6" transform={`rotate(${r} ${x} ${y})`} />
          ))}
          <circle cx={x} cy={y} r="2" fill={c('ochre')} />
        </g>
      ))}
    </svg>
  )
}

/** Three tiny travellers in the members' colours. */
export function Travellers({ className = '' }: { className?: string }) {
  const one = (x: number, tone: string, h = 1) => (
    <g key={x} transform={`translate(${x} ${40 - 34 * h}) scale(${h})`}>
      <circle cx="6" cy="4" r="3.4" fill={c('ink', .85)} />
      <path d="M1.5 34 C2 24 2.5 14 6 8.5 C9.5 14 10 24 10.5 34Z" fill={c(tone)} />
      <path d="M6 9 L6 3" stroke={c('ink')} strokeWidth="0" />
    </g>
  )
  return (
    <svg viewBox="0 0 60 42" className={className} aria-label="3 thành viên" role="img">
      {one(4, 'indigo')}{one(22, 'cinnabar', .94)}{one(40, 'willow', .97)}
    </svg>
  )
}

/** Object icons (line-art + wash). Placeholders for the 4.1 object set. */
export function ObjectIcon({ name, className = '' }: { name: 'fan' | 'lantern' | 'teapot' | 'kite' | 'scroll' | 'abacus'; className?: string }) {
  const stroke = { fill: 'none', stroke: c('ink', .85), strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const art: Record<string, ReactNode> = {
    fan: <>
      <path d="M12 56 A40 40 0 0 1 68 56 L40 70Z" fill={c('lotus', .55)} filter="url(#wash-bleed)" />
      <path d="M12 56 A40 40 0 0 1 68 56 L40 70Z M40 70 L20 40 M40 70 L30 33 M40 70 L40 30 M40 70 L50 33 M40 70 L60 40" {...stroke} />
      <path d="M40 70 C41 74 44 76 46 78" stroke={c('cinnabar')} strokeWidth="1.4" fill="none" />
    </>,
    lantern: <>
      <ellipse cx="40" cy="44" rx="20" ry="22" fill={c('cinnabar', .7)} filter="url(#wash-bleed)" />
      <path d="M32 20 H48 M40 12 V20 M28 26 C22 34 22 54 28 62 M52 26 C58 34 58 54 52 62 M40 22 V66 M32 66 H48 M36 66 L34 78 M40 66 V80 M44 66 L46 78" {...stroke} />
    </>,
    teapot: <>
      <ellipse cx="38" cy="52" rx="22" ry="16" fill={c('willow', .5)} filter="url(#wash-bleed)" />
      <path d="M16 52 C16 40 26 34 38 34 C50 34 60 40 60 52 C60 62 50 68 38 68 C26 68 16 62 16 52Z M30 34 C30 28 46 28 46 34 M38 26 V29 M60 46 C68 42 72 36 74 32 M16 46 C8 46 8 60 18 60" {...stroke} />
    </>,
    kite: <>
      <path d="M40 10 L64 36 L40 62 L16 36Z" fill={c('indigo', .45)} filter="url(#wash-bleed)" />
      <path d="M40 10 L64 36 L40 62 L16 36Z M40 10 V62 M16 36 H64 M40 62 C36 68 44 72 40 78 C36 82 42 86 38 90" {...stroke} />
    </>,
    scroll: <>
      <rect x="18" y="22" width="44" height="40" fill={c('paper-deep')} filter="url(#wash-bleed)" />
      <path d="M18 22 H62 M18 62 H62 M14 18 V26 M66 18 V26 M14 58 V66 M66 58 V66 M28 32 H52 M28 40 H52 M28 48 H44" {...stroke} />
    </>,
    abacus: <>
      <rect x="14" y="20" width="52" height="44" fill={c('ochre', .35)} filter="url(#wash-bleed)" />
      <path d="M14 20 H66 V64 H14Z M14 34 H66 M24 20 V64 M40 20 V64 M56 20 V64" {...stroke} />
      {[24, 40, 56].map((x) => <g key={x}><circle cx={x} cy="27" r="3.6" fill={c('cinnabar', .8)} /><circle cx={x} cy="44" r="3.6" fill={c('ink', .7)} /><circle cx={x} cy="54" r="3.6" fill={c('ink', .7)} /></g>)}
    </>,
  }
  return <svg viewBox="0 0 80 90" className={className} aria-hidden="true">{art[name]}</svg>
}
