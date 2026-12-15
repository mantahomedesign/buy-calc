import { useCallback, useEffect, useRef, useState } from 'react'
import { useAppState } from './store/storage'
import { JobPage } from './pages/JobPage'
import { SavedJobs } from './pages/SavedJobs'
import { Settings } from './pages/Settings'

type Page = 'job' | 'jobs' | 'settings'
const PAGES: { id: Page; label: string; icon: string }[] = [
  { id: 'job', label: 'งาน', icon: 'M4 4h16v16H4zM8 9h8M8 13h8M8 17h5' },
  { id: 'jobs', label: 'งานที่บันทึก', icon: 'M5 3h14v18l-7-4-7 4z' },
  { id: 'settings', label: 'ตั้งค่า', icon: 'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4' },
]
const fromHash = (): Page => {
  const h = location.hash.slice(1)
  return h === 'jobs' || h === 'settings' ? h : 'job'
}

export default function App() {
  const s = useAppState()
  const [page, setPage] = useState<Page>(fromHash)
  const [msg, setMsg] = useState<string | null>(null)
  const timer = useRef<number>(0)

  useEffect(() => {
    const on = () => setPage(fromHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const go = useCallback((p: string) => {
    location.hash = p === 'job' ? '' : p
    setPage(p as Page)
    window.scrollTo(0, 0)
  }, [])
  const toast = useCallback((m: string) => {
    setMsg(m)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMsg(null), 2500)
  }, [])

  return (
    <div className="min-h-dvh bg-stone-50 text-stone-900">
      <header className="border-b-4 border-gold bg-stone-900 px-4 pt-[max(env(safe-area-inset-top),12px)] pb-3 text-white print:hidden">
        <h1 className="mx-auto max-w-3xl text-xl font-bold">
          คำนวณซื้อของ<span className="text-gold">ก่อสร้าง</span>
        </h1>
      </header>
      <main className="mx-auto max-w-3xl px-3 py-4">
        {page === 'job' && <JobPage s={s} toast={toast} />}
        {page === 'jobs' && <SavedJobs s={s} go={go} toast={toast} />}
        {page === 'settings' && <Settings s={s} toast={toast} />}
      </main>
      {msg && (
        <div role="status" className="fixed inset-x-0 bottom-36 z-40 mx-auto w-fit max-w-[90vw] rounded-full bg-stone-900 px-5 py-3 text-white shadow-lg print:hidden">
          {msg}
        </div>
      )}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white pb-[env(safe-area-inset-bottom)] print:hidden">
        <div className="mx-auto grid max-w-3xl grid-cols-3">
          {PAGES.map((p) => (
            <button key={p.id} onClick={() => go(p.id)} aria-current={page === p.id ? 'page' : undefined} className={`flex min-h-16 flex-col items-center justify-center gap-0.5 text-sm font-semibold ${page === p.id ? 'text-ox' : 'text-stone-500'}`}>
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={p.icon} />
              </svg>
              {p.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
