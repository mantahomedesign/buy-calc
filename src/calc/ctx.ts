import type { Rules } from '../data/rules'
import type { SiteId } from '../data/sites'
import type { OptValue, TopicId } from '../data/topics'
import type { AreaPiece, Line } from './types'
import { fmt } from './format'

export interface Ctx {
  topic: TopicId
  r: Rules
  site: SiteId
  opts: Record<string, OptValue>
  /** เผื่อเสีย % ที่ใช้จริง */
  waste: number
  areas: AreaPiece[]
  /** พื้นที่รวม (ตร.ม.) หรือความยาวรวม (ม.) */
  A: number
}

export type TopicCalc = (c: Ctx) => Line[]

export const num = (v: OptValue | undefined, d = 0): number => {
  const x = typeof v === 'number' ? v : typeof v === 'string' ? parseFloat(v) : NaN
  return Number.isFinite(x) ? x : d
}

/** สร้าง Line แบบง่าย: ปริมาณดิบ 1 ส่วน */
export function line(c: Ctx, mat: string, expr: string, raw: number, rawUnit: string, per = 1, extra: Partial<Line> = {}): Line {
  return { mat, rawUnit, parts: [{ expr, raw }], per, topic: c.topic, ...extra }
}

export const A = (c: Ctx) => `${fmt(c.A)} ตร.ม.`
