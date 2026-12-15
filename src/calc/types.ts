import type { AreaMode, OptValue, TopicId } from '../data/topics'
import type { SiteId } from '../data/sites'

/** ก้อนพื้นที่ 1 ก้อน (ห้อง 1, ผนังด้านหน้า ฯลฯ) */
export interface AreaPiece {
  id: string
  label?: string
  mode: AreaMode
  w?: number // กว้าง / ยาวผนัง / กว้างหลังคาตามชายคา
  l?: number // ยาว / ยาวตามลาด
  h?: number // สูงผนัง
  m2?: number
  len?: number
  doors?: number
  windows?: number
}

/** หัวข้องาน 1 หัวข้อในงาน */
export interface Entry {
  id: string
  topic: TopicId | null
  site: SiteId
  areas: AreaPiece[]
  opts: Record<string, OptValue>
  waste: number | null // null = ใช้ค่าตั้งต้นจากหัวข้อ + จุดงาน
}

export interface Job {
  id: string
  name: string
  updated: number
  entries: Entry[]
}

/** ส่วนที่มาของปริมาณ เช่น "25 ตร.ม. × 1.10" = 27.5 */
export interface Part {
  expr: string
  raw: number
}

/** ความต้องการวัสดุ 1 รายการ (ก่อนรวมและปัดขึ้น) */
export interface Line {
  mat: string
  variant?: string
  rawUnit: string
  parts: Part[]
  /** ปริมาณดิบต่อ 1 หน่วยที่ซื้อ เช่น 1.44 ตร.ม./กล่อง */
  per: number
  /** ลบออกก่อนหาร เช่น ครอบทับกัน 0.10 */
  minus?: number
  /** ปัดขึ้นทีละ (เช่น 0.5 คิว) แทนการปัดเป็นจำนวนเต็ม */
  step?: number
  /** ราคาต่อหน่วย = ราคาวัสดุ × priceMul (แผ่นหลังคาคิดราคาต่อเมตร) */
  priceMul?: number
  note?: string
  /** เหล็ก: ชิ้นที่ต้องตัด (ม.) จัดแผนตัดเป็นเส้น */
  pieces?: number[]
  /** แบ่งซื้อแบบถังใหญ่ + หน่วยเล็ก */
  split?: { bigMat: string; bigSize: number }
  topic: TopicId
}

/** แถวในใบซื้อของ */
export interface Row {
  key: string
  mat: string
  name: string
  raw: number
  rawUnit: string
  buy: number
  unit: string
  /** ราคาที่กรอก (ต่อหน่วย หรือต่อเมตรถ้าเป็นแผ่นหลังคา) */
  basePrice: number
  unitPrice: number
  amount: number
  formula: string
  topics: TopicId[]
}
