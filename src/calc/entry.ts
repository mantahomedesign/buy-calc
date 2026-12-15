import type { Rules } from '../data/rules'
import { TOPIC, type OptValue, type TopicId } from '../data/topics'
import type { SiteId } from '../data/sites'
import { totalArea } from './area'
import type { Ctx, TopicCalc } from './ctx'
import type { Entry, Line } from './types'
import { tile } from './tile'
import { paint } from './paint'
import { roof } from './roof'
import { waterproof } from './waterproof'
import { gypsum } from './gypsum'
import { fence } from './fence'
import { concrete } from './concrete'

const CALCS: Partial<Record<TopicId, TopicCalc>> = {
  roofMetal: roof,
  roofVinyl: roof,
  tileFloor: tile,
  tileWall: tile,
  paintInt: paint,
  paintExt: paint,
  wpRoof: waterproof,
  wpBath: waterproof,
  gypsum,
  fence,
  concrete,
}

/** ตัวเลือกของหัวข้อ เติมค่าตั้งต้นในช่องที่ไม่ได้กรอก */
export function resolveOpts(topic: TopicId, site: SiteId, opts: Record<string, OptValue>, r: Rules): Record<string, OptValue> {
  const out: Record<string, OptValue> = {}
  for (const o of TOPIC[topic].options) {
    const v = opts[o.key]
    out[o.key] = v === undefined || v === '' || (typeof v === 'number' && !Number.isFinite(v)) ? o.def(r, site) : v
  }
  return out
}

/** เผื่อเสียตั้งต้น = ค่าของหัวข้อ + ค่าเพิ่มตามจุดงาน */
export function defaultWaste(topic: TopicId, site: SiteId, opts: Record<string, OptValue>, r: Rules): number {
  return TOPIC[topic].waste(r, opts) + (r.site[site] ?? 0)
}

export function makeCtx(e: Entry, r: Rules): Ctx | null {
  if (!e.topic) return null
  const opts = resolveOpts(e.topic, e.site, e.opts, r)
  const waste = e.waste ?? defaultWaste(e.topic, e.site, opts, r)
  return { topic: e.topic, r, site: e.site, opts, waste, areas: e.areas, A: totalArea(e.areas, r) }
}

export function calcEntry(e: Entry, r: Rules): Line[] {
  const c = makeCtx(e, r)
  if (!c) return []
  const f = CALCS[c.topic]
  return f ? f(c) : []
}

export const isSupported = (t: TopicId) => !!CALCS[t]
