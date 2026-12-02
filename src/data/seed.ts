/** Seed data from the 12-week plan (prompt section 2). */
export type MemberId = 'm1' | 'm2' | 'm3'
export type Tone = 'indigo' | 'cinnabar' | 'willow'
export type Member = { id: MemberId; name: string; seal: string; role: string; tone: Tone }
export type Art = 'scroll' | 'lotus' | 'lantern' | 'abacus' | 'plum' | 'fan' | 'kite' | 'mountains' | 'submit'
export type Station = {
  id: string; kind: 'week' | 'tet' | 'submit'; label: string; number?: number
  phase: string; start: string; end: string | null; art: Art; output?: string
}
export type Status = 'todo' | 'doing' | 'done'
export type Task = { id: string; station: string; title: string; owners: (MemberId | 'all')[]; due: string; status: Status; note?: string; link?: string }

export const members: Member[] = [
  { id: 'm1', name: 'Thành viên 1', seal: '察', role: 'Insight & Product', tone: 'indigo' },
  { id: 'm2', name: 'Thành viên 2', seal: '謀', role: 'Strategy & Storyline', tone: 'cinnabar' },
  { id: 'm3', name: 'Thành viên 3', seal: '算', role: 'Business & Numbers', tone: 'willow' },
]

const P = {
  base: { phase: 'Nền tảng & đăng ký', art: 'scroll' as Art, output: 'Hạn nộp chính xác, bảng 5 brand, một trang "giám khảo muốn gì".' },
  insight: { phase: 'Đào insight', art: 'lotus' as Art, output: 'Số liệu khảo sát, 15 ghi chú phỏng vấn, 1 câu insight đã chốt.' },
  idea: { phase: 'Ý tưởng & chọn lọc', art: 'lantern' as Art, output: 'Một trang concept: tên, insight, giải pháp, brand, vai trò của AI.' },
  build: { phase: 'Xây giải pháp', art: 'abacus' as Art, output: 'Prototype nhìn thấy được, trang số liệu kinh doanh, trang rủi ro.' },
  pitch: { phase: '3 slide & video 3 phút', art: 'fan' as Art, output: 'Bản nháp v1 ngày 22/02, bản chốt v2 ngày 28/02.' },
  final: { phase: 'Kiểm tra & nộp sớm', art: 'kite' as Art, output: 'Nộp trước hạn ít nhất 3 ngày.' },
}

const w = (n: number, start: string, end: string, p: (typeof P)[keyof typeof P]): Station =>
  ({ id: `tuan-${String(n).padStart(2, '0')}`, kind: 'week', label: `Tuần ${String(n).padStart(2, '0')}`, number: n, start, end, ...p })

export const stations: Station[] = [
  w(1, '2026-12-02', '2026-12-08', P.base), w(2, '2026-12-09', '2026-12-15', P.base),
  w(3, '2026-12-16', '2026-12-22', P.insight), w(4, '2026-12-23', '2026-12-29', P.insight), w(5, '2026-12-30', '2027-01-05', P.insight),
  w(6, '2027-01-06', '2027-01-12', P.idea), w(7, '2027-01-13', '2027-01-19', P.idea),
  w(8, '2027-01-20', '2027-01-26', P.build), w(9, '2027-01-27', '2027-02-02', P.build),
  { id: 'nghi-tet', kind: 'tet', label: 'Nghỉ Tết', phase: 'Nghỉ, việc nhẹ không bắt buộc', start: '2027-02-03', end: '2027-02-14', art: 'plum', output: 'Hỏi thử concept với 3–5 người thân.' },
  w(10, '2027-02-15', '2027-02-21', P.pitch), w(11, '2027-02-22', '2027-02-28', P.pitch),
  w(12, '2027-03-01', '2027-03-07', P.final),
  { id: 'nop-bai', kind: 'submit', label: 'Nộp bài', phase: 'Hạn nộp vòng 1', start: '2027-03-08', end: null, art: 'submit' },
]

let i = 0
const t = (station: string, title: string, owners: Task['owners'], due: string, status: Status = 'todo'): Task =>
  ({ id: `t${++i}`, station, title, owners, due, status })

