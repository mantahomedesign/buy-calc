import type { TopicCalc } from './ctx'
import { line, num } from './ctx'
import { fmt, mult } from './format'
import { ceilStep, ceilUnits, round } from './round'
import type { Line } from './types'

/**
 * หลังคาเมทัลชีท / ไวนิล ต่อ 1 ผืน (กว้างตามชายคา w × ยาวตามลาด l)
 * แผ่น = ceil(w ÷ หน้ากว้างใช้งาน) • ยาวแผ่น = l + ยื่นชายคา ปัดขึ้นทีละ step
 * แป = (ceil(l ÷ ระยะแป) + 1) แถว × w → เส้น 6 ม.
 */
export const roof: TopicCalc = (c) => {
  const vinyl = c.topic === 'roofVinyl'
  const g = vinyl ? c.r.roofVinyl : c.r.roofMetal
  const stock = c.r.general.stockLength
  const sp = num(c.opts.purlinSpacing, g.purlinSpacing) || g.purlinSpacing
  const oh = num(c.opts.overhang, g.overhang)
  const wall = c.opts.wall !== false
  const out: Line[] = []
  let flashWall = 0
  let flashSide = 0
  const sheetMat = vinyl ? 'sheet-vinyl' : 'sheet-metal'
  for (const p of c.areas) {
    const w = p.w ?? 0
    const l = p.l ?? 0
    if (!(w > 0 && l > 0)) continue
    const n = ceilUnits(w / g.cover)
    const len = ceilStep(l + oh, g.lengthStep)
    out.push(
      line(c, sheetMat, `กว้าง ${fmt(w)} ÷ ${fmt(g.cover)} = ${fmt(w / g.cover)} → ${n} แผ่น`, n, 'แผ่น', 1, {
        variant: `ยาว ${len.toFixed(2)} ม.`,
        priceMul: len,
        note: `ยาวแผ่น = ${fmt(l)} + ยื่นชายคา ${fmt(oh)} = ${fmt(l + oh)} → ${len.toFixed(2)} ม.`,
      }),
    )
    const rows = ceilUnits(l / sp) + 1
    out.push(
      line(c, 'purlin', `(${fmt(l)} ÷ ${fmt(sp)} ปัดขึ้น + 1 = ${rows} แถว) × ${fmt(w)} ม. × ${mult(g.purlinWaste)}`, rows * w * (1 + g.purlinWaste / 100), 'ม.', stock),
    )
    if (vinyl) {
      const v = c.r.roofVinyl
      out.push(line(c, 'roof-screw', `${n} แผ่น × ${rows} แถวแป × ${mult(v.screwWaste)}`, n * rows * (1 + v.screwWaste / 100), 'ตัว', v.screwsPerBag))
      out.push(line(c, 'vinyl-closure', `${n} แผ่น × ${fmt(v.closuresPerSheet, 0)}`, n * v.closuresPerSheet, 'ชิ้น'))
      out.push(line(c, 'vinyl-starter', 'ผืนละ 1 เส้น', 1, 'เส้น'))
    } else {
      const m = c.r.roofMetal
      out.push(line(c, 'roof-screw', `${fmt(w * l)} ตร.ม. × ${fmt(m.screwsPerM2)} × ${mult(m.screwWaste)}`, w * l * m.screwsPerM2 * (1 + m.screwWaste / 100), 'ตัว', m.screwsPerBag))
    }
    if (wall) flashWall += w
    flashSide += 2 * l
  }
  const fl = (mat: string, L: number) =>
    line(c, mat, `${fmt(L)} ม.`, L, 'ม.', round(g.flashLen - g.flashLap, 4), {
      minus: g.flashLap,
      note: `ชิ้นละ ${fmt(g.flashLen)} ม. ทับกัน ${fmt(g.flashLap)} ม.`,
    })
  if (flashWall > 0) out.push(fl('flash-wall', flashWall))
  if (flashSide > 0) out.push(fl('flash-side', flashSide))
  const fs = flashWall + flashSide
  if (fs > 0) out.push(line(c, 'roof-screw', `ครอบ ${fmt(fs)} ม. × ${fmt(g.flashScrewsPerM)} × ${mult(g.screwWaste)}`, fs * g.flashScrewsPerM * (1 + g.screwWaste / 100), 'ตัว', g.screwsPerBag))
  return out
}
