import { useMemo, useState } from 'react'
import { useApp } from '../../app-state'
import { byId, lineage, shortName } from '../../lib/genealogy'
import { timelineEntries, type TimelineEntry } from '../../lib/timeline'

export function TimelineView() {
  const app = useApp()
  const [mode, setMode] = useState<'story' | 'all'>('story')
  const entries = useMemo(() => timelineEntries(app.branch, mode), [app.branch, mode])
  const groups = useMemo(() => {
    const map = new Map<string, TimelineEntry[]>()
    for (const entry of entries) {
      const list = map.get(entry.yearLabel) ?? []
      list.push(entry)
      map.set(entry.yearLabel, list)
    }
    return [...map.entries()]
  }, [entries])

  return (
    <div className="h-full overflow-y-auto px-4 pb-28 pt-6 md:px-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between gap-3">
          <div>
            <p className="font-serif text-sm italic text-stovall">{lineage.earliest_documented_year}–2026</p>
            <h1 className="font-serif text-4xl">Timeline</h1>
          </div>
          <div className="flex rounded-full border border-line bg-white p-1 text-sm">
            <button className={`rounded-full px-3 py-1 ${mode === 'story' ? 'bg-ink text-[#F7F6F2]' : 'text-muted'}`} onClick={() => setMode('story')}>
              Stories
            </button>
            <button className={`rounded-full px-3 py-1 ${mode === 'all' ? 'bg-ink text-[#F7F6F2]' : 'text-muted'}`} onClick={() => setMode('all')}>
              All events
            </button>
          </div>
        </div>
        {groups.length === 0 && <p className="text-sm text-muted">Nothing in this branch for the current filter.</p>}
        <ol className="space-y-8">
          {groups.map(([year, items]) => (
            <li key={year} className="grid grid-cols-[76px_1fr] gap-3 md:grid-cols-[140px_1fr] md:gap-6">
              <div className="font-serif text-3xl leading-none text-[#2A2622] md:text-5xl">{year}</div>
              <div className="space-y-3 border-l border-line pl-5">
                {items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => item.personIds[0] && app.openPerson(item.personIds[0])}
                    className="relative block w-full rounded-2xl border border-line bg-white px-4 py-3 text-left"
                  >
                    <span className="absolute -left-[26px] top-5 h-2.5 w-2.5 rounded-full border border-[#E7E1D6] bg-[#C4B8A6]" />
                    <p className="font-serif text-2xl leading-tight">{item.title}</p>
                    <p className="mt-1 text-sm leading-6 text-[#3F3A34]">{item.text}</p>
                    {item.context && <p className="mt-2 text-xs italic text-muted">{item.context}</p>}
                    <p className="mt-2 text-xs text-faint">
                      {item.personIds
                        .map((id) => byId.get(id))
                        .filter((person) => person !== undefined)
                        .map((person) => shortName(person.name))
                        .join(' · ')}
                    </p>
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
