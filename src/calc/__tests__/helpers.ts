import { DEFAULT_RULES } from '../../data/rules'
import type { SiteId } from '../../data/sites'
import type { OptValue, TopicId } from '../../data/topics'
import { calcEntry } from '../entry'
import { finalize } from '../merge'
import type { AreaPiece, Entry, Row } from '../types'

export const R = DEFAULT_RULES

let i = 0
export const m2 = (v: number): AreaPiece => ({ id: `a${i++}`, mode: 'm2', m2: v })
export const wl = (w: number, l: number, mode: AreaPiece['mode'] = 'wl'): AreaPiece => ({ id: `a${i++}`, mode, w, l })

export function entry(topic: TopicId, site: SiteId, areas: AreaPiece[], opts: Record<string, OptValue> = {}, waste: number | null = null): Entry {
  return { id: `e${i++}`, topic, site, areas, opts, waste }
}

export function rows(...entries: Entry[]): Row[] {
  return finalize(entries.flatMap((e) => calcEntry(e, R)), {}, R)
}

export const find = (rs: Row[], mat: string, variant?: string) => {
  const r = rs.find((x) => x.mat === mat && (!variant || x.name.includes(variant)))
  if (!r) throw new Error(`ไม่พบ ${mat} ใน ${rs.map((x) => x.mat).join(', ')}`)
  return r
}
