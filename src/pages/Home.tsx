import { members, stations, type Member, type Station, type Task } from '../data/seed'
import { actions, currentStationIndex, daysLeft, fmt, progressOf, useStore } from '../data/store'
import { Seal } from '../components/Seal'
import { Stamp } from '../components/Stamp'
import { InkPath, pathThrough } from '../components/InkPath'
import { HandCheckbox } from '../components/HandCheckbox'
import { InkStrike } from '../components/InkStrike'
import { MarginNote } from '../components/MarginNote'
import { VerticalLabel } from '../components/VerticalLabel'
import { GhostTitle } from '../components/GhostTitle'
import { CloudBand, Lotus, Mountains, ObjectIcon, PlumBranch, SunInCloud, Travellers } from '../components/Watercolor'

const CAPTION: Record<string, string> = { scroll: 'Nền tảng', lotus: 'Insight', lantern: 'Ý tưởng', abacus: 'Giải pháp', plum: 'Nghỉ', fan: 'Pitch', kite: 'Nộp sớm', submit: 'Vòng 1' }

/* ── station illustration ─────────────────────────────── */
function StationArt({ s }: { s: Station }) {
  switch (s.art) {
    case 'lotus': return <Lotus className="absolute inset-x-1 bottom-0" />
    case 'plum': return <PlumBranch className="absolute left-0 top-5 w-[150%] max-w-none" />
    case 'submit': return (
      <span className="absolute inset-0 bg-persimmon/80">
        <ObjectIcon name="kite" className="absolute inset-x-5 top-3" />
      </span>
    )
    case 'mountains': return <Mountains className="absolute bottom-0 w-[180%] max-w-none" />
    case 'scroll': return <><Mountains className="absolute bottom-0 w-[200%] max-w-none opacity-70" /><ObjectIcon name="scroll" className="absolute inset-x-6 top-2" /></>
    default: return <ObjectIcon name={s.art} className="absolute inset-x-5 top-2" />
  }
}

function StationStamp({ s, i, cur, tasks, width }: { s: Station; i: number; cur: number; tasks: Task[]; width: number }) {
  const state = i < cur ? 'past' : i === cur ? 'current' : 'future'
  const p = progressOf(s, tasks)
  const value = s.kind === 'week' ? String(s.number).padStart(2, '0') : s.kind === 'tet' ? 'Tết' : 'Nộp'
  const caption = CAPTION[s.art] ?? s.phase
  return (
    <a href={`#${s.id}`} aria-label={`${s.label}: ${s.phase}, ${p.done}/${p.total} việc xong`}
      className="group relative flex flex-col items-center gap-2 no-underline transition-transform duration-300 hover:-translate-y-[2px] focus-visible:-translate-y-[2px]">
      <Stamp value={value} caption={caption} width={width} state={state}>
        <StationArt s={s} />
        {(state === 'past' || (p.total > 0 && p.pct === 100)) && (
          <span className="absolute right-1 top-1"><Seal text="成" size={28} tilt={(i * 37) % 13 - 6} title="Hoàn tất" /></span>
        )}
      </Stamp>
      <span className="flex flex-col items-center gap-[2px] text-center">
        <span className="font-display text-16 italic leading-tight text-ink">{s.label}</span>
        <span className="label">{fmt(s.start)}{s.end ? ` – ${fmt(s.end)}` : ''}</span>
        {p.total > 0 && <span className="label text-ink">{p.pct}% · {p.done}/{p.total}</span>}
      </span>
      {state === 'current' && (
        <span className="pointer-events-none absolute -top-12 left-1/2 flex -translate-x-1/2 items-end gap-1 whitespace-nowrap">
          <Travellers className="w-[38px]" />
          <span className="hand-note text-16">bạn đang ở đây</span>
        </span>
      )}
    </a>
  )
}

