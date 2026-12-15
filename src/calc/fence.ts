import type { TopicCalc } from './ctx'
import { line, num } from './ctx'
import { fmt, mult } from './format'
import { ceilUnits, round } from './round'

/**
 * รั้วเหล็ก / ระแนง
 * เสา = ceil(ยาว ÷ ระยะเสา) + 1 ต้น ยาว สูง + ฝังดิน
 * คานนอนวิ่งตลอดแนว ระแนงตั้ง = ceil(ยาว ÷ ระยะระแนง) ซี่ → จัดแผนตัดเหล็กเส้น 6 ม.
 */
export const fence: TopicCalc = (c) => {
  const f = c.r.fence
  const L = c.A
  if (!(L > 0)) return []
  const h = num(c.opts.height, 1.8)
  const sp = num(c.opts.postSpacing, f.postSpacing) || f.postSpacing
  const ssp = num(c.opts.slatSpacing, f.slatSpacing) || f.slatSpacing
  const posts = ceilUnits(L / sp) + 1
  const postLen = round(h + f.postEmbed, 3)
  const slats = ceilUnits(L / ssp)
  const slatLen = round(Math.max(0, h - 0.1), 3)
  const out = [
    line(c, 'fence-post', `เสา ceil(${fmt(L)} ÷ ${fmt(sp)}) + 1 = ${posts} ต้น × ${fmt(postLen)} ม.`, posts * postLen, 'ม.', c.r.general.stockLength, {
      pieces: Array(posts).fill(postLen),
    }),
    line(c, 'fence-rail', `คาน ${fmt(f.rails, 0)} แนว × ${fmt(L)} ม.`, f.rails * L, 'ม.', c.r.general.stockLength, { pieces: Array(f.rails).fill(L) }),
  ]
  if (h > 0.1)
    out.push(
      line(c, 'fence-slat', `ระแนง ceil(${fmt(L)} ÷ ${fmt(ssp)}) = ${slats} ซี่ × ${fmt(slatLen)} ม.`, slats * slatLen, 'ม.', c.r.general.stockLength, {
        pieces: Array(slats).fill(slatLen),
      }),
    )
  out.push(line(c, 'concrete-bag', `ตีนเสา ${posts} ต้น × ${fmt(f.footingM3, 3)} คิว × ${mult(c.waste)} ÷ ${fmt(f.concreteBagM3, 3)}`, (posts * f.footingM3 * (1 + c.waste / 100)) / f.concreteBagM3, 'ถุง'))
  return out
}
