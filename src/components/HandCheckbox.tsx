type Props = { checked: boolean; onChange: (v: boolean) => void; label: string; id: string }

/** Wobbly hand-drawn checkbox. Real input underneath for keyboard + a11y. */
export function HandCheckbox({ checked, onChange, label, id }: Props) {
  return (
    <span className="relative inline-grid h-6 w-6 shrink-0 place-items-center">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-label={label}
        className="peer absolute inset-0 m-0 cursor-pointer appearance-none rounded-none" />
      <svg viewBox="0 0 24 24" className="pointer-events-none h-6 w-6" aria-hidden="true">
        <path d="M3.5 4.2 C8 3.4 15 3.9 20.3 3.6 C20.8 9 20.2 15 20.6 20.4 C15 20.9 9 20.1 3.8 20.7 C3.2 15 3.9 9 3.5 4.2Z"
          fill="none" stroke="rgb(var(--ink))" strokeWidth="1.3" filter="url(#ink-wobble)" />
        <path d="M6.5 12.5 C8.4 14 9.6 15.6 10.6 17.3 C13 12 16.5 7.6 21.5 3.2"
          fill="none" stroke="rgb(var(--indigo))" strokeWidth="2.2" strokeLinecap="round"
          strokeDasharray="30" strokeDashoffset={checked ? 0 : 30} style={{ transition: 'stroke-dashoffset 260ms ease-out' }} />
      </svg>
    </span>
  )
}
