import type { Rules } from '../data/rules'
import type { AreaPiece } from './types'
import { fmt } from './format'
import { round } from './round'

const n = (v: number | undefined) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : 0)

/** ค่าของก้อนพื้นที่: ตร.ม. (หรือ ม.ยาว สำหรับแบบ len) */
export function pieceValue(p: AreaPiece, r: Rules): number {
  switch (p.mode) {
    case 'wl':
    case 'roof':
      return n(p.w) * n(p.l)
    case 'm2':
      return n(p.m2)
    case 'len':
      return n(p.len)
    case 'wall':
      return Math.max(0, n(p.w) * n(p.h) - n(p.doors) * r.general.doorM2 - n(p.windows) * r.general.windowM2)
  }
}

/** ที่มาของค่า เช่น "3 × 4" หรือ "4 × 2.7 − ประตู 1" */
export function pieceExpr(p: AreaPiece): string {
  switch (p.mode) {
    case 'wl':
    case 'roof':
      return `${fmt(n(p.w))} × ${fmt(n(p.l))}`
    case 'm2':
      return fmt(n(p.m2))
    case 'len':
      return fmt(n(p.len))
    case 'wall': {
      let s = `${fmt(n(p.w))} × ${fmt(n(p.h))}`
      if (n(p.doors)) s += ` − ประตู ${fmt(n(p.doors), 0)}`
      if (n(p.windows)) s += ` − หน้าต่าง ${fmt(n(p.windows), 0)}`
      return s
    }
  }
}

export function totalArea(pieces: AreaPiece[], r: Rules): number {
  return round(pieces.reduce((a, p) => a + pieceValue(p, r), 0), 4)
}

/** เส้นรอบรูป (ม.) ใช้กับฉากริมฝ้า: แบบกว้าง×ยาว ใช้ 2(ก+ย) แบบ ตร.ม. ประมาณจากสี่เหลี่ยมจัตุรัส */
export function perimeter(pieces: AreaPiece[]): number {
  return round(
    pieces.reduce((a, p) => a + (p.mode === 'wl' ? 2 * (n(p.w) + n(p.l)) : p.mode === 'm2' ? 4 * Math.sqrt(n(p.m2)) : 0), 0),
    3,
  )
}
