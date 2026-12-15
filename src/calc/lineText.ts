import { fmt, money } from './format'
import type { Row } from './types'

/** ข้อความใบซื้อของสำหรับส่ง LINE */
export function lineText(opts: { name: string; date: Date; topics: string[]; rows: Row[]; total: number }): string {
  const d = opts.date.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' })
  const out = [`🧾 ใบซื้อของ: ${opts.name.trim() || 'งานไม่มีชื่อ'}`, `📅 ${d}`]
  if (opts.topics.length) out.push(`งาน: ${opts.topics.join(', ')}`)
  out.push('')
  for (const r of opts.rows) out.push(`▪️ ${r.name} — ${fmt(r.buy)} ${r.unit}`)
  out.push('', `รวม ${opts.rows.length} รายการ`, `💰 ยอดรวมประมาณ ${money(opts.total)} บาท`)
  return out.join('\n')
}
