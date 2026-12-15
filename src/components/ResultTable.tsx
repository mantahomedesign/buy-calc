import { useState } from 'react'
import { fmt, money } from '../calc/format'
import type { Row } from '../calc/types'
import { MATERIALS } from '../data/materials'
import { NumInput } from './NumInput'

const COLS = 'sm:grid sm:grid-cols-[minmax(0,1fr)_6.5rem_5.5rem_4rem_7.5rem_6rem] sm:items-center sm:gap-2'

export function ResultTable({ rows, total, onPrice }: { rows: Row[]; total: number; onPrice: (mat: string, v: number | undefined) => void }) {
  const [open, setOpen] = useState<string | null>(null)
  if (!rows.length) return <p className="rounded-2xl bg-stone-100 p-4 text-stone-600">กรอกพื้นที่แล้วรายการของจะขึ้นที่นี่ทันที</p>
  return (
    <div>
      <div className={`hidden border-b border-stone-300 pb-2 text-sm text-stone-500 ${COLS}`}>
        <span>รายการ</span>
        <span className="text-right">คำนวณได้</span>
        <span className="text-right">ต้องซื้อ</span>
        <span>หน่วย</span>
        <span className="text-right">ราคา/หน่วย</span>
        <span className="text-right">รวมเงิน</span>
      </div>
      <ul>
        {rows.map((r) => {
          const isOpen = open === r.key
          const perM = MATERIALS[r.mat]?.perMetre
          return (
            <li key={r.key} className="border-b border-stone-200 py-3">
              <div className={COLS}>
                <button className="w-full text-left sm:contents" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : r.key)}>
                  <span className="flex items-start justify-between gap-3 sm:block">
                    <span className="font-semibold leading-snug">
                      {r.name}
                      <span className="ml-1 text-sm font-normal text-ox underline decoration-dotted print:hidden">{isOpen ? 'ซ่อนที่มา' : 'ที่มา'}</span>
                    </span>
                    <span className="text-lg font-bold whitespace-nowrap sm:hidden">{money(r.amount)} ฿</span>
                  </span>
                  <span className="mt-1 block text-sm text-stone-600 sm:mt-0 sm:text-right sm:text-[15px] sm:text-stone-800">
                    <span className="sm:hidden">คำนวณได้ </span>
                    {fmt(r.raw)} {r.rawUnit}
                    <span className="sm:hidden">
                      {' → ซื้อ '}
                      <b className="text-lg text-stone-900">
                        {fmt(r.buy)} {r.unit}
                      </b>
                    </span>
                  </span>
                  <span className="hidden text-right text-lg font-bold sm:block">{fmt(r.buy)}</span>
                  <span className="hidden sm:block">{r.unit}</span>
                </button>
                <div className="mt-2 flex items-center gap-2 sm:mt-0 sm:block">
                  <span className="text-sm text-stone-600 sm:hidden">ราคา/{perM ? 'ม.' : r.unit}</span>
                  <NumInput
                    className="w-32 sm:w-full"
                    label={`ราคา ${r.name}`}
                    hideLabel
                    suffix={perM ? '/ม.' : undefined}
                    value={r.basePrice}
                    onChange={(v) => onPrice(r.mat, v)}
                  />
                </div>
                <span className="hidden text-right font-semibold sm:block">{money(r.amount)}</span>
              </div>
              {isOpen && <p className="mt-2 rounded-xl bg-hi/60 p-3 text-[15px] leading-relaxed text-stone-900">{r.formula}</p>}
            </li>
          )
        })}
      </ul>
      <div className="flex items-baseline justify-between pt-3">
        <span className="font-semibold">ยอดรวม {rows.length} รายการ</span>
        <span className="text-2xl font-bold">{money(total)} บาท</span>
      </div>
    </div>
  )
}

