import type { Rules } from '../data/rules'
import { MATERIALS } from '../data/materials'
import type { TopicId } from '../data/topics'
import { fmt } from './format'
import { ceilStep, ceilUnits, packBars, round, splitPack } from './round'
import type { Line, Row } from './types'

export type Prices = Record<string, number>

const priceOf = (mat: string, prices: Prices) => prices[mat] ?? MATERIALS[mat]?.price ?? 0
const nameOf = (mat: string) => MATERIALS[mat]?.name ?? mat
const unitOf = (mat: string) => MATERIALS[mat]?.unit ?? 'หน่วย'

export type MergedLine = Line & { topics: TopicId[] }

/** รวมวัสดุชนิดเดียวกัน (และความยาวเดียวกัน) เป็นบรรทัดเดียว ก่อนปัดขึ้น */
export function mergeLines(lines: Line[]): MergedLine[] {
  const map = new Map<string, MergedLine>()
  for (const l of lines) {
    const key = `${l.mat}|${l.variant ?? ''}`
    const ex = map.get(key)
    if (!ex) {
      map.set(key, { ...l, parts: [...l.parts], pieces: l.pieces ? [...l.pieces] : undefined, topics: [l.topic] })
      continue
    }
    ex.parts.push(...l.parts)
    if (l.pieces) ex.pieces = [...(ex.pieces ?? []), ...l.pieces]
    if (l.minus) ex.minus = Math.max(ex.minus ?? 0, l.minus)
    if (!ex.topics.includes(l.topic)) ex.topics.push(l.topic)
  }
  return [...map.values()]
}

function rawExpr(l: Line, raw: number): string {
  if (l.parts.length === 1) {
    const e = l.parts[0].expr
    return e.includes('→') ? e : `${e} = ${fmt(raw)} ${l.rawUnit}`
  }
  return `${l.parts.map((p) => `(${p.expr})`).join(' + ')} = ${fmt(raw)} ${l.rawUnit}`
}

/** ปัดขึ้นเป็นหน่วยร้าน คิดราคา และเขียนที่มาของตัวเลข */
export function finalize(lines: Line[], prices: Prices, r: Rules): Row[] {
  const rows: Row[] = []
  for (const l of mergeLines(lines)) {
    const topics = l.topics
    const raw = round(l.parts.reduce((a, p) => a + p.raw, 0), 6)
    const key = `${l.mat}|${l.variant ?? ''}`
    const name = nameOf(l.mat) + (l.variant ? ` ${l.variant}` : '')
    const note = l.note ? ` • ${l.note}` : ''

    if (l.pieces) {
      const plan = packBars(l.pieces, r.general.stockLength, r.general.kerf)
      const unitPrice = priceOf(l.mat, prices)
      rows.push({
        key, mat: l.mat, name, raw, rawUnit: 'ม.', buy: plan.total, unit: unitOf(l.mat), basePrice: unitPrice, unitPrice, amount: plan.total * unitPrice, topics,
        formula: `${rawExpr(l, raw)} • จัดแผนตัดเส้นละ ${fmt(r.general.stockLength)} ม. ได้ ${plan.total} เส้น (เศษรวม ${fmt(plan.offcut)} ม.)${note}`,
      })
      continue
    }

    if (l.split) {
      const pS = priceOf(l.mat, prices)
      const pB = priceOf(l.split.bigMat, prices)
      const s = splitPack(raw, l.per, l.split.bigSize, pS, pB)
      const smallU = unitOf(l.mat)
      const bigU = unitOf(l.split.bigMat)
      const desc = (b: number, sm: number) => [b ? `${b} ${bigU}` : '', sm ? `${sm} ${smallU}` : ''].filter(Boolean).join(' + ') || '0'
      let why = `ซื้อ ${desc(s.big, s.small)} = ${fmt(s.cost, 0)} บาท`
      if (s.alt) why += ` (ถูกกว่า ${desc(s.alt.big, s.alt.small)} = ${fmt(s.alt.cost, 0)} บาท)`
      const base = `${rawExpr(l, raw)} → ${ceilUnits(raw / l.per)} ${smallU} • ${why}`
      if (s.big) rows.push({ key: key + '|big', mat: l.split.bigMat, name: nameOf(l.split.bigMat), raw, rawUnit: l.rawUnit, buy: s.big, unit: bigU, basePrice: pB, unitPrice: pB, amount: s.big * pB, formula: base, topics })
      if (s.small) rows.push({ key, mat: l.mat, name, raw, rawUnit: l.rawUnit, buy: s.small, unit: smallU, basePrice: pS, unitPrice: pS, amount: s.small * pS, formula: base, topics })
      continue
    }

    const q = Math.max(0, raw - (l.minus ?? 0)) / l.per
    const buy = l.step ? ceilStep(q, l.step) : ceilUnits(q)
    const unitPrice = round(priceOf(l.mat, prices) * (l.priceMul ?? 1), 2)
    let formula: string
    const unit = unitOf(l.mat)
    if (l.minus) formula = `(${l.parts.map((p) => p.expr).join(' + ')} − ${fmt(l.minus)}) ÷ ${fmt(l.per)} = ${fmt(q)} → ${fmt(buy)} ${unit}`
    else if (l.per !== 1) formula = `${rawExpr(l, raw)} ÷ ${fmt(l.per)} = ${fmt(q)} → ${fmt(buy)} ${unit}`
    else if (l.step) formula = `${rawExpr(l, raw)} → ปัดขึ้นทีละ ${fmt(l.step)} = ${fmt(buy)} ${unit}`
    else formula = l.parts.length === 1 && l.parts[0].expr.includes('→') ? l.parts[0].expr : `${rawExpr(l, raw)} → ${fmt(buy)} ${unit}`
    if (l.parts.length > 1 && l.parts.every((p) => p.expr.includes('→'))) formula = `${l.parts.map((p) => p.expr.split('→').pop()!.trim()).join(' + ')} = ${fmt(buy)} ${unit}`
    if (l.priceMul) formula += ` • ราคา ${fmt(priceOf(l.mat, prices))} บาท/ม. × ${fmt(l.priceMul)} ม. = ${fmt(unitPrice)} บาท/แผ่น`
    rows.push({ key, mat: l.mat, name, raw, rawUnit: l.rawUnit, buy, unit, basePrice: priceOf(l.mat, prices), unitPrice, amount: buy * unitPrice, formula: formula + note, topics })
  }
  return rows.filter((x) => x.buy > 0)
}

export const total = (rows: Row[]) => rows.reduce((a, x) => a + x.amount, 0)