/* ── journey map ──────────────────────────────────────── */
function JourneyMap({ tasks }: { tasks: Task[] }) {
  const cur = currentStationIndex()
  const n = stations.length
  const progress = n > 1 ? cur / (n - 1) : 0

  // desktop: horizontal scroll painting
  const STEP = 196, W = 150, H = Math.round(W * 1.22)
  const hPts = stations.map((_, i) => ({ x: 110 + i * STEP, y: 150 + Math.round(Math.sin(i * 0.95) * 54) }))
  const hWidth = 110 * 2 + (n - 1) * STEP

  // mobile: vertical zigzag
  const VW = 320, VSTEP = 206, VS = 112
  const vPts = stations.map((_, i) => ({ x: i % 2 ? 228 : 92, y: 110 + i * VSTEP }))
  const vHeight = 110 * 2 + (n - 1) * VSTEP

  return (
    <>
      <div className="relative hidden md:block">
        <div className="overflow-x-auto overscroll-x-contain pb-6 [scrollbar-color:rgb(var(--paper-edge))_transparent]" tabIndex={0} aria-label="Bản đồ hành trình, cuộn ngang">
          <div className="relative" style={{ width: hWidth, height: 430 }}>
            <Mountains className="pointer-events-none absolute bottom-0 left-0 h-[150px] w-full opacity-35" />
            <div className="absolute inset-0"><InkPath d={pathThrough(hPts)} progress={progress} width={hWidth} height={330} /></div>
            {stations.map((s, i) => (
              <div key={s.id} className="absolute" style={{ left: hPts[i].x - W / 2, top: hPts[i].y - H / 2 + 20 }}>
                <StationStamp s={s} i={i} cur={cur} tasks={tasks} width={W} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative mx-auto md:hidden" style={{ width: VW, height: vHeight }}>
        <div className="absolute inset-0"><InkPath d={pathThrough(vPts.map((p) => ({ x: p.y, y: p.x }))).replace(/(-?\d+\.?\d*),(-?\d+\.?\d*)/g, '$2,$1')} progress={progress} width={VW} height={vHeight} /></div>
        {stations.map((s, i) => (
          <div key={s.id} className="absolute" style={{ left: vPts[i].x - VS / 2, top: vPts[i].y - (VS * 1.22) / 2 }}>
            <StationStamp s={s} i={i} cur={cur} tasks={tasks} width={VS} />
          </div>
        ))}
      </div>
    </>
  )
}

const SEAL_MEANING: Record<string, string> = { 察: 'sát, quan sát', 謀: 'mưu, chiến lược', 算: 'toán, con số' }

/* ── this week, per member ────────────────────────────── */
function MemberColumn({ m, tasks }: { m: Member; tasks: Task[] }) {
  const mine = tasks
    .filter((t) => t.owners.includes(m.id) || t.owners.includes('all'))
    .sort((a, b) => Number(a.status === 'done') - Number(b.status === 'done') || a.due.localeCompare(b.due))
    .slice(0, 3)
  return (
    <div className="flex min-w-0 flex-col gap-5 border-t-2 pt-5" style={{ borderColor: `rgb(var(--${m.tone}))` }}>
      <div className="flex items-center gap-4">
        <Seal text={m.seal} size={46} tone={m.tone} tilt={-3} title={`${m.name}: ${SEAL_MEANING[m.seal] ?? ''}`} />
        <div className="flex min-w-0 flex-col">
          <span className="font-display text-20 italic">{m.name}</span>
          <span className="label">{m.role}</span>
        </div>
      </div>
      {mine.length === 0 ? (
        <p className="font-handplain text-16 text-ink-soft">Tuần này chưa có việc nào cho bạn.</p>
      ) : (
        <ul className="m-0 flex list-none flex-col divide-y divide-paper-edge p-0">
          {mine.map((t) => {
            const id = `${m.id}-${t.id}`
            return (
              <li key={t.id} className="grid grid-cols-[24px_1fr] gap-x-3 gap-y-1 py-3">
                <HandCheckbox id={id} checked={t.status === 'done'} label={t.title} onChange={(v) => actions.setStatus(t.id, v ? 'done' : 'todo')} />
                <label htmlFor={id} className="min-w-0 cursor-pointer text-[15px] leading-[1.5]"><InkStrike on={t.status === 'done'}>{t.title}</InkStrike></label>
                <span className="label col-start-2">Hạn {fmt(t.due)}{t.owners.includes('all') ? ' · cả team' : ''}</span>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

/* ── page ─────────────────────────────────────────────── */
export function Home() {
  const { tasks, deadline } = useStore()
  const cur = stations[currentStationIndex()]
  const left = daysLeft(deadline)
  const weekTasks = tasks.filter((t) => t.station === cur.id)

  return (
    <div className="relative z-10 mx-auto flex max-w-[1240px] flex-col gap-[110px] px-4 pb-40 pt-6 md:gap-[140px] md:px-16 lg:px-24">
      {/* hero */}
      <header className="relative grid gap-10 md:min-h-[min(85vh,720px)] md:grid-cols-[40px_minmax(0,5fr)_minmax(0,7fr)]">
        <VerticalLabel className="md:self-stretch">Skin Health &amp; Beauty · Be the Pioneers</VerticalLabel>
        <div className="relative z-10 flex flex-col justify-center gap-6">
          <span className="label">L'Oréal Brandstorm 2027 · team 3 người</span>
          <h1 className="font-display text-64 italic tracking-tightish md:text-96">Hành Trình</h1>
          <p className="max-w-[42ch] font-read text-20 leading-[1.55] text-ink-soft">
            Bây giờ là <span className="text-ink">{cur.label.toLowerCase()}</span>, giai đoạn <span className="text-ink">{cur.phase.toLowerCase()}</span>. Còn {weekTasks.filter((t) => t.status !== 'done').length} việc trong tuần.
          </p>
          <span className="hand-note">con đường hiện ra khi ta bước đi</span>
          <a href="#tuan-nay" className="label w-fit border border-ink px-4 py-3 text-ink no-underline transition-colors hover:bg-ink hover:text-paper">Xem việc tuần này</a>
        </div>
        <div className="group relative flex min-h-[320px] items-end">
          <GhostTitle text="Brandstorm 2027" size="clamp(64px, 7.4vw, 112px)" className="absolute bottom-[30%] right-0 z-0 hidden lg:block" />
          <SunInCloud className="absolute left-[10%] top-[16%] z-[1] w-[30%] min-w-[130px] transition-transform duration-[6000ms] ease-in-out group-hover:translate-x-2" />
          <Mountains className="relative z-[2] w-full" />
          <Travellers className="absolute bottom-[24%] left-[36%] z-[3] w-[52px]" />
          <div className="absolute right-0 top-0 z-[4] flex max-w-[190px] flex-col items-end gap-2 text-right">
            <Seal text={left === null ? '?' : String(Math.max(left, 0))} size={74} tilt={-5} title={left === null ? 'Chưa có hạn nộp' : `Còn ${left} ngày đến hạn nộp`} />
            <span className="label">{left === null ? 'chưa có hạn nộp' : left >= 0 ? `còn ${left} ngày` : `đã qua hạn ${-left} ngày`}</span>
            <label className="label flex flex-col items-end gap-1">
              <span>{left === null ? 'kiểm tra trên brandstorm.loreal.com' : 'đổi hạn nộp'}</span>
              <input type="date" id="deadline" value={deadline ?? ''} onChange={(e) => actions.setDeadline(e.target.value || null)}
                className="border-0 border-b border-ink-soft bg-transparent px-0 py-1 font-mono text-13 text-ink" />
            </label>
          </div>
        </div>
      </header>

      <CloudBand className="-my-14 h-12 w-full" />

      {/* map */}
      <section className="flex flex-col gap-10">
        <div className="grid gap-6 md:grid-cols-[40px_minmax(0,1fr)_auto] md:items-end">
          <VerticalLabel>01 · Bản đồ</VerticalLabel>
          <h2 className="font-display text-40 italic tracking-tightish md:text-64">14 trạm đến Paris</h2>
          <MarginNote side="left" length={40} className="hidden md:inline-flex">Bấm vào tem để mở tuần · cuộn ngang</MarginNote>
        </div>
        <JourneyMap tasks={tasks} />
      </section>

      {/* this week */}
      <section id="tuan-nay" className="flex scroll-mt-10 flex-col gap-10">
        <div className="grid gap-6 md:grid-cols-[40px_minmax(0,1fr)_auto] md:items-end">
          <VerticalLabel>02 · {cur.label}</VerticalLabel>
          <div className="flex flex-col gap-2">
            <h2 className="font-display text-40 italic tracking-tightish md:text-64">Tuần này</h2>
            <span className="label">{cur.phase} · {fmt(cur.start)}{cur.end ? ` – ${fmt(cur.end)}` : ''}</span>
          </div>
          {cur.output && (
            <span className="flex max-w-[34ch] flex-col gap-1 md:text-right">
              <span className="label">Đầu ra của giai đoạn</span>
              <span className="font-read text-20 italic leading-snug">{cur.output}</span>
            </span>
          )}
        </div>
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {members.map((m) => <MemberColumn key={m.id} m={m} tasks={weekTasks} />)}
        </div>
        <a href={`#${cur.id}`} className="label w-fit text-ink underline decoration-paper-edge underline-offset-4 hover:decoration-ink">Mở trang {cur.label.toLowerCase()} →</a>
      </section>

      <footer className="flex flex-col items-center gap-4">
        <Mountains className="w-full max-w-[520px] opacity-60" />
        <span className="label text-center">Dữ liệu đang lưu trên máy này · bước 3 sẽ nối Supabase để cả team dùng chung</span>
      </footer>
    </div>
  )
}
