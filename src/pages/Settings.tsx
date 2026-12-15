import { useState } from 'react'
import { DEFAULT_RULES, RULE_GROUP_LABEL, RULE_LABEL, type RuleGroup, type RuleOverrides } from '../data/rules'
import { MATERIALS } from '../data/materials'
import { fmt } from '../calc/format'
import type { AppState } from '../store/storage'
import { NumInput } from '../components/NumInput'

export function Settings({ s, toast }: { s: AppState; toast: (m: string) => void }) {
  const [confirmAll, setConfirmAll] = useState(false)
  const over = s.rules
  const set = (g: RuleGroup, k: string, v: number | undefined) =>
    s.setRules((o: RuleOverrides) => {
      const grp = { ...(o[g] ?? {}) } as Record<string, number>
      if (v === undefined || v === (DEFAULT_RULES[g] as Record<string, number>)[k]) delete grp[k]
      else grp[k] = v
      return { ...o, [g]: grp }
    })
  const resetGroup = (g: RuleGroup) => s.setRules((o) => ({ ...o, [g]: {} }))
  const changed = (g: RuleGroup) => Object.keys(over[g] ?? {}).length
  const priced = Object.keys(s.prices).filter((k) => MATERIALS[k])

  return (
    <div className="space-y-3 pb-24">
      <p className="text-stone-700">ค่าทั้งหมดเป็นค่าเริ่มต้นทั่วไป ยี่ห้อต่างกันค่าก็ต่างกัน แก้ให้ตรงกับของที่ใช้จริงได้ทุกค่า ค่าที่แก้แล้วมีจุดสีส้มกำกับ</p>
      {(Object.keys(DEFAULT_RULES) as RuleGroup[]).map((g) => (
        <details key={g} className="rounded-2xl border border-stone-200 bg-white p-3">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between text-lg font-bold">
            {RULE_GROUP_LABEL[g]}
            {changed(g) > 0 && <span className="rounded-full bg-hi px-2 text-sm font-semibold text-stone-900">แก้ {changed(g)} ค่า</span>}
          </summary>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {Object.entries(DEFAULT_RULES[g]).map(([k, def]) => {
              const v = (over[g] as Record<string, number> | undefined)?.[k]
              return (
                <div key={k} className="relative">
                  {v !== undefined && <span className="absolute -top-0.5 right-0 size-2.5 rounded-full bg-ox" title="แก้แล้ว" />}
                  <NumInput label={RULE_LABEL[`${g}.${k}`] ?? k} value={v} placeholder={fmt(def as number, 4)} onChange={(x) => set(g, k, x)} />
                </div>
              )
            })}
          </div>
          <button className="mt-3 min-h-12 rounded-xl border border-stone-300 px-4 font-semibold" onClick={() => resetGroup(g)} disabled={!changed(g)}>
            คืนค่าตั้งต้นหมวดนี้
          </button>
        </details>
      ))}

      <details className="rounded-2xl border border-stone-200 bg-white p-3">
        <summary className="flex min-h-12 cursor-pointer items-center text-lg font-bold">ราคาที่จำไว้ ({priced.length})</summary>
        <ul className="mt-2 divide-y divide-stone-200">
          {priced.map((k) => (
            <li key={k} className="flex min-h-12 items-center justify-between gap-2">
              <span>{MATERIALS[k].name}</span>
              <span className="whitespace-nowrap">
                {fmt(s.prices[k])} บาท
                <button className="ml-2 min-h-12 px-2 text-sm text-stone-500" onClick={() => s.setPrices((p) => { const n = { ...p }; delete n[k]; return n })}>
                  ใช้ราคาตั้งต้น
                </button>
              </span>
            </li>
          ))}
          {!priced.length && <li className="py-2 text-stone-600">ยังไม่ได้แก้ราคา แก้ได้ในช่องราคาของใบซื้อของ</li>}
        </ul>
      </details>

      {confirmAll ? (
        <button
          className="min-h-12 w-full rounded-xl bg-red-700 font-semibold text-white"
          onClick={() => {
            s.setRules({})
            setConfirmAll(false)
            toast('คืนค่าตั้งต้นทั้งหมดแล้ว')
          }}
        >
          ยืนยันคืนค่าตั้งต้นทุกหมวด
        </button>
      ) : (
        <button className="min-h-12 w-full rounded-xl border border-stone-300 font-semibold" onClick={() => setConfirmAll(true)}>
          คืนค่าตั้งต้นทั้งหมด
        </button>
      )}
    </div>
  )
}
