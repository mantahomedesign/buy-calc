import type { TopicCalc } from './ctx'
import { A, line, num } from './ctx'
import { fmt, mult } from './format'

/** เทพื้นคอนกรีต: คิว = พื้นที่ × หนา × (1 + เผื่อ) ปัดขึ้นทีละครึ่งคิว + ไวร์เมชเป็นแผ่น */
export const concrete: TopicCalc = (c) => {
  const k = c.r.concrete
  if (!(c.A > 0)) return []
  const t = num(c.opts.thickness, c.site === 'garage' ? k.garageThickness : k.thickness)
  const out = [line(c, 'ready-mix', `${A(c)} × หนา ${fmt(t)} ม. × ${mult(c.waste)}`, c.A * t * (1 + c.waste / 100), 'คิว', 1, { step: k.step })]
  if (c.opts.mesh !== false) out.push(line(c, 'wire-mesh', `${A(c)} × ${mult(k.meshLap)}`, c.A * (1 + k.meshLap / 100), 'ตร.ม.', k.meshSheetM2))
  return out
}
