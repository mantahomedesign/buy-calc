import type { TopicCalc } from './ctx'
import { A, line } from './ctx'
import { fmt, mult } from './format'
import { isExterior } from '../data/sites'

/** ปูกระเบื้องพื้น / ผนัง */
export const tile: TopicCalc = (c) => {
  const t = c.r.tile
  const size = String(c.opts.size ?? '60')
  const boxM2 = { '30': t.box30, '40': t.box40, '60': t.box60, '60120': t.box60120 }[size] ?? t.box60
  const wall = c.topic === 'tileWall'
  const ext = isExterior(c.site)
  const wet = c.site === 'wet'
  if (!(c.A > 0)) return []
  const out = [
    line(c, `tile-${size}`, `${A(c)} × ${mult(c.waste)}`, c.A * (1 + c.waste / 100), 'ตร.ม.', boxM2),
  ]
  const kg = wall ? t.adhesiveWallKgPerM2 : t.adhesiveKgPerM2
  out.push(line(c, ext ? 'tile-adhesive-ext' : 'tile-adhesive', `${A(c)} × ${fmt(kg)} กก.`, c.A * kg, 'กก.', t.adhesiveBagKg))
  out.push(line(c, wet ? 'grout-am' : 'grout', `${A(c)} × ${fmt(t.groutKgPerM2)} กก.`, c.A * t.groutKgPerM2, 'กก.', t.groutBagKg))
  if (wet) {
    out.push(
      line(
        c,
        'wetproof-cement',
        `${A(c)} × ${fmt(t.wetproofKgPerM2)} กก. × ${fmt(t.wetproofCoats, 0)} เที่ยว`,
        c.A * t.wetproofKgPerM2 * t.wetproofCoats,
        'กก.',
        t.wetproofPailKg,
        { split: { bigMat: 'wetproof-cement-b', bigSize: t.wetproofBigKg } },
      ),
    )
  }
  return out
}
