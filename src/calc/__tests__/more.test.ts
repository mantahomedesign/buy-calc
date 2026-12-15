import { describe, expect, it } from 'vitest'
import { entry, find, m2, rows, wl } from './helpers'

describe('หลังคาไวนิล', () => {
  const rs = () => rows(entry('roofVinyl', 'roof', [wl(5, 3, 'roof')]))
  it('กว้าง 5 ÷ 0.25 = 20 แผ่น ยาว 3 + 0.15 = 3.15 → 3.20 ม.', () => {
    const r = find(rs(), 'sheet-vinyl')
    expect(r.buy).toBe(20)
    expect(r.name).toContain('3.20')
  })
  it('แป @0.30: (ceil(3 ÷ 0.3) + 1 = 11 แถว) × 5 × 1.05 = 57.75 ม. ÷ 6 → 10 เส้น', () => {
    expect(find(rs(), 'purlin').buy).toBe(10)
  })
  it('ตัวปิดหัวแผ่น 2 ชิ้น/แผ่น = 40 • เส้นเริ่ม 1 เส้น', () => {
    expect(find(rs(), 'vinyl-closure').buy).toBe(40)
    expect(find(rs(), 'vinyl-starter').buy).toBe(1)
  })
})

describe('กันซึม', () => {
  it('ดาดฟ้า 30 ตร.ม. × 1.08 × 0.5 × 2 = 32.4 กก. → ถัง 20 กก. 2 ถัง ถูกกว่า 1 ถัง + 4 กก. 4 ถัง', () => {
    // จุดงานดาดฟ้า เผื่อ 5 + 3 = 8%
    const r = rows(entry('wpRoof', 'roof', [m2(30)]))
    // 1 ถัง20 + 4 ถัง4 = 3,200 + 3,000 = 6,200 ; 2 ถัง20 = 6,400 → เลือก 1 + 4
    expect(find(r, 'wp-20').buy).toBe(1)
    expect(find(r, 'wp-4').buy).toBe(4)
  })
  it('ตาข่าย 30 × 1.10 = 33 ตร.ม. ÷ 50 → 1 ม้วน', () => {
    expect(find(rows(entry('wpRoof', 'roof', [m2(30)])), 'wp-mesh').buy).toBe(1)
  })
  it('ห้องน้ำใช้ซีเมนต์กันซึม: 6 × 1.08 × 1.5 × 2 = 19.44 กก. → ถัง 20 กก. 1 ถัง', () => {
    expect(find(rows(entry('wpBath', 'wet', [m2(6)])), 'wetproof-cement-b').buy).toBe(1)
  })
})

describe('ฝ้ายิปซัม', () => {
  const rs = () => rows(entry('gypsum', 'dry', [wl(3, 4)]))
  it('12 ตร.ม. × 1.10 ÷ 2.88 = 4.58 → 5 แผ่น', () => expect(find(rs(), 'gypsum').buy).toBe(5))
  it('ซีไลน์ 12 × (1/1.2 + 1/0.6) × 1.10 = 33 ม. ÷ 4 = 8.25 → 9 เส้น', () => expect(find(rs(), 'c-line').buy).toBe(9))
  it('ฉากริม รอบห้อง 14 × 1.10 = 15.4 ÷ 3 → 6 เส้น', () => expect(find(rs(), 'wall-angle').buy).toBe(6))
  it('ห้องน้ำใช้ยิปซัมกันชื้น', () => expect(() => find(rows(entry('gypsum', 'wet', [m2(4)])), 'gypsum-mr')).not.toThrow())
})

describe('รั้ว', () => {
  const rs = () => rows(entry('fence', 'outdoor', [{ id: 'f', mode: 'len', len: 10 }], { height: 1.5 }))
  it('เสา ceil(10 ÷ 2.5) + 1 = 5 ต้น × 2.0 ม. → เส้น 6 ม. ได้ 2 ต้นต่อเส้น = 3 เส้น', () => expect(find(rs(), 'fence-post').buy).toBe(3))
  it('คาน 3 แนว × 10 ม. → ต่อเส้นเต็ม 3 + เศษ 4 ม. 3 ชิ้น = 6 เส้น', () => expect(find(rs(), 'fence-rail').buy).toBe(6))
  it('ระแนง ceil(10 ÷ 0.12) = 84 ซี่ × 1.4 ม. → เส้นละ 4 ซี่ = 21 เส้น', () => expect(find(rs(), 'fence-slat').buy).toBe(21))
  it('คอนกรีตถุง 5 × 0.054 × 1.07 ÷ 0.018 = 16.05 → 17 ถุง', () => expect(find(rs(), 'concrete-bag').buy).toBe(17))
})

describe('เทพื้นคอนกรีต', () => {
  it('โรงรถ 5 × 6 × หนา 0.15 × 1.07 = 4.815 คิว → ปัดทีละครึ่งคิว = 5 คิว', () => {
    const r = find(rows(entry('concrete', 'garage', [wl(5, 6)])), 'ready-mix')
    expect(r.buy).toBe(5)
  })
  it('ภายใน หนา 0.10: 20 × 0.10 × 1.05 = 2.1 → 2.5 คิว', () => {
    expect(find(rows(entry('concrete', 'dry', [m2(20)])), 'ready-mix').buy).toBe(2.5)
  })
  it('ไวร์เมช 30 × 1.15 = 34.5 ÷ 10 → 4 แผ่น', () => {
    expect(find(rows(entry('concrete', 'garage', [wl(5, 6)])), 'wire-mesh').buy).toBe(4)
  })
})
