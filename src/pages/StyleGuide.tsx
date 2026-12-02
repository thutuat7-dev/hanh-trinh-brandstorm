import { useState, type ReactNode } from 'react'
import { InkFrame } from '../components/InkFrame'
import { Seal } from '../components/Seal'
import { Stamp } from '../components/Stamp'
import { InkPath, pathThrough } from '../components/InkPath'
import { HandCheckbox } from '../components/HandCheckbox'
import { InkStrike } from '../components/InkStrike'
import { MarginNote } from '../components/MarginNote'
import { VerticalLabel } from '../components/VerticalLabel'
import { GhostTitle } from '../components/GhostTitle'
import { CloudBand, Lotus, Mountains, ObjectIcon, PlumBranch, SunInCloud, Travellers } from '../components/Watercolor'

const swatches = [
  ['paper', 'Giấy dó', '#F2ECDF', 'nền chính'], ['paper-deep', 'Giấy ngả', '#E7DECB', 'nền phụ'], ['paper-edge', 'Viền chỉ', '#D6CBB3', 'đường kẻ'],
  ['ink', 'Mực tàu', '#2A2724', 'chữ chính'], ['ink-soft', 'Mực nhạt', '#5E574E', 'chú thích'], ['indigo', 'Chàm', '#2F4B7C', 'thành viên 1'],
  ['cinnabar', 'Son triện', '#B0392B', 'thành viên 2'], ['willow', 'Lục liễu', '#7E8F5E', 'thành viên 3'], ['lotus', 'Hồng sen', '#E2A9A1', 'highlight'],
  ['ochre', 'Vàng đất', '#D9B566', 'tiến độ'], ['mist', 'Xanh sương', '#AFBCCB', 'núi xa'], ['persimmon', 'Thị', '#C9643B', 'mảng lớn hiếm'],
] as const

function Section({ n, title, note, children }: { n: string; title: string; note: string; children: ReactNode }) {
  return (
    <section className="grid gap-8 md:grid-cols-[48px_1fr]">
      <VerticalLabel>{`${n} · ${note}`}</VerticalLabel>
      <div className="flex min-w-0 flex-col gap-8">
        <h2 className="font-display text-40 italic tracking-tightish md:text-64">{title}</h2>
        {children}
      </div>
    </section>
  )
}

