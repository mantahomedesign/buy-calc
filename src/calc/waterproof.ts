import type { TopicCalc } from './ctx'
import { A, line, num } from './ctx'
import { fmt, mult } from './format'

/** กันซึม: กก. = อัตราใช้ × พื้นที่ × เผื่อ × เที่ยว แล้วแบ่งซื้อถังใหญ่/ถังเล็ก */
export const waterproof: TopicCalc = (c) => {
  const w = c.r.waterproof
  if (!(c.A > 0)) return []
  const coats = num(c.opts.coats, w.coats)
  const kg = num(c.opts.kgPerM2, w.kgPerM2)
  const bath = c.topic === 'wpBath'
  const out = []
  if (bath) {
    // ห้องน้ำใช้ซีเมนต์กันซึม (แบบเดียวกับใต้กระเบื้อง)
    const t = c.r.tile
    out.push(
      line(c, 'wetproof-cement', `${A(c)} × ${mult(c.waste)} × ${fmt(kg)} กก. × ${fmt(coats, 0)} เที่ยว`, c.A * (1 + c.waste / 100) * kg * coats, 'กก.', t.wetproofPailKg, {
        split: { bigMat: 'wetproof-cement-b', bigSize: t.wetproofBigKg },
      }),
    )
  } else {
    out.push(
      line(c, 'wp-4', `${A(c)} × ${mult(c.waste)} × ${fmt(kg)} กก. × ${fmt(coats, 0)} เที่ยว`, c.A * (1 + c.waste / 100) * kg * coats, 'กก.', w.smallPailKg, {
        split: { bigMat: 'wp-20', bigSize: w.bigPailKg },
      }),
    )
  }
  if (c.opts.mesh !== false) out.push(line(c, 'wp-mesh', `${A(c)} × ${mult(w.meshLap)}`, c.A * (1 + w.meshLap / 100), 'ตร.ม.', w.meshRollM2))
  return out
}
