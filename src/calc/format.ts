const cache = new Map<number, Intl.NumberFormat>()

/** จัดรูปแบบตัวเลขแบบ th-TH ทศนิยมไม่เกิน d ตำแหน่ง */
export function fmt(n: number, d = 2): string {
  let f = cache.get(d)
  if (!f) {
    f = new Intl.NumberFormat('th-TH', { maximumFractionDigits: d })
    cache.set(d, f)
  }
  return f.format(Number.isFinite(n) ? n : 0)
}

export function money(n: number): string {
  return fmt(Math.round(n), 0)
}

/** ตัวคูณเผื่อเสีย 7% → "1.07" */
export function mult(pct: number): string {
  return (1 + pct / 100).toFixed(2)
}
