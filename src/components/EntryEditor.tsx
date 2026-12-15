import type { Rules } from '../data/rules'
import { SITES, type SiteId } from '../data/sites'
import { MODE_LABEL, TOPIC, TOPICS, type AreaMode, type TopicId } from '../data/topics'
import { pieceExpr, pieceValue, totalArea } from '../calc/area'
import { defaultWaste, isSupported, resolveOpts } from '../calc/entry'
import { fmt } from '../calc/format'
import type { AreaPiece, Entry } from '../calc/types'
import { uid, type LastPicks } from '../store/storage'
import { NumInput } from './NumInput'
import { TopicIcon } from './TopicIcon'

export function TopicGrid({ onPick, current }: { onPick: (t: TopicId) => void; current?: TopicId | null }) {
  return (
    <div className="grid grid-cols-3 gap-2" role="list">
      {TOPICS.map((t) => (
        <button
          key={t.id}
          role="listitem"
          onClick={() => onPick(t.id)}
          className={`flex min-h-24 flex-col items-center justify-center gap-1 rounded-2xl border-2 px-1 py-2 text-center text-[15px] leading-tight font-semibold ${
            current === t.id ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-200 bg-white text-stone-800 active:bg-stone-100'
          }`}
        >
          <span className={`grid size-14 place-items-center rounded-full ${current === t.id ? 'bg-gold text-white' : 'bg-hi text-ox'}`}>
            <TopicIcon id={t.id} className="size-9" />
          </span>
          {t.name}
          {!isSupported(t.id) && <span className="text-xs font-normal opacity-70">เร็วๆ นี้</span>}
        </button>
      ))}
    </div>
  )
}

function unitOf(mode: AreaMode) {
  return mode === 'len' ? 'ม.' : 'ตร.ม.'
}

function AreaRow({ p, idx, onChange, onDel, r, canDel }: { p: AreaPiece; idx: number; onChange: (p: AreaPiece) => void; onDel: () => void; r: Rules; canDel: boolean }) {
  const set = (k: keyof AreaPiece) => (v: number | undefined) => onChange({ ...p, [k]: v })
  const v = pieceValue(p, r)
  return (
    <div className="rounded-2xl bg-stone-100 p-3">
      <div className="mb-2 flex items-center gap-2">
        <input
          className="min-h-12 flex-1 rounded-xl border border-stone-300 bg-white px-3 font-semibold outline-none focus:ring-3 focus:ring-gold"
          value={p.label ?? ''}
          placeholder={`พื้นที่ ${idx + 1}`}
          aria-label="ชื่อพื้นที่"
          onChange={(e) => onChange({ ...p, label: e.target.value })}
        />
        {canDel && (
          <button className="min-h-12 min-w-12 rounded-xl border border-stone-300 bg-white text-xl" aria-label="ลบพื้นที่นี้" onClick={onDel}>
            ×
          </button>
        )}
      </div>
      {p.mode === 'm2' && <NumInput label="พื้นที่" suffix="ตร.ม." value={p.m2} onChange={set('m2')} />}
      {p.mode === 'len' && <NumInput label="ความยาว" suffix="ม." value={p.len} onChange={set('len')} />}
      {(p.mode === 'wl' || p.mode === 'roof') && (
        <div className="grid grid-cols-2 gap-2">
          <NumInput label={p.mode === 'roof' ? 'กว้างตามแนวชายคา' : 'กว้าง'} suffix="ม." value={p.w} onChange={set('w')} />
          <NumInput label={p.mode === 'roof' ? 'ยาวตามลาดเอียง' : 'ยาว'} suffix="ม." value={p.l} onChange={set('l')} />
        </div>
      )}
      {p.mode === 'wall' && (
        <div className="grid grid-cols-2 gap-2">
          <NumInput label="ยาวผนัง" suffix="ม." value={p.w} onChange={set('w')} />
          <NumInput label="สูง" suffix="ม." value={p.h} onChange={set('h')} />
          <NumInput label="หักประตู" suffix="บาน" value={p.doors} onChange={set('doors')} />
          <NumInput label="หักหน้าต่าง" suffix="บาน" value={p.windows} onChange={set('windows')} />
        </div>
      )}
      {p.mode !== 'm2' && p.mode !== 'len' && (
        <p className="mt-2 text-sm text-stone-600">
          {pieceExpr(p)} = <b className="text-stone-900">{fmt(v)} ตร.ม.</b>
        </p>
      )}
    </div>
  )
}

