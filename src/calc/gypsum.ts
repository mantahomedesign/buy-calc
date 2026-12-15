import type { TopicCalc } from './ctx'
import { A, line } from './ctx'
import { fmt, mult } from './format'
import { perimeter } from './area'

/** ฝ้ายิปซัมฉาบเรียบ โครงซีไลน์ */
export const gypsum: TopicCalc = (c) => {
  const g = c.r.gypsum
  if (!(c.A > 0)) return []
  const board = c.site === 'wet' || c.site === 'outdoor' || c.site === 'garage' ? 'gypsum-mr' : 'gypsum'
  const perM2 = 1 / g.mainSpacing + 1 / g.crossSpacing
  const P = perimeter(c.areas)
  const out = [
    line(c, board, `${A(c)} × ${mult(c.waste)}`, c.A * (1 + c.waste / 100), 'ตร.ม.', g.boardM2),
    line(c, 'c-line', `${A(c)} × (1/${fmt(g.mainSpacing)} + 1/${fmt(g.crossSpacing)}) × ${mult(c.waste)}`, c.A * perM2 * (1 + c.waste / 100), 'ม.', g.barLength),
  ]
  if (P > 0) out.push(line(c, 'wall-angle', `รอบห้อง ${fmt(P)} ม. × ${mult(c.waste)}`, P * (1 + c.waste / 100), 'ม.', g.angleLength))
  out.push(line(c, 'hanger', `${A(c)} × ${fmt(g.hangerPerM2)}`, c.A * g.hangerPerM2, 'ชุด'))
  out.push(line(c, 'gyp-screw', `${A(c)} × ${fmt(g.screwsPerM2, 0)} ตัว`, c.A * g.screwsPerM2, 'ตัว', g.screwsPerBox))
  out.push(line(c, 'gyp-joint', `${A(c)} × ${fmt(g.jointKgPerM2)} กก.`, c.A * g.jointKgPerM2, 'กก.', g.jointBagKg))
  out.push(line(c, 'gyp-tape', `${A(c)} × ${fmt(g.tapeMPerM2)} ม.`, c.A * g.tapeMPerM2, 'ม.', g.tapeRollM))
  return out
}
