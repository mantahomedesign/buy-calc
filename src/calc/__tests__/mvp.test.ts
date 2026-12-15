import { describe, expect, it } from 'vitest'
import { entry, find, m2, rows, wl } from './helpers'
import { lineText } from '../lineText'
import { total } from '../merge'

describe('ปูกระเบื้องพื้น', () => {
  it('25 ตร.ม. 60×60 เผื่อ 10% → 25 × 1.10 ÷ 1.44 = 19.1 → 20 กล่อง', () => {
    const r = find(rows(entry('tileFloor', 'dry', [m2(25)], { size: '60' }, 10)), 'tile-60')
    expect(r.buy).toBe(20)
    expect(r.unit).toBe('กล่อง')
    expect(r.formula).toContain('25 ตร.ม. × 1.10')
    expect(r.formula).toContain('÷ 1.44')
    expect(r.formula).toContain('→ 20 กล่อง')
  })
  it('เผื่อเสียตั้งต้น ปูตรงภายในบ้าน 7%: 20 ตร.ม. × 1.07 ÷ 1.44 = 14.86 → 15 กล่อง', () => {
    expect(find(rows(entry('tileFloor', 'dry', [wl(4, 5)])), 'tile-60').buy).toBe(15)
  })
  it('ปูทแยง 15%: 20 × 1.15 ÷ 1.44 = 15.97 → 16 กล่อง', () => {
    expect(find(rows(entry('tileFloor', 'dry', [m2(20)], { pattern: 'diagonal' })), 'tile-60').buy).toBe(16)
  })
  it('กาวซีเมนต์ 20 ตร.ม. × 5 กก. = 100 กก. ÷ 20 = 5 ถุง • ยาแนว 20 × 0.25 = 5 ถุง', () => {
    const rs = rows(entry('tileFloor', 'dry', [m2(20)]))
    expect(find(rs, 'tile-adhesive').buy).toBe(5)
    expect(find(rs, 'grout').buy).toBe(5)
  })
  it('พื้นที่เปียก: เพิ่มกันซึมใต้กระเบื้องและยาแนวกันเชื้อรา เผื่อเสีย 7+3=10%', () => {
    const rs = rows(entry('tileFloor', 'wet', [m2(6)], { size: '30' }))
    // 6 × 1.10 ÷ 0.99 = 6.67 → 7 กล่อง
    expect(find(rs, 'tile-30').buy).toBe(7)
    expect(find(rs, 'grout-am').buy).toBe(2) // 1.5 กก.
    // 6 × 1.5 × 2 = 18 กก.: ถังเล็ก 5 ถัง = 2,250 แพงกว่าถังใหญ่ 20 กก. 1 ถัง = 1,900
    expect(find(rs, 'wetproof-cement-b').buy).toBe(1)
    expect(rs.find((x) => x.mat === 'wetproof-cement')).toBeUndefined()
  })
  it('รวมหลายก้อน: ห้อง 3×4 + ห้อง 2×2.5 = 17 ตร.ม.', () => {
    const rs = rows(entry('tileFloor', 'dry', [wl(3, 4), wl(2, 2.5)], {}, 0))
    // 17 ÷ 1.44 = 11.8 → 12
    expect(find(rs, 'tile-60').buy).toBe(12)
  })
})

describe('ทาสี', () => {
  it('60 ตร.ม. 2 เที่ยว ไม่เผื่อ: 60 × 2 ÷ 35 = 3.43 → 4 แกลลอน', () => {
    const rs = rows(entry('paintInt', 'dry', [m2(60)], { primer: false }, 0))
    const r = find(rs, 'paint-int')
    expect(r.buy).toBe(4)
    expect(r.unit).toBe('แกลลอน')
  })
  it('รองพื้นคิดแยก 1 เที่ยว: 60 ÷ 30 = 2 แกลลอน', () => {
    expect(find(rows(entry('paintInt', 'dry', [m2(60)], {}, 0)), 'primer-int').buy).toBe(2)
  })
  it('ผนังยาว × สูง หักประตูหน้าต่าง: 10 × 2.7 − 1.89 − 1.2 = 23.91 ตร.ม.', () => {
    const rs = rows(entry('paintInt', 'dry', [{ id: 'w', mode: 'wall', w: 10, h: 2.7, doors: 1, windows: 1 }], { primer: false, coats: 1 }, 0))
    // 23.91 ÷ 35 = 0.68 → 1
    expect(find(rs, 'paint-int').buy).toBe(1)
    expect(find(rs, 'paint-int').formula).toContain('23.91')
  })
  it('ต้องใช้ 10 แกลลอน: 2 ถัง (5,800) ถูกกว่า 1 ถัง + 5 แกลลอน (6,150)', () => {
    // 166.25 × 2 ÷ 35 = 9.5 → 10
    const rs = rows(entry('paintInt', 'dry', [m2(166.25)], { primer: false }, 0))
    const b = find(rs, 'paint-int-b')
    expect(b.buy).toBe(2)
    expect(rs.find((x) => x.mat === 'paint-int')).toBeUndefined()
    expect(b.formula).toContain('ถูกกว่า')
  })
  it('ภายนอกใช้สีภายนอก ห้องน้ำใช้สีกันเชื้อรา', () => {
    expect(() => find(rows(entry('paintExt', 'outdoor', [m2(30)])), 'paint-ext')).not.toThrow()
    expect(() => find(rows(entry('paintInt', 'wet', [m2(10)])), 'paint-am')).not.toThrow()
  })
})

