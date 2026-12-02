/**
 * Temporary local store (step 2). Step 3 swaps this for Supabase realtime;
 * the hook signatures stay the same so pages don't change.
 */
import { useSyncExternalStore } from 'react'
import { seedTasks, stations, type Station, type Status, type Task } from './seed'

type State = { tasks: Task[]; deadline: string | null }
const KEY = 'ht-store-v1'

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as State
  } catch { /* private mode etc. */ }
  return { tasks: seedTasks, deadline: null }
}

let state = load()
const subs = new Set<() => void>()
function set(next: State) {
  state = next
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* ignore */ }
  subs.forEach((f) => f())
}
const subscribe = (f: () => void) => { subs.add(f); return () => subs.delete(f) }

export const useStore = () => useSyncExternalStore(subscribe, () => state)

export const actions = {
  setStatus(id: string, status: Status) {
    set({ ...state, tasks: state.tasks.map((t) => (t.id === id ? { ...t, status } : t)) })
  },
  setDeadline(deadline: string | null) { set({ ...state, deadline }) },
}

/* ── derived helpers ─────────────────────────────────── */
export const DAY = 86_400_000
export const toDate = (iso: string) => new Date(iso + 'T00:00:00')
export const todayISO = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
export const fmt = (iso: string) => { const [, m, d] = iso.split('-'); return `${d}/${m}` }

export function currentStationIndex(today = todayISO()) {
  const idx = stations.findIndex((s) => today >= s.start && (s.end === null || today <= s.end))
  if (idx >= 0) return idx
  return today < stations[0].start ? 0 : stations.length - 1
}

export function progressOf(station: Station, tasks: Task[]) {
  const list = tasks.filter((t) => t.station === station.id)
  if (!list.length) return { done: 0, total: 0, pct: 0 }
  const done = list.filter((t) => t.status === 'done').length
  return { done, total: list.length, pct: Math.round((done / list.length) * 100) }
}

export function daysLeft(deadline: string | null, today = todayISO()) {
  if (!deadline) return null
  return Math.ceil((toDate(deadline).getTime() - toDate(today).getTime()) / DAY)
}
