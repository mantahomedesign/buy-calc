import type { TopicCalc } from './ctx'
import { A, line, num } from './ctx'
import { fmt, mult } from './format'
import { isExterior } from '../data/sites'

/** ทาสี: แกลลอน = พื้นที่ × เผื่อ × เที่ยว ÷ ตร.ม.ต่อแกลลอนต่อเที่ยว แล้วแบ่งซื้อถัง 5 แกลลอน + แกลลอนย่อย */
export const paint: TopicCalc = (c) => {
  const p = c.r.paint
  if (!(c.A > 0)) return []
  const ext = c.topic === 'paintExt' || isExterior(c.site)
  const top = c.site === 'wet' ? 'paint-am' : ext ? 'paint-ext' : 'paint-int'
  const primer = ext ? 'primer-ext' : 'primer-int'
  const coats = num(c.opts.coats, p.coats)
  const area = c.A * (1 + c.waste / 100)
  const out = []
  if (c.opts.primer !== false && p.primerCoats > 0) {
    out.push(
      line(c, primer, `${A(c)} × ${mult(c.waste)} × ${fmt(p.primerCoats, 0)} เที่ยว ÷ ${fmt(p.coverPrimer)}`, (area * p.primerCoats) / p.coverPrimer, 'แกลลอน', 1, {
        split: { bigMat: `${primer}-b`, bigSize: p.galPerBucket },
      }),
    )
  }
  if (coats > 0) {
    out.push(
      line(c, top, `${A(c)} × ${mult(c.waste)} × ${fmt(coats, 0)} เที่ยว ÷ ${fmt(p.coverTop)}`, (area * coats) / p.coverTop, 'แกลลอน', 1, {
        split: { bigMat: `${top}-b`, bigSize: p.galPerBucket },
      }),
    )
  }
  return out
}
