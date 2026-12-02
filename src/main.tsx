import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { InkDefs } from './components/InkDefs'
import { PaperBackground } from './components/PaperBackground'
import { StyleGuide } from './pages/StyleGuide'
import { Home } from './pages/Home'
import { WeekPlaceholder } from './pages/WeekPlaceholder'

const useHash = () => {
  const [h, setH] = useState(() => location.hash.slice(1))
  useEffect(() => {
    const f = () => { setH(location.hash.slice(1)); if (!location.hash.startsWith('#tuan-nay')) scrollTo(0, 0) }
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  return h
}

function Nav({ route, theme, onTheme }: { route: string; theme: 'light' | 'dark'; onTheme: () => void }) {
  const link = (href: string, text: string, active: boolean) => (
    <a href={href} aria-current={active ? 'page' : undefined}
      className={`label no-underline transition-colors hover:text-ink ${active ? 'text-ink underline decoration-cinnabar decoration-2 underline-offset-[6px]' : ''}`}>{text}</a>
  )
  return (
    <nav className="relative z-20 mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 border-b border-paper-edge px-4 py-4 md:px-16 lg:px-24">
      <a href="#" className="label text-ink no-underline">Hành trình · Brandstorm 2027</a>
      <div className="flex items-center gap-6">
        {link('#', 'Bản đồ', route === '' || route === 'tuan-nay')}
        {link('#style', 'Style guide', route === 'style')}
        <button type="button" onClick={onTheme} className="label cursor-pointer border-0 bg-transparent p-0 hover:text-ink">
          {theme === 'light' ? 'Đêm trăng' : 'Ban ngày'}
        </button>
      </div>
    </nav>
  )
}

function App() {
  const route = useHash()
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { return (localStorage.getItem('ht-theme') as 'light' | 'dark') || 'light' } catch { return 'light' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('ht-theme', theme) } catch { /* ignore */ }
  }, [theme])
  const toggle = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  const page = route === 'style' ? <StyleGuide theme={theme} onTheme={toggle} />
    : route.startsWith('tuan-') && route !== 'tuan-nay' || route === 'nghi-tet' || route === 'nop-bai' ? <WeekPlaceholder id={route} />
    : <Home />
  return (
    <>
      <InkDefs />
      <PaperBackground />
      <Nav route={route} theme={theme} onTheme={toggle} />
      <main key={route.startsWith('tuan-nay') ? '' : route} className="animate-[pagein_450ms_ease-out]">{page}</main>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