function TaskRowDemo() {
  const [tasks, setTasks] = useState([
    { id: 'd1', t: 'Đăng 1–2 video TikTok kèm link khảo sát (mục tiêu 200+ phản hồi)', who: 'TH', tone: 'indigo' as const, due: '22/12', done: true, tilt: -5 },
    { id: 'd2', t: 'Phỏng vấn sâu 15 người, hỏi về hành vi chứ không hỏi về ý tưởng', who: 'CT', tone: 'cinnabar' as const, due: '29/12', done: false, tilt: 3 },
    { id: 'd3', t: 'Desk research: tỷ lệ bác sĩ da liễu trên dân số Việt Nam', who: 'KB', tone: 'willow' as const, due: '05/01', done: false, tilt: -2 },
  ])
  return (
    <ul className="m-0 list-none divide-y divide-paper-edge border-y border-paper-edge p-0">
      {tasks.map((k) => (
        <li key={k.id} className="grid grid-cols-[24px_1fr_auto] items-center gap-x-4 gap-y-2 py-4 sm:grid-cols-[24px_1fr_auto_auto_64px]">
          <HandCheckbox id={k.id} checked={k.done} label={k.t}
            onChange={(v) => setTasks((s) => s.map((x) => (x.id === k.id ? { ...x, done: v, tilt: Math.round(Math.random() * 12 - 6) } : x)))} />
          <label htmlFor={k.id} className="min-w-0 cursor-pointer leading-[1.5]"><InkStrike on={k.done}>{k.t}</InkStrike></label>
          <Seal text={k.who} size={30} tone={k.tone} tilt={0} carved title={`Phụ trách: ${k.who}`} />
          <span className="label col-start-2 sm:col-start-auto">Hạn {k.due}</span>
          <span className="col-start-3 row-start-1 flex justify-end sm:col-start-auto sm:row-start-auto">
            {k.done && (
              <span className="flex items-center gap-1 animate-[seal_220ms_ease-out]">
                <Seal text="XONG" size={44} tilt={k.tilt} title="Đã xong" />
              </span>
            )}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function StyleGuide({ theme, onTheme }: { theme: 'light' | 'dark'; onTheme: () => void }) {
  const pts = [{ x: 40, y: 120 }, { x: 210, y: 70 }, { x: 380, y: 130 }, { x: 550, y: 60 }, { x: 720, y: 115 }]
  return (
    <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col gap-[120px] px-4 pb-40 pt-10 md:gap-[150px] md:px-20">
      {/* ── hero: the editorial triad (big title + tiny mono column + hand note) */}
      <header className="relative grid min-h-[min(85vh,760px)] gap-10 md:grid-cols-[48px_minmax(0,5fr)_minmax(0,7fr)]">
        <VerticalLabel className="md:self-stretch">Skin Health &amp; Beauty · Be the Pioneers · Style guide</VerticalLabel>
        <div className="relative z-10 flex flex-col justify-center gap-6">
          <span className="label">Bước 1 · Hệ thống thiết kế</span>
          <h1 className="font-display text-64 italic tracking-tightish md:text-96">Sổ hành trình màu nước</h1>
          <p className="max-w-[46ch] font-read text-20 leading-[1.55] text-ink-soft">
            Mọi trang của web sẽ dùng chung những mảnh dưới đây: giấy dó, khung viền đôi, dấu triện, tem thư, đường lộ trình và bộ chữ có dấu tiếng Việt.
          </p>
          <span className="hand-note">con đường hiện ra khi ta bước đi</span>
          <button type="button" onClick={onTheme} className="label mt-2 w-fit border border-ink px-4 py-3 text-ink transition-colors hover:bg-ink hover:text-paper">
            {theme === 'light' ? 'Xem chế độ đêm trăng' : 'Về chế độ ban ngày'}
          </button>
        </div>
        <div className="relative flex min-h-[340px] items-end overflow-hidden md:overflow-visible">
          <GhostTitle text="Brandstorm" className="absolute -right-4 top-4 z-0 hidden md:block [writing-mode:horizontal-tb]" />
          <SunInCloud className="absolute right-[8%] top-[8%] z-[1] w-[34%] min-w-[140px]" />
          <Mountains className="relative z-[2] w-full" />
          <Travellers className="absolute bottom-[22%] left-[38%] z-[3] w-[54px]" />
          <MarginNote side="left" length={48} className="absolute bottom-[34%] left-[50%] z-[3] hidden lg:inline-flex">3 lữ hành · tuần 01 · 02/12</MarginNote>
          <div className="absolute right-0 top-0 z-[4] flex flex-col items-center gap-1">
            <Seal text="志" size={68} tilt={-6} title="Chí: ý chí, mục tiêu" />
            <span className="label">còn ? ngày</span>
          </div>
        </div>
      </header>

      <CloudBand className="-my-16 h-12 w-full" />

      <Section n="01" title="Màu" note="80% giấy và mực">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map(([tok, name, hex, role]) => (
            <div key={tok} className="flex flex-col gap-2">
              <svg viewBox="0 0 100 60" className="h-16 w-full" aria-hidden="true">
                <path d="M6 30 C4 12 26 4 50 6 C78 8 98 14 94 34 C92 52 70 58 46 56 C20 54 8 48 6 30Z" fill={`rgb(var(--${tok}))`}
                  stroke="rgb(var(--paper-edge))" strokeWidth="1" filter="url(#wash-bleed)" />
              </svg>
              <span className="font-display text-20 italic">{name}</span>
              <span className="label">{hex} · {role}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section n="02" title="Chữ" note="tất cả có dấu tiếng Việt">
        <div className="flex flex-col divide-y divide-paper-edge border-y border-paper-edge">
          {[
            ['Display · Playfair Display', <span className="font-display text-64 italic tracking-tightish">Đào insight sâu</span>],
            ['Ghost · Big Shoulders Display', <span className="font-ghost text-96 uppercase text-paper-edge">Tuần 03</span>],
            ['Đọc · Cormorant Garamond', <span className="font-read text-28 italic">"Mình toàn tự mua serum theo video, dùng xong da đỏ rát."</span>],
            ['Thao tác · Be Vietnam Pro', <span className="text-16">Phỏng vấn 15 người, mỗi người 20 phút · ạ ặ ữ ợ Ẩ</span>],
            ['Viết tay · Dancing Script', <span className="font-hand text-28 text-cinnabar">bạn đang ở đây</span>],
            ['Viết tay dễ đọc · Patrick Hand', <span className="font-handplain text-20">Chưa có insight nào, hãy bắt đầu từ cuộc phỏng vấn đầu tiên</span>],
            ['Sổ tay · IBM Plex Mono', <span className="label text-ink">16/12 – 05/01 · giai đoạn 2 · ạ ặ ữ ợ Ẩ</span>],
          ].map(([k, v]) => (
            <div key={k as string} className="grid gap-2 py-5 md:grid-cols-[240px_1fr] md:items-baseline">
              <span className="label">{k}</span>
              <span className="min-w-0 break-words">{v}</span>
            </div>
          ))}
        </div>
        <p className="font-read text-20 text-ink-soft">Thang chữ: 11 · 13 · 16 · 20 · 28 · 40 · 64 · 96 · 200</p>
      </Section>

      <Section n="03" title="Khung và chú thích" note="viền đôi, góc hồi văn">
        <div className="grid gap-10 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <InkFrame inner="p-6 md:p-10 flex flex-col gap-4">
            <span className="label">Đầu ra của giai đoạn</span>
            <p className="font-read text-28 italic leading-[1.3]">Bảng số liệu khảo sát, 15 ghi chú phỏng vấn, 3 câu insight ứng viên rồi chốt 1.</p>
            <span className="hand-note self-end">chốt trước 05/01</span>
          </InkFrame>
          <div className="relative flex min-h-[220px] items-center justify-center">
            <Lotus className="w-40" />
            <MarginNote side="left" className="absolute right-0 top-6">Sen · tuần insight</MarginNote>
            <MarginNote side="right" className="absolute bottom-6 left-0">Lá sen · lớp nền</MarginNote>
          </div>
        </div>
      </Section>

      <Section n="04" title="Dấu triện" note="xong · chữ ký · trạm">
        <div className="flex flex-wrap items-end gap-8">
          <div className="flex flex-col items-center gap-3"><Seal text="XONG" size={64} /><span className="label">Task xong</span></div>
          <div className="flex flex-col items-center gap-3"><Seal text="成" size={64} tilt={4} title="Thành: hoàn thành" /><span className="label">Trạm hoàn tất</span></div>
          <div className="flex flex-col items-center gap-3"><Seal text="TH" size={52} tone="indigo" tilt={-2} /><span className="label">Thành viên 1</span></div>
          <div className="flex flex-col items-center gap-3"><Seal text="CT" size={52} tone="cinnabar" tilt={3} /><span className="label">Thành viên 2</span></div>
          <div className="flex flex-col items-center gap-3"><Seal text="KB" size={52} tone="willow" tilt={-4} /><span className="label">Thành viên 3</span></div>
          <div className="flex flex-col items-center gap-3"><Seal text="行" size={52} carved tilt={2} title="Hành: lên đường" /><span className="label">Khắc âm</span></div>
        </div>
      </Section>

      <Section n="05" title="Tem thư và lộ trình" note="trạm trên bản đồ">
        <div className="overflow-x-auto pb-4">
          <div className="relative w-[780px]">
            <InkPath d={pathThrough(pts)} progress={0.62} width={780} height={180} />
            <div className="mt-[-40px] flex justify-between gap-4 px-0">
              <Stamp value="01" caption="Nền tảng" state="past"><Mountains className="absolute bottom-0 w-[180%] max-w-none" /><span className="absolute right-1 top-1"><Seal text="成" size={30} tilt={8} /></span></Stamp>
              <Stamp value="03" caption="Insight" state="current"><Lotus className="absolute inset-x-2 bottom-0" /></Stamp>
              <div className="relative">
                <Stamp value="Tết" caption="Nghỉ" state="future"><PlumBranch className="absolute left-0 top-6 w-[140%] max-w-none" /></Stamp>
              </div>
              <Stamp value="12" caption="Nộp bài" state="future"><ObjectIcon name="kite" className="absolute inset-4" /></Stamp>
            </div>
            <span className="hand-note absolute left-[205px] top-[24px]">bạn đang ở đây</span>
          </div>
        </div>
      </Section>

      <Section n="06" title="Dòng việc" note="tick, gạch mực, đóng dấu">
        <TaskRowDemo />
        <p className="label">Bấm vào ô vuông để thử. Phím Tab rồi Space cũng tick được.</p>
      </Section>

      <Section n="07" title="Đồ vật minh họa" note="thay icon mặc định">
        <div className="grid grid-cols-3 gap-6 sm:grid-cols-6">
          {([['fan', 'Quạt giấy', 'video'], ['lantern', 'Đèn lồng', 'ý tưởng'], ['teapot', 'Ấm trà', 'họp nhóm'], ['scroll', 'Cuộn thư', 'đọc đề'], ['abacus', 'Bàn tính', 'tài chính'], ['kite', 'Diều', 'nộp bài']] as const).map(([k, n, r]) => (
            <div key={k} className="flex flex-col items-center gap-2 text-center">
              <ObjectIcon name={k} className="h-24 w-20" />
              <span className="font-display text-16 italic">{n}</span>
              <span className="label">{r}</span>
            </div>
          ))}
        </div>
        <p className="font-read text-20 text-ink-soft">Đây là hình tạm vẽ bằng code. Khi có ảnh màu nước thật (Canva hoặc AI), chỉ cần thay file, không phải sửa bố cục.</p>
      </Section>

      <footer className="flex flex-col gap-4">
        <Mountains className="mx-auto w-full max-w-[560px] opacity-60" />
        <span className="label text-center">Hành trình Brandstorm 2027 · bước 1 / 4 · chờ duyệt</span>
      </footer>
    </div>
  )
}
