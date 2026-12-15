import { useMemo, useState } from 'react'
import { mergeRules } from '../data/rules'
import { TOPIC } from '../data/topics'
import { calcEntry } from '../calc/entry'
import { finalize, total } from '../calc/merge'
import { money } from '../calc/format'
import { uid, type AppState } from '../store/storage'

export function SavedJobs({ s, go, toast }: { s: AppState; go: (page: string) => void; toast: (m: string) => void }) {
  const r = useMemo(() => mergeRules(s.rules), [s.rules])
  const [confirm, setConfirm] = useState<string | null>(null)
  if (!s.jobs.length) return <p className="rounded-2xl bg-stone-100 p-4 text-stone-600">ยังไม่มีงานที่บันทึก กดปุ่ม "บันทึก" ในหน้างานเพื่อเก็บไว้เปิดแก้ภายหลัง</p>
  return (
    <ul className="space-y-3">
      {s.jobs.map((j) => {
        const sum = total(finalize(j.entries.flatMap((e) => calcEntry(e, r)), s.prices, r))
        const topics = j.entries.filter((e) => e.topic).map((e) => TOPIC[e.topic!].short)
        return (
          <li key={j.id} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">{j.name || 'งานไม่มีชื่อ'}</h2>
                <p className="text-sm text-stone-600">
                  {new Date(j.updated).toLocaleDateString('th-TH', { dateStyle: 'medium' })} • {topics.join(', ') || 'ยังไม่เลือกหัวข้อ'}
                </p>
              </div>
              <b className="text-lg whitespace-nowrap">{money(sum)} ฿</b>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                className="min-h-12 rounded-xl bg-stone-900 px-4 font-semibold text-white"
                onClick={() => {
                  s.setDraft(structuredClone(j))
                  go('job')
                }}
              >
                เปิดแก้
              </button>
              <button
                className="min-h-12 rounded-xl border border-stone-300 px-4 font-semibold"
                onClick={() => {
                  s.setDraft({ ...structuredClone(j), id: uid(), name: `${j.name} (สำเนา)`, updated: Date.now() })
                  go('job')
                  toast('ทำสำเนาแล้ว กดบันทึกเพื่อเก็บเป็นงานใหม่')
                }}
              >
                ทำสำเนา
              </button>
              {confirm === j.id ? (
                <button
                  className="min-h-12 rounded-xl bg-red-700 px-4 font-semibold text-white"
                  onClick={() => {
                    s.setJobs((js) => js.filter((x) => x.id !== j.id))
                    setConfirm(null)
                  }}
                >
                  ยืนยันลบ
                </button>
              ) : (
                <button className="min-h-12 rounded-xl px-4 font-semibold text-stone-600" onClick={() => setConfirm(j.id)}>
                  ลบ
                </button>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
