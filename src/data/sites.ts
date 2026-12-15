export type SiteId = 'dry' | 'wet' | 'outdoor' | 'roof' | 'garage'

export const SITES: { id: SiteId; name: string; hint: string }[] = [
  { id: 'dry', name: 'ภายในบ้าน', hint: 'แห้ง' },
  { id: 'wet', name: 'พื้นที่เปียก', hint: 'ห้องน้ำ / ครัว' },
  { id: 'outdoor', name: 'ภายนอก', hint: 'โดนแดดโดนฝน' },
  { id: 'roof', name: 'ดาดฟ้า / หลังคา', hint: '' },
  { id: 'garage', name: 'โรงรถ', hint: 'ลานจอดรถ' },
]

export const isExterior = (s: SiteId) => s === 'outdoor' || s === 'roof' || s === 'garage'