export const seedTasks: Task[] = [
  t('tuan-01', 'Đăng ký team trên brandstorm.loreal.com, ghi lại hạn nộp chính xác của Việt Nam', ['all'], '2026-12-04'),
  t('tuan-01', 'Đọc Mission Document 2027 ba lần, gạch chân từ khóa và tiêu chí chấm', ['all'], '2026-12-06'),
  t('tuan-01', 'Đọc thể lệ về xung đột lợi ích với việc từng collab quảng cáo cho L\'Oréal', ['m1'], '2026-12-07'),
  t('tuan-01', 'Lập bảng 5 brand Dermatological Beauty: định vị, khách hàng, công nghệ đã có', ['m3'], '2026-12-08'),
  t('tuan-02', 'Học hết các module trên nền tảng Brandstorm', ['all'], '2026-12-13'),
  t('tuan-02', 'Xem video đội vô địch 2025–2026, mỗi người ghi 3 lý do họ thắng', ['all'], '2026-12-14'),
  t('tuan-02', 'Viết một trang "giám khảo muốn gì" từ đề và video', ['m2'], '2026-12-15'),
  t('tuan-03', 'Desk research: báo cáo da liễu và skincare Việt Nam', ['m3'], '2026-12-20'),
  t('tuan-03', 'Đăng 1–2 video hoặc poll TikTok kèm link khảo sát (mục tiêu 200+ phản hồi)', ['m1'], '2026-12-21'),
  t('tuan-03', 'Soạn bộ câu hỏi phỏng vấn sâu, hỏi hành vi chứ không hỏi ý tưởng', ['m2'], '2026-12-22'),
  t('tuan-04', 'Lọc bình luận TikTok, group skincare, Reddit để tìm nỗi đau lặp lại', ['m1'], '2026-12-27'),
  t('tuan-04', 'Phỏng vấn sâu 15 người, chia đều 3 bạn', ['all'], '2026-12-29'),
  t('tuan-04', 'Nhắn xin phỏng vấn 2–3 dược sĩ hoặc bác sĩ da liễu', ['m2'], '2026-12-28'),
  t('tuan-05', 'Tổng hợp số liệu khảo sát thành bảng và biểu đồ', ['m3'], '2027-01-03'),
  t('tuan-05', 'Chốt 1 câu insight: "[Ai] muốn [gì], nhưng [rào cản], vì [lý do]"', ['m2'], '2027-01-05'),
  t('tuan-06', 'Buổi brainstorm 2 giờ, mỗi người 15 ý tưởng', ['all'], '2027-01-08'),
  t('tuan-06', 'Kiểm tra từng ý tưởng xem L\'Oréal hoặc đối thủ đã làm chưa', ['m1'], '2027-01-11'),
  t('tuan-06', 'Chấm điểm: mới · khả thi · tác động · khớp brand · AI; giữ lại 3', ['all'], '2027-01-12'),
  t('tuan-07', 'Test 3 ý tưởng với 10 người bằng mô tả và ảnh AI', ['m1'], '2027-01-17'),
  t('tuan-07', 'Chốt 1 ý tưởng và 1 brand, viết vì sao chỉ brand này làm được', ['m3'], '2027-01-19'),
  t('tuan-08', 'Vẽ user journey trước và sau, cùng flow sản phẩm', ['m1'], '2027-01-24'),
  t('tuan-08', 'Business model canvas, giá, kênh bán', ['m3'], '2027-01-26'),
  t('tuan-08', '3 rủi ro lớn nhất và cách xử lý', ['m2'], '2027-01-26'),
  t('tuan-09', 'Làm prototype: mockup, ảnh sản phẩm AI, demo bấm được', ['m1'], '2027-02-01'),
  t('tuan-09', 'P&L 3 năm, 3 KPI, go-to-market', ['m3'], '2027-02-02'),
  t('tuan-09', 'Mô tả công nghệ: dữ liệu, mô hình AI, vai trò NVIDIA, bác sĩ', ['m1', 'm3'], '2027-02-02'),
  t('nghi-tet', 'Hỏi thử concept với 3–5 người thân, ghi lại phản ứng', ['all'], '2027-02-14'),
  t('tuan-10', 'Storyline 3 slide trên một tờ giấy', ['m2'], '2027-02-17'),
  t('tuan-10', 'Kịch bản video 3 phút, 15 giây đầu là hook', ['m2'], '2027-02-19'),
  t('tuan-10', 'Thiết kế 3 slide v1', ['m1', 'm2'], '2027-02-21'),
  t('tuan-11', 'Quay và dựng video, phụ đề tiếng Anh', ['m1'], '2027-02-26'),
  t('tuan-11', 'Luyện lời thoại tiếng Anh, mỗi người 10 lần', ['all'], '2027-02-25'),
  t('tuan-11', 'Xin góp ý từ 3 người ngoài team', ['all'], '2027-02-28'),
  t('tuan-12', 'Đối chiếu lần cuối với Mission Document', ['m2'], '2027-03-03'),
  t('tuan-12', 'Kiểm tra mọi con số đều có nguồn', ['m3'], '2027-03-03'),
  t('tuan-12', 'Nộp bài trước hạn ít nhất 3 ngày', ['all'], '2027-03-05'),
]
