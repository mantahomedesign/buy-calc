import { describe, expect, it } from 'vitest'
import { ceilStep, ceilUnits, packBars, splitPack } from '../round'

describe('ปัดขึ้น', () => {
  it('ปัดเป็นจำนวนเต็ม ไม่ปัดเลขที่ลงตัวพอดี', () => {
    expect(ceilUnits(19.097)).toBe(20)
    expect(ceilUnits(3)).toBe(3)
    expect(ceilUnits(0.1 + 0.2 + 2.7)).toBe(3) // 3.0000000000000004
    expect(ceilUnits(0)).toBe(0)
  })
  it('ปัดทีละ step', () => {
    expect(ceilStep(3.686, 0.05)).toBe(3.7)
    expect(ceilStep(1.05, 0.5)).toBe(1.5)
    expect(ceilStep(1.5, 0.5)).toBe(1.5)
  })
})

describe('แผนตัดเหล็กเส้น 6 ม.', () => {
  it('ชิ้น 2.9 × 4 ได้ 2 เส้น (เส้นละ 2 ชิ้น)', () => {
    const p = packBars([2.9, 2.9, 2.9, 2.9], 6, 0.005)
    expect(p.total).toBe(2)
  })
  it('ชิ้น 3.0 × 2 กินใบตัดแล้วไม่พอ 1 เส้น', () => {
    expect(packBars([3, 3], 6, 0.005).total).toBe(2)
  })
  it('แนวยาว 20 ม. = เส้นเต็ม 3 + เศษ 2 ม. รวม 4 เส้น', () => {
    const p = packBars([20], 6, 0.005)
    expect(p.full).toBe(3)
    expect(p.total).toBe(4)
  })
})

describe('แบ่งซื้อถังใหญ่ + หน่วยเล็ก', () => {
  it('9 แกลลอน: 2 ถัง (6,600) ถูกกว่า 1 ถัง + 4 แกลลอน (6,300)? เลือกที่ถูกกว่า', () => {
    // ถัง 3,300 แกลลอน 750 → 1 ถัง + 4 แกลลอน = 6,300 ; 2 ถัง = 6,600
    const s = splitPack(9, 1, 5, 750, 3300)
    expect([s.big, s.small]).toEqual([1, 4])
    // ถัง 2,900 แกลลอน 750 → 1 ถัง + 4 = 5,900 ; 2 ถัง = 5,800
    const t = splitPack(9, 1, 5, 750, 2900)
    expect([t.big, t.small]).toEqual([2, 0])
    expect(t.alt).toEqual({ big: 1, small: 4, cost: 5900 })
  })
  it('4 แกลลอน ถูกกว่าซื้อถัง', () => {
    const s = splitPack(3.43, 1, 5, 650, 2900)
    expect([s.big, s.small]).toEqual([0, 4])
  })
})
