import type { TopicId } from '../data/topics'

const P: Record<TopicId, string> = {
  roofMetal: 'M2 12 12 4l10 8M5 10v10h14V10M7 8.3v3M10 6v3M14 6v3M17 8.3v3',
  roofVinyl: 'M2 12 12 4l10 8M5 10v10h14V10M4 11l8-6 8 6',
  tileFloor: 'M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18',
  tileWall: 'M3 3h18v18H3zM3 8h18M3 13h18M3 18h18M8 3v5M16 3v5M12 8v5M8 13v5M16 13v5M12 18v3',
  paintInt: 'M4 4h13v5H4zM17 6.5h3v6h-8v3M11 15.5h2v6h-2zM6 9v0',
  paintExt: 'M4 4h13v5H4zM17 6.5h3v6h-8v3M11 15.5h2v6h-2zM2 20l3-3M20 20l-2-2',
  wpRoof: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11zM9 14l2 2 4-4',
  wpBath: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11zM9.5 15.5a3 3 0 0 0 3 2',
  gypsum: 'M2 7h20M4 7v2h16V7M7 3v4M17 3v4M2 13h20M5 17h3M10 17h4M16 17h3',
  fence: 'M5 21V6l1.5-2L8 6v15M11 21V6l1.5-2L14 6v15M17 21V6l1.5-2L20 6v15M3 10h19M3 17h19',
  concrete: 'M2 15l10-5 10 5-10 5zM2 15v3l10 5 10-5v-3M7 12.5l5 2.5 5-2.5',
}

export function TopicIcon({ id, className = 'size-8' }: { id: TopicId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={P[id]} />
    </svg>
  )
}
