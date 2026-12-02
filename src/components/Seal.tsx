type Props = { text: string; size?: number; tone?: 'cinnabar' | 'indigo' | 'willow'; tilt?: number; title?: string; carved?: boolean }

/** Red seal (印章) with chipped edges (4.3). Text is real DOM text for screen readers. */
export function Seal({ text, size = 56, tone = 'cinnabar', tilt = -4, title, carved = false }: Props) {
  const color = `rgb(var(--${tone}))`
  const vertical = [...text].length <= 4 && /[一-鿿]/.test(text)
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size, transform: `rotate(${tilt}deg)` }} title={title} role="img" aria-label={title ?? text}>
      <svg viewBox="0 0 60 60" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <g filter="url(#seal-rough)">
          {carved
            ? <rect x="5" y="5" width="50" height="50" fill="none" stroke={color} strokeWidth="5" />
            : <rect x="4" y="4" width="52" height="52" fill={color} />}
          <rect x="9" y="9" width="42" height="42" fill="none" stroke={carved ? color : 'rgb(var(--paper))'} strokeWidth="1.2" opacity=".85" />
        </g>
      </svg>
      <span
        aria-hidden="true"
        className={`relative leading-none ${vertical ? 'font-han' : 'font-display font-bold'}`}
        style={{ color: carved ? color : 'rgb(var(--paper))', fontSize: size * (text.length > 3 ? 0.2 : text.length > 1 ? 0.3 : 0.46), letterSpacing: text.length > 3 ? '.08em' : 0 }}
      >
        {text}
      </span>
    </span>
  )
}
