import { useMemo, useState } from 'react'
import { useApp } from '../../app-state'
import { biographies } from '../../data/biographies'
import { byId, shortName } from '../../lib/genealogy'
import { SuggestForm } from '../SuggestForm'

const GENERATIONS = [1, 2, 3, 4]

export function BiographiesView() {
  const app = useApp()
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const [suggestId, setSuggestId] = useState<string | null>(null)
  const needle = query.trim().toLowerCase()

  const groups = useMemo(() => {
    return GENERATIONS.map((generation) => {
      const people = Object.keys(biographies)
        .map((id) => byId.get(id))
        .filter((person) => person && person.generation === generation)
        .filter((person) => {
          if (!person || !needle) return true
          const bio = biographies[person.id]
          return `${person.name} ${bio.summaryLine} ${bio.paragraphs.join(' ')}`.toLowerCase().includes(needle)
        })
      return { generation, people }
    })
  }, [needle])

  return (
    <div className="h-full overflow-y-auto px-4 pb-28 pt-6 md:px-10">
      <div className="mx-auto max-w-3xl">
        <p className="font-serif text-sm italic text-collett">Four generations</p>
        <h1 className="mt-1 font-serif text-4xl md:text-5xl">Biographies</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          A short life for each of the 48 people from Fletcher’s generation back to his great-grandparents’ brothers and sisters. Every sentence comes from the compiled record, except one note Fletcher added about his mother.
        </p>
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search a name or a place"
          className="mt-4 w-full rounded-full border border-line bg-white px-4 py-2.5 text-sm outline-none"
        />
        {groups.map((group) => (
          <section key={group.generation} className="mt-8">
            <h2 className="font-serif text-2xl">Generation {group.generation}</h2>
            <ul className="mt-3 space-y-3">
              {group.people.map((person) => {
                if (!person) return null
                const bio = biographies[person.id]
                const open = openId === person.id
                return (
                  <li key={person.id} className="rounded-3xl border border-line bg-white p-4 shadow-sm">
                    <button type="button" className="w-full text-left" onClick={() => setOpenId(open ? null : person.id)}>
                      <span className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-2 py-0.5 text-[11px] ${bio.side === 'Collett' ? 'bg-[#E3ECDD] text-[#2C4030]' : 'bg-[#F6E7D6] text-[#6A4124]'}`}>
                          {bio.side}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.12em] text-faint">Gen {person.generation}</span>
                      </span>
                      <span className="mt-1 block font-serif text-2xl leading-tight">{shortName(person.name)}</span>
                      <span className="mt-1 block text-sm leading-6 text-muted">{bio.summaryLine}</span>
                    </button>
                    {open && (
                      <div className="mt-4 space-y-3 border-t border-line pt-4">
                        {bio.paragraphs.map((paragraph) => (
                          <p key={paragraph.slice(0, 40)} className="font-narrative text-[16px] leading-7">
                            {paragraph}
                          </p>
                        ))}
                        <dl className="grid gap-2 sm:grid-cols-2">
                          {bio.lifeHighlights.map((row) => (
                            <div key={row.label} className="rounded-2xl bg-[#F7F4EE] px-3 py-2">
                              <dt className="text-[11px] uppercase tracking-[0.12em] text-faint">{row.label}</dt>
                              <dd className="text-sm">{row.value}</dd>
                            </div>
                          ))}
                        </dl>
                        <div className="flex flex-wrap gap-2">
                          <button type="button" className="rounded-full bg-ink px-3 py-1.5 text-sm text-[#F7F6F2]" onClick={() => app.openPerson(person.id)}>
                            Open profile
                          </button>
                          <button type="button" className="rounded-full border border-line px-3 py-1.5 text-sm" onClick={() => setSuggestId(suggestId === person.id ? null : person.id)}>
                            Add a memory or bio detail
                          </button>
                        </div>
                        {suggestId === person.id && (
                          <SuggestForm
                            compact
                            lockPerson
                            personId={person.id}
                            personName={shortName(person.name)}
                            defaultCategory="biography"
                            categories={['biography', 'correction']}
                          />
                        )}
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
