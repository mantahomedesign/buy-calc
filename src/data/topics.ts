import type { Rules } from './rules'
import type { SiteId } from './sites'

export type TopicId =
  | 'roofMetal'
  | 'roofVinyl'
  | 'tileFloor'
  | 'tileWall'
  | 'paintInt'
  | 'paintExt'
  | 'wpRoof'
  | 'wpBath'
  | 'gypsum'
  | 'fence'
  | 'concrete'

export type AreaMode = 'wl' | 'm2' | 'len' | 'wall' | 'roof'

export type OptValue = number | string | boolean

export interface TopicOption {
  key: string
  label: string
  kind: 'num' | 'choice' | 'check'
  choices?: { v: string; label: string }[]
  def: (r: Rules, site: SiteId) => OptValue
}

export interface Topic {
  id: TopicId
  name: string
  short: string
  modes: AreaMode[] // แบบแรกคือค่าตั้งต้น
  site: SiteId // จุดงานตั้งต้น
  options: TopicOption[]
  /** % เผื่อเสียตั้งต้นของหัวข้อ (ก่อนบวกจุดงาน) */
  waste: (r: Rules, opts: Record<string, OptValue>) => number
}

const tileSize: TopicOption = {
  key: 'size',
  label: 'ขนาดกระเบื้อง',
  kind: 'choice',
  choices: [
    { v: '30', label: '30×30' },
    { v: '40', label: '40×40' },
    { v: '60', label: '60×60' },
    { v: '60120', label: '60×120' },
  ],
  def: () => '60',
}
const tilePattern: TopicOption = {
  key: 'pattern',
  label: 'แนวปู',
  kind: 'choice',
  choices: [
    { v: 'straight', label: 'ปูตรง' },
    { v: 'diagonal', label: 'ปูทแยง' },
  ],
  def: () => 'straight',
}
const tileWaste = (r: Rules, o: Record<string, OptValue>) => (o.pattern === 'diagonal' ? r.tile.wasteDiagonal : r.tile.wasteStraight)

const paintOpts: TopicOption[] = [
  { key: 'coats', label: 'ทับหน้า (เที่ยว)', kind: 'num', def: (r) => r.paint.coats },
  { key: 'primer', label: 'ทารองพื้น', kind: 'check', def: () => true },
]

const roofOpts = (g: 'roofMetal' | 'roofVinyl'): TopicOption[] => [
  { key: 'purlinSpacing', label: 'ระยะแป (ม.)', kind: 'num', def: (r) => r[g].purlinSpacing },
  { key: 'overhang', label: 'ยื่นชายคา (ม.)', kind: 'num', def: (r) => r[g].overhang },
  { key: 'wall', label: 'ด้านบนชนผนังบ้าน (ใช้ครอบผนัง)', kind: 'check', def: () => true },
]

const wpOpts: TopicOption[] = [
  { key: 'coats', label: 'จำนวนเที่ยว', kind: 'num', def: (r) => r.waterproof.coats },
  { key: 'kgPerM2', label: 'อัตราใช้ (กก./ตร.ม./เที่ยว)', kind: 'num', def: (r) => r.waterproof.kgPerM2 },
  { key: 'mesh', label: 'ปูตาข่ายไฟเบอร์เสริม', kind: 'check', def: () => true },
]

export const TOPICS: Topic[] = [
  { id: 'roofMetal', name: 'หลังคาเมทัลชีท', short: 'เมทัลชีท', modes: ['roof'], site: 'roof', options: roofOpts('roofMetal'), waste: () => 0 },
  { id: 'roofVinyl', name: 'หลังคาไวนิล', short: 'ไวนิล', modes: ['roof'], site: 'roof', options: roofOpts('roofVinyl'), waste: () => 0 },
  { id: 'tileFloor', name: 'ปูกระเบื้องพื้น', short: 'กระเบื้องพื้น', modes: ['wl', 'm2'], site: 'dry', options: [tileSize, tilePattern], waste: tileWaste },
  { id: 'tileWall', name: 'ปูกระเบื้องผนัง', short: 'กระเบื้องผนัง', modes: ['wall', 'm2'], site: 'wet', options: [{ ...tileSize, def: () => '30' }, tilePattern], waste: tileWaste },
  { id: 'paintInt', name: 'ทาสีภายใน', short: 'สีภายใน', modes: ['wall', 'wl', 'm2'], site: 'dry', options: paintOpts, waste: (r) => r.paint.waste },
  { id: 'paintExt', name: 'ทาสีภายนอก', short: 'สีภายนอก', modes: ['wall', 'wl', 'm2'], site: 'outdoor', options: paintOpts, waste: (r) => r.paint.waste },
  { id: 'wpRoof', name: 'กันซึมดาดฟ้า', short: 'กันซึมดาดฟ้า', modes: ['wl', 'm2'], site: 'roof', options: wpOpts, waste: (r) => r.waterproof.waste },
  { id: 'wpBath', name: 'กันซึมห้องน้ำ', short: 'กันซึมห้องน้ำ', modes: ['wl', 'm2'], site: 'wet', options: wpOpts.map((o) => (o.key === 'kgPerM2' ? { ...o, def: (r: Rules) => r.tile.wetproofKgPerM2 } : o)), waste: (r) => r.waterproof.waste },
  { id: 'gypsum', name: 'ฝ้ายิปซัม', short: 'ฝ้า', modes: ['wl', 'm2'], site: 'dry', options: [], waste: (r) => r.gypsum.waste },
  {
    id: 'fence',
    name: 'รั้ว / ระแนง',
    short: 'รั้ว',
    modes: ['len'],
    site: 'outdoor',
    options: [
      { key: 'height', label: 'ความสูงรั้ว (ม.)', kind: 'num', def: () => 1.8 },
      { key: 'postSpacing', label: 'ระยะเสา (ม.)', kind: 'num', def: (r) => r.fence.postSpacing },
      { key: 'slatSpacing', label: 'ระยะระแนง (ม.)', kind: 'num', def: (r) => r.fence.slatSpacing },
    ],
    waste: (r) => r.fence.waste,
  },
  {
    id: 'concrete',
    name: 'เทพื้นคอนกรีต',
    short: 'คอนกรีต',
    modes: ['wl', 'm2'],
    site: 'garage',
    options: [
      { key: 'thickness', label: 'ความหนาพื้น (ม.)', kind: 'num', def: (r, s) => (s === 'garage' ? r.concrete.garageThickness : r.concrete.thickness) },
      { key: 'mesh', label: 'ใช้ตะแกรงไวร์เมช', kind: 'check', def: () => true },
    ],
    waste: (r) => r.concrete.waste,
  },
]

export const TOPIC = Object.fromEntries(TOPICS.map((t) => [t.id, t])) as Record<TopicId, Topic>

export const MODE_LABEL: Record<AreaMode, string> = {
  wl: 'กว้าง × ยาว',
  m2: 'ตร.ม.',
  len: 'ม.ยาว',
  wall: 'ผนัง ยาว × สูง',
  roof: 'กว้าง × ยาวลาด',
}
