import { useEffect, useState } from 'react'

const show = (v: number | undefined) => (v === undefined || !Number.isFinite(v) ? '' : String(v))

/** ช่องตัวเลข: เปิดแป้นตัวเลขบนมือถือ (inputmode=decimal) รับทั้งจุดและจุลภาค */
export function NumInput({
  value,
  onChange,
  label,
  placeholder,
  suffix,
  className = '',
  hideLabel = false,
}: {
  value: number | undefined
  onChange: (v: number | undefined) => void
  label: string
  placeholder?: string
  suffix?: string
  className?: string
  hideLabel?: boolean
}) {
  const [s, setS] = useState(show(value))
  useEffect(() => {
    const parsed = parseFloat(s.replace(',', '.'))
    if (!(parsed === value || (s === '' && value === undefined))) setS(show(value))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])
  return (
    <label className={`block text-sm text-stone-600 ${className}`}>
      <span className={hideLabel ? "sr-only" : "block mb-1"}>{label}</span>
      <span className="flex items-center rounded-xl border border-stone-300 bg-white focus-within:ring-3 focus-within:ring-gold">
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          className="w-full min-h-12 bg-transparent px-3 text-lg text-stone-900 outline-none"
          value={s}
          placeholder={placeholder}
          onChange={(e) => {
            const t = e.target.value
            setS(t)
            const n = parseFloat(t.replace(',', '.'))
            onChange(t.trim() === '' || !Number.isFinite(n) ? undefined : n)
          }}
        />
        {suffix && <span className="pr-3 text-stone-500 whitespace-nowrap">{suffix}</span>}
      </span>
    </label>
  )
}
