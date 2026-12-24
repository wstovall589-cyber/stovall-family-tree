import { useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { useApp } from '../app-state'
import { artifacts } from '../lib/artifacts'
import {
  BRANCH_SHORT,
  branchOf,
  lineage,
  lineageStats,
  lifespan,
  people,
  relationshipLabel,
  searchPeople,
  shortName,
} from '../lib/genealogy'
import { places } from '../lib/places'
import { timelineEntries } from '../lib/timeline'
import { personHasArchive } from '../lib/archive'
import { openSuggestionCount, refreshSuggestions, subscribeSuggestions } from '../lib/suggestions'
import { ArchiveMark } from './ui'
import type { AppView, BranchFilter } from '../types'

const VIEWS: { id: AppView; label: string; short: string; icon: ReactNode }[] = [
  { id: 'tree', label: 'Tree', short: 'Tree', icon: <TreeIcon /> },
  { id: 'biographies', label: 'Biographies (4 Gen)', short: 'Bios', icon: <BookIcon /> },
  { id: 'artifacts', label: 'Artifacts', short: 'Archive', icon: <ArchiveIcon /> },
  { id: 'requests', label: 'Requests & Suggestions', short: 'Requests', icon: <NoteIcon /> },
  { id: 'timeline', label: 'Timeline', short: 'Time', icon: <TimeIcon /> },
  { id: 'places', label: 'Places', short: 'Map', icon: <PinIcon /> },
  { id: 'summary', label: 'Summary', short: 'Summary', icon: <BookIcon /> },
]

export function Header() {
  const app = useApp()
  const [about, setAbout] = useState(false)
  const [plus, setPlus] = useState(false)
  const plusRef = useRef<HTMLDivElement>(null)
  const shortcut = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!plusRef.current?.contains(event.target as Node)) setPlus(false)
    }
    window.addEventListener('mousedown', close)
    return () => window.removeEventListener('mousedown', close)
  }, [])

  return (
    <header className="z-30 flex flex-wrap items-center gap-2 border-b border-line/90 bg-[#F7F6F2]/90 px-3 py-2.5 backdrop-blur md:px-5">
      <div className="relative">
        <button
          className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm shadow-sm"
          onClick={() => setAbout((open) => !open)}
          aria-expanded={about}
        >
          <span className="font-serif text-[17px] leading-none">Stovall Family</span>
          <Chevron />
        </button>
        {about && (
          <div className="absolute left-0 top-12 z-40 w-72 rounded-2xl border border-line bg-paper p-4 shadow-float">
            <p className="font-serif text-xl">The Stovall Family Tree</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              Compiled {lineage.compiled_date} for {lineage.subject}. {lineageStats().generations} generations, {lineageStats().people} people, {lineageStats().stops} migration stops, from {lineage.earliest_documented_place}. {lineageStats().verified} verified, {lineageStats().probable} probable, {lineageStats().needsConfirmation} needs confirmation.
            </p>
            <button
              className="mt-3 text-sm underline decoration-[#E0D5C8] underline-offset-4"
              onClick={() => {
                app.setView('summary')
                app.setChapter('frontiers')
                setAbout(false)
              }}
            >
              Open research frontiers
            </button>
          </div>
        )}
      </div>

      <div className="hidden items-center rounded-full border border-line bg-white px-3 py-1.5 text-[12px] text-muted shadow-sm md:flex">
        {lineage.generations_traced_verified_or_probable} Generations · {lineage.earliest_documented_year}–2026 ·{' '}
        {people.length} People
      </div>

      <div className="order-last flex w-full gap-1 overflow-x-auto no-scrollbar md:order-none md:ml-1 md:w-auto">
        {(
          [['all', 'All'], ...BRANCH_SHORT.map((branch) => [branch.id, branch.label] as [BranchFilter, string])] as [BranchFilter, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => app.setBranch(id)}
            className={`shrink-0 rounded-full px-3 py-1.5 text-[13px] ${
              app.branch === id ? 'bg-ink text-[#F7F6F2]' : 'text-muted hover:bg-white hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="order-last -mt-0.5 w-full text-[11px] tracking-wide text-muted md:hidden">
        {lineage.generations_traced_verified_or_probable} generations · {lineage.earliest_documented_year}–2026 · {people.length} people
      </p>

      <div className="ml-auto flex items-center gap-2">
        <a
          href="/stovall-family.ged"
          download="stovall-family.ged"
          className="hidden rounded-full border border-line bg-white px-3 py-1.5 text-sm text-muted shadow-sm md:inline-flex"
        >
          GEDCOM
        </a>
        <button
          className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm text-muted shadow-sm"
          onClick={() => app.setPalette(true)}
        >
          <SearchIcon />
          <span className="hidden sm:inline">Search</span>
          <kbd className="rounded-md bg-[#F3F1EC] px-1.5 py-0.5 text-[10px] tracking-wide text-ink">{shortcut}</kbd>
        </button>
        <div className="relative" ref={plusRef}>
          <button
            aria-label="Add to this browser"
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-lg shadow-sm"
            onClick={() => setPlus((open) => !open)}
          >
            +
          </button>
          {plus && (
            <div className="absolute right-0 top-11 z-40 w-56 rounded-2xl border border-line bg-paper p-1.5 shadow-float">
              <button
                className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F4F1EA]"
                onClick={() => {
                  app.setPhotoOpen(true)
                  setPlus(false)
                }}
              >
                Add a family photograph
              </button>
              <button
                className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F4F1EA]"
                onClick={() => {
                  app.openPerson(app.personId ?? 'gen1-william-fletcher-stovall-iii')
                  setPlus(false)
                }}
              >
                Write a family note
              </button>
              <a href="/stovall-family.ged" download="stovall-family.ged" className="block rounded-xl px-3 py-2 text-sm hover:bg-[#F4F1EA]">
                Download GEDCOM
              </a>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export function Nav() {
  const { view, setView } = useApp()
  const openCount = useSyncExternalStore(subscribeSuggestions, openSuggestionCount, () => 0)
  useEffect(() => {
    refreshSuggestions().catch(() => undefined)
  }, [])
  return (
    <nav className="absolute bottom-3 left-3 right-3 z-30 md:bottom-4 md:left-5 md:right-auto" aria-label="Views">
      <div className="flex w-full items-center gap-0.5 overflow-x-auto no-scrollbar rounded-full border border-line bg-[#F3F1EB]/95 p-1 shadow-float backdrop-blur md:w-auto">
        {VIEWS.map((item) => {
          const active = view === item.id
          return (
            <button
              key={item.id}
              aria-label={item.label}
              onClick={() => setView(item.id)}
              className={`relative flex shrink-0 items-center justify-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] md:gap-1.5 md:px-3 md:text-[13px] ${
                active ? 'bg-white text-ink shadow-sm' : 'text-[#6E685F] hover:text-ink'
              }`}
            >
              {item.icon}
              <span className="md:hidden">{item.short}</span>
              <span className="hidden md:inline">{item.label}</span>
              {item.id === 'requests' && openCount > 0 && (
                <span className="grid min-w-4 place-items-center rounded-full bg-[#C4A15A] px-1 text-[10px] leading-4 text-[#1F1C18]">{openCount}</span>
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}

interface Hit {
  id: string
  group: string
  title: string
  subtitle: string
  run: () => void
}

export function CommandPalette() {
  const app = useApp()
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (app.palette) {
      setQuery('')
      setCursor(0)
      setTimeout(() => inputRef.current?.focus(), 20)
    }
  }, [app.palette])

  const hits = useMemo(() => buildHits(query, app), [query, app])

  useEffect(() => setCursor(0), [query])

  if (!app.palette) return null

  return (
    <div className="absolute inset-0 z-50 bg-[#1c1916]/35 px-3 pt-[10vh] backdrop-blur-[2px]" onClick={() => app.setPalette(false)}>
      <div
        role="dialog"
        aria-label="Search the record"
        className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-paper shadow-float"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <SearchIcon />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                setCursor((value) => Math.min(value + 1, Math.max(hits.length - 1, 0)))
              }
              if (event.key === 'ArrowUp') {
                event.preventDefault()
                setCursor((value) => Math.max(value - 1, 0))
              }
              if (event.key === 'Enter' && hits[cursor]) hits[cursor].run()
            }}
            placeholder="People, places, events, records"
            className="h-12 w-full bg-transparent font-serif text-lg outline-none placeholder:text-[#B3ADA4]"
          />
        </div>
        <ul className="max-h-[50vh] overflow-y-auto p-2">
          {hits.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nothing in the compiled record matches.</li>}
          {hits.map((hit, index) => (
            <li key={hit.id}>
              <button
                className={`flex w-full items-baseline gap-3 rounded-xl px-3 py-2 text-left ${index === cursor ? 'bg-[#F4F1EA]' : ''}`}
                onMouseEnter={() => setCursor(index)}
                onClick={hit.run}
              >
                <span className="w-[4.5rem] shrink-0 text-[10px] uppercase tracking-[0.08em] text-faint">{hit.group}</span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 truncate font-serif text-[17px] leading-tight">
                    {hit.title}
                    {hit.group === 'People' && personHasArchive(hit.id) && <ArchiveMark />}
                  </span>
                  <span className="block truncate text-xs text-muted">{hit.subtitle}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function buildHits(query: string, app: ReturnType<typeof useApp>): Hit[] {
  const needle = query.trim().toLowerCase()
  if (!needle) {
    return people.slice(0, 6).map((person) => ({
      id: person.id,
      group: 'People',
      title: shortName(person.name),
      subtitle: relationshipLabel(person),
      run: () => app.openPerson(person.id),
    }))
  }
  const peopleHits: Hit[] = searchPeople(needle)
    .slice(0, 6)
    .map((person) => ({
      id: person.id,
      group: 'People',
      title: shortName(person.name),
      subtitle: `${relationshipLabel(person)} · ${lifespan(person)} · ${branchOf(person)}`,
      run: () => app.openPerson(person.id),
    }))
  const placeHits: Hit[] = places
    .filter((place) => `${place.stop.place} ${place.stop.summary}`.toLowerCase().includes(needle))
    .slice(0, 4)
    .map((place) => ({
      id: `place-${place.index}`,
      group: 'Places',
      title: place.stop.place,
      subtitle: place.stop.year_range,
      run: () => app.openPlace(place.index),
    }))
  const eventHits: Hit[] = timelineEntries('all', 'story')
    .filter((entry) => `${entry.title} ${entry.text}`.toLowerCase().includes(needle))
    .slice(0, 4)
    .map((entry) => ({
      id: entry.id,
      group: 'Events',
      title: entry.title,
      subtitle: entry.yearLabel,
      run: () => {
        app.setView('timeline')
        if (entry.personIds[0]) app.openPerson(entry.personIds[0])
      },
    }))
  const recordHits: Hit[] = artifacts
    .filter((artifact) => `${artifact.title} ${artifact.summary} ${artifact.excerpt}`.toLowerCase().includes(needle))
    .slice(0, 4)
    .map((artifact) => ({
      id: artifact.id,
      group: 'Records',
      title: artifact.title,
      subtitle: artifact.dateLabel,
      run: () => app.openArtifact(artifact.id),
    }))
  return [...peopleHits, ...placeHits, ...eventHits, ...recordHits]
}

export function PhotoDialog() {
  const app = useApp()
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [personId, setPersonId] = useState<string>('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (app.photoOpen) {
      setTitle('')
      setNote('')
      setError('')
      setPersonId(app.personId ?? '')
    }
  }, [app.photoOpen, app.personId])

  if (!app.photoOpen) return null

  return (
    <div className="absolute inset-0 z-50 grid place-items-center bg-[#1c1916]/40 px-4" onClick={() => app.setPhotoOpen(false)}>
      <form
        className="w-full max-w-md rounded-2xl border border-line bg-paper p-5 shadow-float"
        onClick={(event) => event.stopPropagation()}
        onSubmit={async (event) => {
          event.preventDefault()
          const input = event.currentTarget.elements.namedItem('photo') as HTMLInputElement
          const file = input.files?.[0]
          if (!file) {
            setError('Choose a photograph from this device.')
            return
          }
          if (file.size > 8_000_000) {
            setError('Please choose an image under 8 MB. It stays in this browser.')
            return
          }
          await app.savePhoto({ file, title, note, personId: personId || null })
          app.setPhotoOpen(false)
          app.setView('artifacts')
        }}
      >
        <h2 className="font-serif text-2xl">Add a family photograph</h2>
        <p className="mt-1 text-sm text-muted">Stored only in this browser. It is not added to the historical record.</p>
        <label className="mt-4 block text-xs uppercase tracking-[0.14em] text-faint">
          Photograph
          <input name="photo" type="file" accept="image/*" className="mt-1 block w-full text-sm" />
        </label>
        <label className="mt-3 block text-xs uppercase tracking-[0.14em] text-faint">
          Title
          <input value={title} onChange={(event) => setTitle(event.target.value)} className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm" />
        </label>
        <label className="mt-3 block text-xs uppercase tracking-[0.14em] text-faint">
          Note
          <textarea value={note} onChange={(event) => setNote(event.target.value)} rows={3} className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm" />
        </label>
        <label className="mt-3 block text-xs uppercase tracking-[0.14em] text-faint">
          Link to a person
          <select value={personId} onChange={(event) => setPersonId(event.target.value)} className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm">
            <option value="">No one in particular</option>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {shortName(person.name)}
              </option>
            ))}
          </select>
        </label>
        {error && <p className="mt-3 text-sm text-[#8C3A32]">{error}</p>}
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" className="rounded-full px-3 py-2 text-sm text-muted" onClick={() => app.setPhotoOpen(false)}>
            Cancel
          </button>
          <button type="submit" className="rounded-full bg-ink px-4 py-2 text-sm text-[#F7F6F2]">
            Save on this device
          </button>
        </div>
      </form>
    </div>
  )
}

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}
function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" aria-hidden="true">
      <circle cx="6.5" cy="6.5" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <path d="M10 10.2 13 13" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}
function TreeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M7 12 V7 M7 7 3.5 4 M7 7l3.5-3" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="7" cy="12" r="1" fill="currentColor" />
    </svg>
  )
}
function ArchiveIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="2" y="2.5" width="10" height="9" rx="1" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M2 5.5h10" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}
function TimeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 4.5V7l2 1.4" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}
function PinIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M7 12.2S3.2 8.2 3.2 5.7a3.8 3.8 0 0 1 7.6 0C10.8 8.2 7 12.2 7 12.2Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="7" cy="5.7" r="1.1" fill="currentColor" />
    </svg>
  )
}
function NoteIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <rect x="3" y="2" width="8" height="10" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M5 5.2h4M5 7.2h4M5 9.2h2.5" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  )
}
function BookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3 2.5h5.2A2.3 2.3 0 0 1 11 4.8V11.5H5.2A2.2 2.2 0 0 0 3 11.5Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M3 2.5v9" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}
