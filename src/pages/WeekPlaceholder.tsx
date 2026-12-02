import { stations } from '../data/seed'
import { fmt } from '../data/store'
import { VerticalLabel } from '../components/VerticalLabel'

/** Stand-in until step 3 builds the real week page. */
export function WeekPlaceholder({ id }: { id: string }) {
  const s = stations.find((x) => x.id === id)
  return (
    <div className="relative z-10 mx-auto grid max-w-[1000px] gap-8 px-4 py-20 md:grid-cols-[40px_1fr] md:px-16">
      <VerticalLabel>{s ? `${s.label} · ${s.phase}` : 'Không tìm thấy'}</VerticalLabel>
      <div className="flex flex-col gap-6">
        <span className="label">{s ? `${fmt(s.start)}${s.end ? ` – ${fmt(s.end)}` : ''}` : ''}</span>
        <h1 className="font-display text-64 italic tracking-tightish md:text-96">{s?.label ?? 'Trạm không có'}</h1>
        <p className="max-w-[50ch] font-read text-20 text-ink-soft">Trang tuần với danh sách việc đầy đủ sẽ được dựng ở bước 3.</p>
        <a href="#" className="label w-fit border border-ink px-4 py-3 text-ink no-underline hover:bg-ink hover:text-paper">← Về bản đồ</a>
      </div>
    </div>
  )
}
