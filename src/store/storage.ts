import { useCallback, useEffect, useState } from 'react'
import type { RuleOverrides } from '../data/rules'
import type { SiteId } from '../data/sites'
import type { AreaMode, OptValue, TopicId } from '../data/topics'
import type { Job } from '../calc/types'
import type { Prices } from '../calc/merge'

const K = {
  draft: 'bc.draft',
  jobs: 'bc.jobs',
  prices: 'bc.prices',
  rules: 'bc.rules',
  last: 'bc.last',
}

export interface LastPicks {
  site: Partial<Record<TopicId, SiteId>>
  opts: Partial<Record<TopicId, Record<string, OptValue>>>
  mode: Partial<Record<TopicId, AreaMode>>
}

function read<T>(key: string, fallback: T): T {
  try {
    const s = localStorage.getItem(key)
    return s ? (JSON.parse(s) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v))
  } catch {
    /* ที่เก็บเต็มหรือถูกปิด: ใช้งานต่อได้แต่ไม่จำค่า */
  }
}

/** state ที่จำไว้ในเครื่อง (localStorage) */
export function usePersisted<T>(key: keyof typeof K, fallback: () => T) {
  const [v, setV] = useState<T>(() => read(K[key], fallback()))
  useEffect(() => write(K[key], v), [key, v])
  return [v, setV] as const
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)

export const newJob = (): Job => ({ id: uid(), name: '', updated: Date.now(), entries: [{ id: uid(), topic: null, site: 'dry', areas: [], opts: {}, waste: null }] })

export function useAppState() {
  const [draft, setDraft] = usePersisted<Job>('draft', newJob)
  const [jobs, setJobs] = usePersisted<Job[]>('jobs', () => [])
  const [prices, setPrices] = usePersisted<Prices>('prices', () => ({}))
  const [rules, setRules] = usePersisted<RuleOverrides>('rules', () => ({}))
  const [last, setLast] = usePersisted<LastPicks>('last', () => ({ site: {}, opts: {}, mode: {} }))

  const saveJob = useCallback(() => {
    const j = { ...draft, updated: Date.now() }
    setDraft(j)
    setJobs((js) => [j, ...js.filter((x) => x.id !== j.id)])
  }, [draft, setDraft, setJobs])

  return { draft, setDraft, jobs, setJobs, prices, setPrices, rules, setRules, last, setLast, saveJob }
}

export type AppState = ReturnType<typeof useAppState>
