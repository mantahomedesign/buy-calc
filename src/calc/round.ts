const EPS = 1e-9

/** ปัดขึ้นเป็นจำนวนเต็ม กันเลขทศนิยมคลาดเล็กน้อย (เช่น 3.0000000001 → 3) */
export function ceilUnits(x: number): number {
  if (!(x > EPS)) return 0
  return Math.ceil(x - 1e-7)
}

/** ปัดขึ้นทีละ step เช่น ceilStep(3.686, 0.05) = 3.7 */
export function ceilStep(x: number, step: number): number {
  if (!(x > EPS)) return 0
  if (!(step > 0)) return x
  return round(Math.ceil(x / step - 1e-7) * step, 6)
}

export function round(x: number, d = 2): number {
  const f = 10 ** d
  return Math.round(x * f) / f
}

export interface Bar {
  pieces: number[]
  used: number
}

export interface CutPlan {
  full: number // เส้นเต็มที่ใช้ต่อในแนวยาว
  bars: Bar[]
  total: number
  offcut: number
}

/**
 * จัดแผนตัดเหล็กเส้น (first-fit decreasing)
 * ชิ้นที่ยาวกว่าเส้นจะใช้เส้นเต็มต่อกัน แล้วเอาเศษที่เหลือไปจัดรวม
 */
export function packBars(pieces: number[], stock: number, kerf: number): CutPlan {
  let full = 0
  const ps: number[] = []
  for (const p of pieces) {
    if (!(p > 0.001)) continue
    if (p > stock + EPS) {
      const k = Math.floor(p / stock + EPS)
      full += k
      const rem = round(p - k * stock, 6)
      if (rem > 0.001) ps.push(rem)
    } else ps.push(p)
  }
  ps.sort((a, b) => b - a)
  const bars: Bar[] = []
  for (const p of ps) {
    let bar = bars.find((b) => b.used + p + (b.pieces.length ? kerf : 0) <= stock + EPS)
    if (!bar) {
      bar = { pieces: [], used: 0 }
      bars.push(bar)
    }
    bar.used += p + (bar.pieces.length ? kerf : 0)
    bar.pieces.push(p)
  }
  const offcut = bars.reduce((a, b) => a + (stock - b.used), 0)
  return { full, bars, total: full + bars.length, offcut: round(offcut, 3) }
}

export interface SplitBuy {
  big: number
  small: number
  cost: number
  alt?: { big: number; small: number; cost: number }
}

/**
 * แบ่งซื้อแบบถังใหญ่ + หน่วยเล็ก ให้ราคารวมต่ำสุด
 * need = ปริมาณดิบ (เช่น แกลลอน), smallSize = ขนาดหน่วยเล็ก, bigSize = ขนาดถังใหญ่ (หน่วยเดียวกัน)
 */
export function splitPack(need: number, smallSize: number, bigSize: number, pSmall: number, pBig: number): SplitBuy {
  if (!(need > EPS)) return { big: 0, small: 0, cost: 0 }
  const maxBig = ceilUnits(need / bigSize)
  let best: SplitBuy | null = null
  const options: SplitBuy[] = []
  for (let big = 0; big <= maxBig; big++) {
    const small = ceilUnits((need - big * bigSize) / smallSize)
    const cost = big * pBig + small * pSmall
    options.push({ big, small, cost })
  }
  for (const o of options) {
    if (!best || o.cost < best.cost - EPS || (Math.abs(o.cost - best.cost) < EPS && o.big * bigSize + o.small * smallSize < best.big * bigSize + best.small * smallSize)) best = o
  }
  // ทางเลือกที่ตัดสินใจเทียบ: ซื้อหน่วยเล็กให้น้อยที่สุดตามถังเต็มที่ใช้ได้
  const base = options[Math.floor(need / bigSize + EPS)] ?? options[0]
  const out = { ...best! }
  if (base && (base.big !== out.big || base.small !== out.small)) out.alt = base
  return out
}