describe('หลังคาเมทัลชีท', () => {
  const e = () => entry('roofMetal', 'roof', [wl(8, 3.536, 'roof')])
  it('กว้าง 8 ÷ 0.76 = 10.5 → 11 แผ่น ยาว 3.536 + 0.15 = 3.686 → 3.70 ม.', () => {
    const r = find(rows(e()), 'sheet-metal')
    expect(r.buy).toBe(11)
    expect(r.name).toContain('ยาว 3.70 ม.')
    expect(r.unitPrice).toBeCloseTo(184 * 3.7, 2)
  })
  it('แป: (ceil(3.536 ÷ 1) + 1 = 5 แถว) × 8 ม. × 1.05 = 42 ม. ÷ 6 = 7 เส้น', () => {
    expect(find(rows(e()), 'purlin').buy).toBe(7)
  })
  it('ครอบผนัง 8 ม.: (8 − 0.10) ÷ 3.00 = 2.63 → 3 ชิ้น • ครอบข้าง 7.07 ม. → 3 ชิ้น', () => {
    const rs = rows(e())
    expect(find(rs, 'flash-wall').buy).toBe(3)
    expect(find(rs, 'flash-side').buy).toBe(3)
  })
  it('สกรู: 28.29 ตร.ม. × 4.5 × 1.1 = 140 + ครอบ 15.07 ม. × 3.5 × 1.1 = 58 → 198 ตัว → 2 ถุง', () => {
    expect(find(rows(e()), 'roof-screw').buy).toBe(2)
  })
  it('สองผืนยาวเท่ากัน รวมแผ่นเป็นบรรทัดเดียว ปัดแยกต่อผืน', () => {
    const rs = rows(entry('roofMetal', 'roof', [wl(4, 3.536, 'roof'), wl(4, 3.536, 'roof')]))
    // ผืนละ ceil(4/0.76)=6 → 12 แผ่น (ไม่ใช่ ceil(8/0.76)=11)
    expect(find(rs, 'sheet-metal').buy).toBe(12)
  })
})

describe('ใบซื้อของรวม', () => {
  it('วัสดุเดียวกันจากหลายหัวข้อรวมเป็นบรรทัดเดียว (กาวซีเมนต์ พื้น + ผนัง)', () => {
    const rs = rows(entry('tileFloor', 'dry', [m2(10)]), entry('tileWall', 'dry', [m2(10)]))
    // 10 × 5 + 10 × 4 = 90 กก. ÷ 20 = 4.5 → 5 ถุง (ถ้าแยกจะได้ 3 + 2 = 5 เช่นกัน แต่ต้องเป็นบรรทัดเดียว)
    const ad = rs.filter((x) => x.mat === 'tile-adhesive')
    expect(ad).toHaveLength(1)
    expect(ad[0].buy).toBe(5)
    expect(ad[0].topics).toEqual(['tileFloor', 'tileWall'])
  })
  it('ข้อความ LINE มีชื่องาน รายการ จำนวน และยอดรวม', () => {
    const rs = rows(entry('tileFloor', 'dry', [m2(25)], { size: '60' }, 10))
    const t = lineText({ name: 'บ้านคุณสมชาย', date: new Date(2026, 11, 15), topics: ['ปูกระเบื้องพื้น'], rows: rs, total: total(rs) })
    expect(t).toContain('บ้านคุณสมชาย')
    expect(t).toContain('กระเบื้อง 60×60 ซม. — 20 กล่อง')
    expect(t).toMatch(/ยอดรวมประมาณ [\d,]+ บาท/)
  })
})
