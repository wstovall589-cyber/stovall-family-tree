import { useMemo, useState, type FormEvent } from 'react'
import { people, shortName } from '../lib/genealogy'
import { CATEGORY_LABEL, createSuggestion, rememberedName, type SuggestionCategory } from '../lib/suggestions'

const ALL_CATEGORIES = Object.keys(CATEGORY_LABEL) as SuggestionCategory[]

export function SuggestForm({
  personId,
  personName,
  lockPerson = false,
  categories = ALL_CATEGORIES,
  defaultCategory = 'biography',
  compact = false,
  onSubmitted,
}: {
  personId?: string | null
  personName?: string | null
  lockPerson?: boolean
  categories?: SuggestionCategory[]
  defaultCategory?: SuggestionCategory
  compact?: boolean
  onSubmitted?: () => void
}) {
  const [name, setName] = useState(rememberedName)
  const [category, setCategory] = useState<SuggestionCategory>(categories.includes(defaultCategory) ? defaultCategory : categories[0])
  const [message, setMessage] = useState('')
  const [query, setQuery] = useState('')
  const [picked, setPicked] = useState<{ id: string | null; name: string } | null>(
    lockPerson ? { id: personId ?? null, name: personName ?? 'General / Whole Tree' } : null,
  )
  const [openList, setOpenList] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return people.slice(0, 8)
    return people.filter((person) => person.name.toLowerCase().includes(needle) || person.id.includes(needle)).slice(0, 8)
  }, [query])

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    setDone(false)
    if (!name.trim() || !message.trim()) {
      setError('Please add your name and a note.')
      return
    }
    setBusy(true)
    try {
      await createSuggestion({
        submitted_by: name.trim(),
        person_id: lockPerson ? personId : picked?.id,
        person_name: lockPerson ? personName : picked?.name,
        category,
        message: message.trim(),
      })
      setMessage('')
      setDone(true)
      onSubmitted?.()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'The request book could not be reached.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className={`space-y-3 ${compact ? '' : 'rounded-3xl border border-line bg-white p-4 shadow-sm'}`}>
      <label className="block text-sm">
        <span className="text-xs uppercase tracking-[0.14em] text-faint">Your name</span>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          autoComplete="name"
          className="mt-1 w-full rounded-2xl border border-line bg-[#FBFAF7] px-3 py-2.5 outline-none"
          placeholder="How should the family see this?"
        />
      </label>
      {!lockPerson && (
        <div className="relative text-sm">
          <span className="text-xs uppercase tracking-[0.14em] text-faint">About who?</span>
          <input
            value={openList ? query : (picked?.name ?? '')}
            onFocus={() => {
              setOpenList(true)
              setQuery('')
            }}
            onChange={(event) => {
              setQuery(event.target.value)
              setOpenList(true)
              setPicked(null)
            }}
            placeholder="Search a name, or leave this for the whole tree"
            className="mt-1 w-full rounded-2xl border border-line bg-[#FBFAF7] px-3 py-2.5 outline-none"
          />
          {openList && (
            <ul className="absolute z-20 mt-1 max-h-52 w-full overflow-y-auto rounded-2xl border border-line bg-white p-1 shadow-float">
              <li>
                <button
                  type="button"
                  className="block w-full rounded-xl px-3 py-2 text-left hover:bg-[#F4F1EA]"
                  onClick={() => {
                    setPicked(null)
                    setOpenList(false)
                    setQuery('')
                  }}
                >
                  General / Whole Tree
                </button>
              </li>
              {matches.map((person) => (
                <li key={person.id}>
                  <button
                    type="button"
                    className="block w-full rounded-xl px-3 py-2 text-left hover:bg-[#F4F1EA]"
                    onClick={() => {
                      setPicked({ id: person.id, name: shortName(person.name) })
                      setOpenList(false)
                      setQuery('')
                    }}
                  >
                    <span className="font-serif">{shortName(person.name)}</span>
                    <span className="ml-2 text-xs text-muted">Gen {person.generation}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {lockPerson && personName && <p className="text-sm text-muted">About {personName}</p>}
      <label className="block text-sm">
        <span className="text-xs uppercase tracking-[0.14em] text-faint">Type</span>
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value as SuggestionCategory)}
          className="mt-1 w-full rounded-2xl border border-line bg-[#FBFAF7] px-3 py-2.5 outline-none"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {CATEGORY_LABEL[item]}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm">
        <span className="text-xs uppercase tracking-[0.14em] text-faint">Details</span>
        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
          rows={compact ? 4 : 5}
          placeholder="A date to correct, a memory, a missing parent, or a story only the family knows."
          className="mt-1 w-full rounded-2xl border border-line bg-[#FBFAF7] px-3 py-2.5 font-narrative text-[16px] leading-7 outline-none"
        />
      </label>
      {error && <p className="rounded-2xl bg-[#F8E8E4] px-3 py-2 text-sm text-[#6E2E28]">{error}</p>}
      {done && <p className="rounded-2xl bg-[#E7F2E4] px-3 py-2 text-sm text-[#234626]">Saved. It is in the family request book.</p>}
      <button type="submit" disabled={busy} className="w-full rounded-full bg-ink px-4 py-2.5 text-sm text-[#F7F6F2] disabled:opacity-60">
        {busy ? 'Sending…' : 'Submit'}
      </button>
    </form>
  )
}
