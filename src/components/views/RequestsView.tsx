import { useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { useApp } from '../../app-state'
import { byId, shortName } from '../../lib/genealogy'
import {
  CATEGORY_LABEL,
  refreshSuggestions,
  subscribeSuggestions,
  suggestionSnapshot,
  updateSuggestion,
  type Suggestion,
  type SuggestionStatus,
} from '../../lib/suggestions'
import { SuggestForm } from '../SuggestForm'

export function RequestsView() {
  const app = useApp()
  const items = useSyncExternalStore(subscribeSuggestions, suggestionSnapshot, suggestionSnapshot)
  const [filter, setFilter] = useState<'all' | SuggestionStatus>('all')
  const [query, setQuery] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let live = true
    refreshSuggestions()
      .then(() => live && setError(null))
      .catch((reason: unknown) => live && setError(reason instanceof Error ? reason.message : 'The request book could not be reached.'))
      .finally(() => live && setLoading(false))
    return () => {
      live = false
    }
  }, [])

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return items.filter((item) => {
      if (filter !== 'all' && item.status !== filter) return false
      if (!needle) return true
      return `${item.submitted_by} ${item.person_name ?? ''} ${item.message} ${item.admin_note ?? ''} ${item.category}`.toLowerCase().includes(needle)
    })
  }, [items, filter, query])

  return (
    <div className="h-full overflow-y-auto px-4 pb-28 pt-6 md:px-10">
      <div className="mx-auto max-w-3xl">
        <p className="font-serif text-sm italic text-collett">For Fletcher and the family</p>
        <h1 className="mt-1 font-serif text-4xl md:text-5xl">Requests & Suggestions</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
          A correction, a missing date, or a memory that belongs in someone’s biography. What you send is shared with the family, newest first.
        </p>
        <div className="mt-6">
          <h2 className="font-serif text-2xl">Submit a request or memory</h2>
          <div className="mt-3">
            <SuggestForm />
          </div>
        </div>
        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-serif text-2xl">Family requests</h2>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search notes"
              className="w-full rounded-full border border-line bg-white px-3 py-2 text-sm outline-none sm:w-52"
            />
          </div>
          <div className="mt-3 flex gap-2">
            {(['all', 'open', 'resolved'] as const).map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-3 py-1 text-sm capitalize ${filter === item ? 'bg-ink text-[#F7F6F2]' : 'border border-line bg-white text-muted'}`}
              >
                {item}
              </button>
            ))}
          </div>
          {loading && <p className="mt-6 text-sm text-muted">Opening the request book…</p>}
          {error && (
            <div className="mt-6 rounded-2xl bg-[#F8E8E4] px-4 py-3 text-sm text-[#6E2E28]">
              <p>{error}</p>
              <button
                type="button"
                className="mt-2 underline"
                onClick={() => {
                  setLoading(true)
                  refreshSuggestions()
                    .then(() => setError(null))
                    .catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'The family request book could not be reached.'))
                    .finally(() => setLoading(false))
                }}
              >
                Try again
              </button>
            </div>
          )}
          {!loading && !error && visible.length === 0 && (
            <p className="mt-6 rounded-3xl border border-dashed border-line px-4 py-8 text-center text-sm leading-6 text-muted">
              No requests yet—be the first to suggest a correction or share a family memory!
            </p>
          )}
          <ul className="mt-4 space-y-3">
            {visible.map((item) => (
              <RequestCard key={item.id} item={item} onOpenPerson={(id) => byId.has(id) && app.openPerson(id)} />
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

function RequestCard({ item, onOpenPerson }: { item: Suggestion; onOpenPerson: (id: string) => void }) {
  const [note, setNote] = useState(item.admin_note ?? '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const when = new Date(item.created_at)
  const dateLabel = Number.isNaN(when.getTime()) ? item.created_at : when.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

  async function toggle() {
    setBusy(true)
    setError(null)
    try {
      await updateSuggestion(item.id, {
        status: item.status === 'open' ? 'resolved' : 'open',
        admin_note: note.trim() || undefined,
      })
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not update this request.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <li className="rounded-3xl border border-line bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#F8F1E4] px-2 py-0.5 text-[11px] text-[#7A5A28]">{CATEGORY_LABEL[item.category] ?? item.category}</span>
        <span className={`rounded-full px-2 py-0.5 text-[11px] ${item.status === 'open' ? 'bg-[#F8E8E4] text-[#6E2E28]' : 'bg-[#E7F2E4] text-[#234626]'}`}>
          {item.status === 'open' ? 'Open' : 'Resolved'}
        </span>
        <span className="text-xs text-muted">{dateLabel}</span>
      </div>
      <p className="mt-2 text-sm text-muted">From {item.submitted_by}</p>
      {item.person_id && byId.has(item.person_id) ? (
        <button type="button" className="mt-2 rounded-full border border-line px-3 py-1 text-left text-sm" onClick={() => onOpenPerson(item.person_id!)}>
          <span className="font-serif">{shortName(byId.get(item.person_id)!.name)}</span>
        </button>
      ) : (
        item.person_name && <p className="mt-2 font-serif text-sm">{item.person_name}</p>
      )}
      <p className="mt-3 whitespace-pre-wrap font-narrative text-[16px] leading-7">{item.message}</p>
      {item.admin_note && <p className="mt-3 rounded-2xl bg-[#F4F1EA] px-3 py-2 text-sm text-[#4A453E]">Note: {item.admin_note}</p>}
      <label className="mt-3 block text-sm">
        <span className="text-xs text-faint">A short note for the family (optional)</span>
        <input value={note} onChange={(event) => setNote(event.target.value)} className="mt-1 w-full rounded-2xl border border-line px-3 py-2 outline-none" />
      </label>
      {error && <p className="mt-2 text-sm text-[#6E2E28]">{error}</p>}
      <button type="button" disabled={busy} onClick={toggle} className="mt-3 rounded-full border border-line px-3 py-1.5 text-sm disabled:opacity-60">
        {busy ? 'Saving…' : item.status === 'open' ? 'Mark Resolved' : 'Reopen'}
      </button>
    </li>
  )
}
