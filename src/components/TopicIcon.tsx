import type { ReactNode } from 'react'
import type { TopicId } from '../data/topics'

// ไอคอนเส้นมน: มุมโค้ง ปลายเส้นมน ใช้ร่วมกับวงกลมพื้นทองอ่อน
const I: Record<TopicId, ReactNode> = {
  roofMetal: (
    <>
      <path d="M3 11.5 11 5.2a1.6 1.6 0 0 1 2 0l8 6.3" />
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5" />
      <path d="M8.5 11v3M12 8.5v3M15.5 11v3" />
    </>
  ),
  roofVinyl: (
    <>
      <path d="M3 11.5 11 5.2a1.6 1.6 0 0 1 2 0l8 6.3" />
      <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5" />
      <path d="M5 9.5c2-1 3 1 5 0s3-1 4 0 3 1 5 0" />
    </>
  ),
  tileFloor: (
    <>
      <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" />
      <rect x="13" y="3.5" width="7.5" height="7.5" rx="2" />
      <rect x="3.5" y="13" width="7.5" height="7.5" rx="2" />
      <rect x="13" y="13" width="7.5" height="7.5" rx="2" />
    </>
  ),
  tileWall: (
    <>
      <rect x="3" y="4" width="8" height="4.5" rx="1.5" />
      <rect x="13" y="4" width="8" height="4.5" rx="1.5" />
      <rect x="3" y="10" width="4" height="4.5" rx="1.5" />
      <rect x="9" y="10" width="8" height="4.5" rx="1.5" />
      <rect x="19" y="10" width="2" height="4.5" rx="1" />
      <rect x="3" y="16" width="8" height="4.5" rx="1.5" />
      <rect x="13" y="16" width="8" height="4.5" rx="1.5" />
    </>
  ),
  paintInt: (
    <>
      <rect x="3.5" y="3.5" width="13" height="5.5" rx="2.5" />
      <path d="M16.5 6.2h2a1.5 1.5 0 0 1 1.5 1.5v2.6a1.5 1.5 0 0 1-1.5 1.5H12a1.5 1.5 0 0 0-1.5 1.5v1" />
      <rect x="9" y="14.5" width="3" height="6.5" rx="1.5" />
    </>
  ),
  paintExt: (
    <>
      <rect x="3.5" y="3.5" width="13" height="5.5" rx="2.5" />
      <path d="M16.5 6.2h2a1.5 1.5 0 0 1 1.5 1.5v2.6a1.5 1.5 0 0 1-1.5 1.5H12a1.5 1.5 0 0 0-1.5 1.5v1" />
      <rect x="9" y="14.5" width="3" height="6.5" rx="1.5" />
      <circle cx="18.5" cy="17.5" r="2.5" />
    </>
  ),
  wpRoof: (
    <>
      <path d="M12 3.5c2.6 3.1 5.5 6.6 5.5 10a5.5 5.5 0 0 1-11 0c0-3.4 2.9-6.9 5.5-10Z" />
      <path d="m9.5 13.8 1.8 1.8 3.3-3.4" />
    </>
  ),
  wpBath: (
    <>
      <path d="M12 3.5c2.6 3.1 5.5 6.6 5.5 10a5.5 5.5 0 0 1-11 0c0-3.4 2.9-6.9 5.5-10Z" />
      <path d="M9.8 14.5a2.4 2.4 0 0 0 2.2 2" />
    </>
  ),
  gypsum: (
    <>
      <rect x="3" y="8" width="18" height="4" rx="2" />
      <path d="M7 3.5V8M17 3.5V8" />
      <circle cx="7" cy="16.5" r="1.2" />
      <circle cx="12" cy="16.5" r="1.2" />
      <circle cx="17" cy="16.5" r="1.2" />
    </>
  ),
  fence: (
    <>
      <path d="M5 20.5V7.5a1.5 1.5 0 0 1 3 0v13M10.5 20.5V6a1.5 1.5 0 0 1 3 0v14.5M16 20.5V7.5a1.5 1.5 0 0 1 3 0v13" />
      <path d="M3.5 11h17M3.5 16.5h17" />
    </>
  ),
  concrete: (
    <>
      <path d="M3.8 13.6 11 9.9a2.2 2.2 0 0 1 2 0l7.2 3.7a.8.8 0 0 1 0 1.4L13 18.7a2.2 2.2 0 0 1-2 0L3.8 15a.8.8 0 0 1 0-1.4Z" />
      <path d="M3.5 15.3v1.9c0 .4.2.7.5.9l7 3.6a2.2 2.2 0 0 0 2 0l7-3.6c.3-.2.5-.5.5-.9v-1.9" />
      <path d="M12 3.5v3.5M9.5 5.5 12 7l2.5-1.5" />
    </>
  ),
}

export function TopicIcon({ id, className = 'size-8' }: { id: TopicId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {I[id]}
    </svg>
  )
}