export function EntryEditor({ e, onChange, r, setLast }: { e: Entry; onChange: (e: Entry) => void; r: Rules; setLast: (f: (l: LastPicks) => LastPicks) => void }) {
  if (!e.topic) return null
  const t = TOPIC[e.topic]
  const topic = e.topic
  const opts = resolveOpts(topic, e.site, e.opts, r)
  const mode = e.areas[0]?.mode ?? t.modes[0]
  const A = totalArea(e.areas, r)
  const defW = defaultWaste(topic, e.site, opts, r)

  const setSite = (s: SiteId) => {
    onChange({ ...e, site: s })
    setLast((l) => ({ ...l, site: { ...l.site, [topic]: s } }))
  }
  const setMode = (m: AreaMode) => {
    onChange({ ...e, areas: e.areas.length ? e.areas.map((p) => ({ ...p, mode: m })) : [{ id: uid(), mode: m }] })
    setLast((l) => ({ ...l, mode: { ...l.mode, [topic]: m } }))
  }
  const setOpt = (k: string, v: number | string | boolean | undefined) => {
    const o = { ...e.opts }
    if (v === undefined) delete o[k]
    else o[k] = v
    onChange({ ...e, opts: o })
    setLast((l) => ({ ...l, opts: { ...l.opts, [topic]: o } }))
  }
  const areas = e.areas

  return (
    <div className="space-y-5">
      <section>
        <h3 className="mb-2 font-semibold">จุดที่ทำงาน</h3>
        <div className="flex flex-wrap gap-2">
          {SITES.map((s) => (
            <button
              key={s.id}
              onClick={() => setSite(s.id)}
              aria-pressed={e.site === s.id}
              className={`min-h-12 rounded-full border-2 px-4 text-[15px] font-semibold ${e.site === s.id ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 bg-white'}`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">พื้นที่</h3>
          {t.modes.length > 1 && (
            <div className="flex rounded-xl border border-stone-300 bg-white p-0.5">
              {t.modes.map((m) => (
                <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m} className={`min-h-11 rounded-md px-3 text-sm font-semibold ${mode === m ? 'bg-stone-800 text-white' : ''}`}>
                  {MODE_LABEL[m]}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="space-y-2">
          {areas.map((p, i) => (
            <AreaRow
              key={p.id}
              p={p}
              idx={i}
              r={r}
              canDel={areas.length > 1}
              onChange={(np) => onChange({ ...e, areas: e.areas.map((x) => (x.id === p.id ? np : x)) })}
              onDel={() => onChange({ ...e, areas: e.areas.filter((x) => x.id !== p.id) })}
            />
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <button className="min-h-12 rounded-xl border-2 border-dashed border-stone-400 px-4 font-semibold" onClick={() => onChange({ ...e, areas: [...areas, { id: uid(), mode }] })}>
            + เพิ่มพื้นที่
          </button>
          <p className="text-right">
            รวม <b className="text-2xl">{fmt(A)}</b> {unitOf(mode)}
          </p>
        </div>
      </section>

      {t.options.length > 0 && (
        <section className="grid grid-cols-2 gap-3">
          {t.options.map((o) =>
            o.kind === 'num' ? (
              <NumInput key={o.key} label={o.label} value={typeof e.opts[o.key] === 'number' ? (e.opts[o.key] as number) : undefined} placeholder={String(opts[o.key])} onChange={(v) => setOpt(o.key, v)} />
            ) : o.kind === 'check' ? (
              <label key={o.key} className="col-span-2 flex min-h-12 items-center gap-3 text-[15px]">
                <input type="checkbox" className="size-6 accent-stone-900" checked={opts[o.key] !== false} onChange={(ev) => setOpt(o.key, ev.target.checked)} />
                {o.label}
              </label>
            ) : (
              <div key={o.key} className="col-span-2">
                <p className="mb-1 text-sm text-stone-600">{o.label}</p>
                <div className="flex flex-wrap gap-2">
                  {o.choices!.map((c) => (
                    <button
                      key={c.v}
                      onClick={() => setOpt(o.key, c.v)}
                      aria-pressed={opts[o.key] === c.v}
                      className={`min-h-12 min-w-20 rounded-xl border-2 px-3 font-semibold ${opts[o.key] === c.v ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300 bg-white'}`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
            ),
          )}
        </section>
      )}

      <section className="flex items-end gap-3">
        <NumInput className="w-40" label="เผื่อเสีย" suffix="%" value={e.waste ?? undefined} placeholder={String(defW)} onChange={(v) => onChange({ ...e, waste: v ?? null })} />
        <p className="pb-3 text-sm text-stone-600">{e.waste == null ? `ใช้ค่าตั้งต้น ${fmt(defW)}% ตามหัวข้อและจุดงาน` : `ค่าตั้งต้นคือ ${fmt(defW)}%`}</p>
      </section>
    </div>
  )
}
