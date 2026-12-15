import { useMemo, useRef, useState } from 'react'
import { mergeRules } from '../data/rules'
import { TOPIC, type TopicId } from '../data/topics'
import { calcEntry } from '../calc/entry'
import { totalArea } from '../calc/area'
import { finalize, total } from '../calc/merge'
import { lineText } from '../calc/lineText'
import { fmt, money } from '../calc/format'
import type { Entry } from '../calc/types'
import { newJob, uid, type AppState } from '../store/storage'
import { EntryEditor, TopicGrid } from '../components/EntryEditor'
import { ResultTable } from '../components/ResultTable'
import { TopicIcon } from '../components/TopicIcon'

export function JobPage({ s, toast }: { s: AppState; toast: (m: string) => void }) {
  const { draft, setDraft, prices, setPrices, last, setLast } = s
  const r = useMemo(() => mergeRules(s.rules), [s.rules])
  const [openId, setOpenId] = useState<string | null>(draft.entries[draft.entries.length - 1]?.id ?? null)
  const [copyText, setCopyText] = useState<string | null>(null)
  const nameRef = useRef<HTMLInputElement>(null)

  const rows = useMemo(() => finalize(draft.entries.flatMap((e) => calcEntry(e, r)), prices, r), [draft.entries, prices, r])
  const sum = total(rows)
  const topicNames = draft.entries.filter((e) => e.topic).map((e) => TOPIC[e.topic!].name)

  const setEntry = (e: Entry) => setDraft((d) => ({ ...d, entries: d.entries.map((x) => (x.id === e.id ? e : x)) }))
  const pickTopic = (e: Entry, t: TopicId) => {
    const mode = last.mode[t] ?? TOPIC[t].modes[0]
    const keepAreas = e.areas.length && TOPIC[t].modes.includes(e.areas[0].mode)
    setEntry({
      ...e,
      topic: t,
      site: last.site[t] ?? TOPIC[t].site,
      opts: last.opts[t] ?? {},
      waste: null,
      areas: keepAreas ? e.areas : [{ id: uid(), mode }],
    })
    setOpenId(e.id)
  }
  const addEntry = () => {
    const e: Entry = { id: uid(), topic: null, site: 'dry', areas: [], opts: {}, waste: null }
    setDraft((d) => ({ ...d, entries: [...d.entries, e] }))
    setOpenId(e.id)
  }
  const delEntry = (id: string) => setDraft((d) => ({ ...d, entries: d.entries.filter((x) => x.id !== id) }))

  const copy = async () => {
    const t = lineText({ name: draft.name, date: new Date(), topics: topicNames, rows, total: sum })
    try {
      await navigator.clipboard.writeText(t)
      toast('คัดลอกแล้ว วางใน LINE ได้เลย')
    } catch {
      setCopyText(t)
    }
  }
  const save = () => {
    if (!draft.name.trim()) {
      nameRef.current?.focus()
      toast('ตั้งชื่องานหรือชื่อลูกค้าก่อนบันทึก')
      return
    }
    s.saveJob()
    toast('บันทึกงานแล้ว')
  }

  return (
    <div className="pb-40">
      <div className="mb-4 flex items-end gap-2 print:hidden">
        <label className="block flex-1 text-sm text-stone-600">
          <span className="mb-1 block">ชื่องาน / ลูกค้า</span>
          <input
            ref={nameRef}
            className="min-h-12 w-full rounded-xl border border-stone-300 bg-white px-3 text-lg outline-none focus:ring-3 focus:ring-gold"
            value={draft.name}
            placeholder="เช่น บ้านคุณสมชาย"
            onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))}
          />
        </label>
        <button
          className="min-h-12 rounded-xl border border-stone-300 bg-white px-3 font-semibold"
          onClick={() => {
            const j = newJob()
            setDraft(j)
            setOpenId(j.entries[0].id)
          }}
        >
          งานใหม่
        </button>
      </div>

      <div className="space-y-3 print:hidden">
        {draft.entries.map((e) => {
          const open = openId === e.id || !e.topic
          return (
            <article key={e.id} className="rounded-2xl border border-stone-200 bg-white p-3 shadow-sm">
              {e.topic && (
                <header className="flex items-center gap-2">
                  <button className="flex min-h-12 flex-1 items-center gap-3 text-left" aria-expanded={open} onClick={() => setOpenId(open ? null : e.id)}>
                    <span className="grid size-12 place-items-center rounded-2xl bg-hi text-ox">
                      <TopicIcon id={e.topic} className="size-7" />
                    </span>
                    <span>
                      <span className="block text-lg font-bold leading-tight">{TOPIC[e.topic].name}</span>
                      <span className="text-sm text-stone-600">
                        {fmt(totalArea(e.areas, r))} {e.areas[0]?.mode === 'len' ? 'ม.' : 'ตร.ม.'} {open ? '' : '• แตะเพื่อแก้'}
                      </span>
                    </span>
                  </button>
                  {open && (
                    <button className="min-h-12 rounded-xl px-3 text-sm font-semibold text-stone-600" onClick={() => setEntry({ ...e, topic: null })}>
                      เปลี่ยนหัวข้อ
                    </button>
                  )}
                  {draft.entries.length > 1 && (
                    <button className="min-h-12 min-w-12 rounded-xl text-xl text-stone-500" aria-label="ลบหัวข้อนี้" onClick={() => delEntry(e.id)}>
                      ×
                    </button>
                  )}
                </header>
              )}
              {!e.topic && (
                <>
                  <h2 className="mb-3 text-lg font-bold">เลือกหัวข้องาน</h2>
                  <TopicGrid current={e.topic} onPick={(t) => pickTopic(e, t)} />
                </>
              )}
              {e.topic && open && (
                <div className="mt-3">
                  <EntryEditor e={e} onChange={setEntry} r={r} setLast={setLast} />
                </div>
              )}
            </article>
          )
        })}
        <button className="min-h-14 w-full rounded-2xl border-2 border-dashed border-stone-400 text-lg font-semibold text-stone-700" onClick={addEntry}>
          + เพิ่มหัวข้องาน
        </button>
      </div>

      <section className="mt-8" id="list">
        <div className="hidden print:block">
          <h1 className="text-2xl font-bold">ใบซื้อของ: {draft.name || 'งานไม่มีชื่อ'}</h1>
          <p className="mb-3">
            {new Date().toLocaleDateString('th-TH', { dateStyle: 'long' })} • {topicNames.join(', ')}
          </p>
        </div>
        <h2 className="mb-2 text-2xl font-bold print:hidden">ใบซื้อของรวม</h2>
        <p className="mb-3 text-sm text-stone-600 print:hidden">แตะชื่อรายการเพื่อดูที่มาของตัวเลข แก้ราคาในช่องราคาได้ แอพจะจำราคาล่าสุดไว้</p>
        <ResultTable rows={rows} total={sum} onPrice={(mat, v) => setPrices((p) => {
          const n = { ...p }
          if (v === undefined) delete n[mat]
          else n[mat] = v
          return n
        })} />
      </section>

      {copyText && (
        <div className="fixed inset-0 z-30 grid place-items-center bg-black/40 p-4 print:hidden" role="dialog" aria-label="ข้อความส่ง LINE">
          <div className="w-full max-w-md rounded-2xl bg-white p-4">
            <p className="mb-2 font-semibold">กดค้างที่ข้อความแล้วเลือกคัดลอก</p>
            <textarea className="h-72 w-full rounded-xl border border-stone-300 p-2" readOnly value={copyText} onFocus={(e) => e.target.select()} autoFocus />
            <button className="mt-2 min-h-12 w-full rounded-xl bg-stone-800 font-semibold text-white" onClick={() => setCopyText(null)}>
              ปิด
            </button>
          </div>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-16 z-20 border-t border-stone-200 bg-white/95 px-3 py-2 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-3xl items-center gap-2">
          <button className="mr-auto min-h-12 text-left leading-tight" onClick={() => document.getElementById('list')?.scrollIntoView({ behavior: 'smooth' })}>
            <span className="block text-xs text-stone-500">{rows.length} รายการ • รวม</span>
            <b className="text-xl">{money(sum)} บาท</b>
          </button>
          <button className="min-h-12 rounded-xl bg-[#06c755] px-3 font-bold text-white" onClick={copy} disabled={!rows.length}>
            ส่ง LINE
          </button>
          <button className="min-h-12 rounded-xl border border-stone-300 px-3 font-semibold" onClick={() => window.print()} disabled={!rows.length}>
            PDF
          </button>
          <button className="min-h-12 rounded-xl bg-stone-900 px-3 font-semibold text-white" onClick={save}>
            บันทึก
          </button>
        </div>
      </div>
    </div>
  )
}
