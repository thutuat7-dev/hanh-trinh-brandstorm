/** Tokens mirror src/index.css (section 3.2 of the brief). Only these colors exist. */
const v = (n) => `rgb(var(--${n}) / <alpha-value>)`
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    colors: {
      transparent: 'transparent', current: 'currentColor',
      paper: v('paper'), 'paper-deep': v('paper-deep'), 'paper-edge': v('paper-edge'),
      ink: v('ink'), 'ink-soft': v('ink-soft'),
      indigo: v('indigo'), cinnabar: v('cinnabar'), willow: v('willow'),
      lotus: v('lotus'), ochre: v('ochre'), mist: v('mist'), persimmon: v('persimmon'),
    },
    fontFamily: {
      display: ['"Playfair Display"', 'Georgia', 'serif'],
      ghost: ['"Big Shoulders Display"', 'Impact', 'sans-serif'],
      read: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      ui: ['"Be Vietnam Pro"', 'system-ui', 'sans-serif'],
      hand: ['"Dancing Script"', 'cursive'],
      handplain: ['"Patrick Hand"', 'cursive'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      han: ['"Noto Serif TC"', 'serif'],
    },
    fontSize: {
      11: ['11px', '1.5'], 13: ['13px', '1.55'], 16: ['16px', '1.6'], 20: ['20px', '1.5'],
      28: ['28px', '1.25'], 40: ['40px', '1.1'], 64: ['64px', '1'], 96: ['96px', '.95'], 200: ['200px', '.85'],
    },
    borderRadius: { none: '0', sm: '1px', DEFAULT: '2px' },
    extend: { letterSpacing: { label: '.14em', tightish: '-.02em' } },
  },
  plugins: [],
}
