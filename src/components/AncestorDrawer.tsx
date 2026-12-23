import { useEffect, useState, type ReactNode } from 'react'
import { useApp } from '../app-state'
import {
  byId,
  formatDate,
  isLiving,
  lifespanLong,
  monogram,
  namedChildren,
  pathToRoot,
  profileChildren,
  familySearchUrl,
  relationshipLabel,
  resolvedParents,
  ROOT_ID,
  shortName,
  siblingRecords,
  spousePerson,
  unresolvedParents,
} from '../lib/genealogy'
import { photosForPerson } from '../lib/archive'
import { timelineEntries } from '../lib/timeline'
import { ConfidenceBadge, SourceLink } from './ui'

type Tab = 'story' | 'family' | 'sources' | 'notes'

export function AncestorDrawer() {
  const app = useApp()
  const person = app.personId ? byId.get(app.personId) : undefined
  const [tab, setTab] = useState<Tab>('story')
  useEffect(() => setTab('story'), [app.personId])

  return (
    <aside
      aria-hidden={!person}
      className={`absolute inset-y-0 right-0 z-40 flex w-full max-w-[440px] flex-col border-l border-line bg-[#FBFAF7] shadow-drawer transition-transform duration-300 ${
        person ? 'translate-x-0' : 'pointer-events-none translate-x-full'
      }`}
    >
      {person && (
        <>
          <div className="border-b border-line px-5 pb-3 pt-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <Portrait id={person.id} name={person.name} />
                <div className="min-w-0">
                  <h2 className="font-serif text-[28px] leading-[1.05]">{shortName(person.name)}</h2>
                  <p className="mt-1 text-sm text-muted">
                    {relationshipLabel(person)} · {lifespanLong(person)}
                  </p>
                </div>
              </div>
              <button aria-label="Close" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-lg text-muted hover:bg-[#F1EEE8]" onClick={app.closePerson}>
                ×
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <ConfidenceBadge confidence={person.confidence} />
              <span className="text-xs uppercase tracking-[0.14em] text-faint">Generation {person.generation}</span>
              {person.familysearch_pid && (
                <a
                  href={familySearchUrl(person.familysearch_pid)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-line bg-white px-2 py-0.5 text-[11px] tracking-wide text-muted hover:text-ink"
                >
                  FamilySearch {person.familysearch_pid}
                </a>
              )}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#3C3832]">
              {person.birth_place ? `Born ${person.birth_place}. ` : ''}
              {person.death_place ? `Died ${person.death_place}.` : isLiving(person) ? 'Living.' : ''}
            </p>
            <div className="mt-4 flex gap-2">
              <button className="flex-1 rounded-full bg-ink px-4 py-2.5 text-sm text-[#F7F6F2]" onClick={() => app.showInTree(person.id)}>
                Show in tree
              </button>
              <button
                className="rounded-full border border-line bg-white px-4 py-2.5 text-sm"
                onClick={() => {
                  setTab('notes')
                  setTimeout(() => document.getElementById('family-note')?.focus(), 40)
                }}
              >
                Edit
              </button>
            </div>
            <div role="tablist" aria-label="Profile" className="mt-4 flex gap-4 text-sm">
              {(['story', 'family', 'sources', 'notes'] as Tab[]).map((item) => (
                <button
                  key={item}
                  role="tab"
                  aria-selected={tab === item}
                  className={`border-b-2 pb-2 capitalize ${tab === item ? 'border-ink text-ink' : 'border-transparent text-muted'}`}
                  onClick={() => setTab(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4 pb-24">
            {tab === 'story' && <Story personId={person.id} notes={person.notes} occupations={person.occupations} />}
            {tab === 'family' && <Family personId={person.id} spouseText={person.spouse} />}
            {tab === 'sources' && <Sources personId={person.id} />}
            {tab === 'notes' && <Notes personId={person.id} />}
            <p className="mt-6 text-[11px] leading-5 text-faint">
              {person.birth_date ? `Birth as recorded: ${formatDate(person.birth_date)}. ` : ''}
              Dates keep the wording of the compilation when a year is uncertain.
            </p>
          </div>
        </>
      )}
    </aside>
  )
}

function Portrait({ id, name }: { id: string; name: string }) {
  const app = useApp()
  const photo = app.photos.find((item) => item.personId === id)
  const url = photo ? app.photoUrls[photo.id] : undefined
  return (
    <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full bg-[#EFE8DC] font-serif text-xl text-[#5C4632]">
      {url ? <img src={url} alt="" className="h-full w-full object-cover" /> : monogram(name)}
    </div>
  )
}

function Story({ personId, notes, occupations }: { personId: string; notes: string; occupations: string[] }) {
  const stories = timelineEntries('all', 'story').filter((entry) => entry.personIds.includes(personId)).slice(0, 5)
  const archives = photosForPerson(personId)
  return (
    <div className="space-y-5">
      {archives.map((photo) => (
        <figure key={photo.filename}>
          <img src={photo.src} alt={photo.title} className="w-full rounded-2xl object-cover" />
          <figcaption className="mt-2 text-xs leading-5 text-muted">
            {photo.caption} {photo.attribution}. {photo.license}.
          </figcaption>
        </figure>
      ))}
      <p className="font-narrative text-[17px] leading-8 text-[#2A2622]">{notes}</p>
      {occupations.length > 0 && (
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.16em] text-faint">Recorded roles</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {occupations.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>
      )}
      {stories.length > 0 && (
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.16em] text-faint">In the timeline</h3>
          <ul className="mt-2 space-y-3">
            {stories.map((story) => (
              <li key={story.id}>
                <p className="font-serif text-lg leading-tight">{story.title}</p>
                <p className="text-xs text-muted">{story.yearLabel}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function Family({ personId, spouseText }: { personId: string; spouseText: string | null }) {
  const person = byId.get(personId)
  if (!person) return null
  const path = pathToRoot(person.id)
  const spouse = spousePerson(person)
  const parents = resolvedParents(person)
  const namedParents = unresolvedParents(person)
  const children = profileChildren(person)
  const extraChildren = namedChildren(person)
  const siblings = siblingRecords(person)
  return (
    <div className="space-y-5">
      {path.at(-1)?.id === ROOT_ID && (
        <p className="rounded-2xl bg-[#F4F1EA] px-3 py-2 text-sm text-[#4A453E]">
          1 family path to Fletcher
          <span className="mt-1 block text-xs leading-5 text-muted">
            {path
              .slice()
              .reverse()
              .map((node) => shortName(node.name))
              .join(' → ')}
          </span>
        </p>
      )}
      <Group title="Parents">
        {parents.map((parent) => (
          <PersonCard key={parent.id} id={parent.id} />
        ))}
        {namedParents.map((name) => (
          <NamedRow key={name} name={name} />
        ))}
        {parents.length === 0 && namedParents.length === 0 && <Empty label="No parents in this compilation." />}
      </Group>
      <Group title="Spouse">
        {spouse ? <PersonCard id={spouse.id} /> : spouseText ? <NamedRow name={spouseText} /> : <Empty label="No spouse recorded." />}
        {spouse && spouseText && /2nd|second/i.test(spouseText) && <p className="px-1 text-xs leading-5 text-muted">Full spouse note: {spouseText}</p>}
      </Group>
      <Group title={siblings.profiles.length ? `Siblings · ${siblings.profiles.length}` : 'Siblings'}>
        {siblings.profiles.map((sibling) => (
          <PersonCard key={sibling.id} id={sibling.id} />
        ))}
        {siblings.named.map((name) => (
          <NamedRow key={name} name={name} />
        ))}
        {siblings.profiles.length === 0 && siblings.named.length === 0 && <Empty label="No siblings named in the record." />}
      </Group>
      <Group title={children.length ? `Children · ${children.length}` : 'Children'}>
        {children.map((child) => (
          <PersonCard key={child.id} id={child.id} />
        ))}
        {extraChildren.map((name) => (
          <NamedRow key={name} name={name} />
        ))}
        {children.length === 0 && extraChildren.length === 0 && <Empty label="No children named in the record." />}
      </Group>
    </div>
  )
}

function Sources({ personId }: { personId: string }) {
  const person = byId.get(personId)
  if (!person) return null
  return (
    <ul className="space-y-4">
      {person.sources.map((source) => (
        <li key={source.title} className="rounded-2xl border border-line bg-white p-3">
          <SourceLink url={source.url}>{source.title}</SourceLink>
          {!source.url.startsWith('http') && <p className="mt-1 text-xs text-muted">Family anchor, not a public URL.</p>}
          <p className="mt-2 font-narrative text-[15px] leading-6 text-[#3A342C]">“{source.excerpt}”</p>
        </li>
      ))}
    </ul>
  )
}

function Notes({ personId }: { personId: string }) {
  const app = useApp()
  const person = byId.get(personId)
  if (!person) return null
  const mine = app.photos.filter((item) => item.personId === person.id)
  return (
    <div>
      <p className="text-sm leading-relaxed text-muted">
        Notes stay in this browser. They do not change the sourced record.
        {person.id === 'gen3-corinne-stovall' && ' Corinne’s parents and birthplace are the open Maxwell question.'}
      </p>
      <textarea
        id="family-note"
        value={app.notes[person.id] ?? ''}
        onChange={(event) => app.setNote(person.id, event.target.value)}
        rows={8}
        placeholder={
          person.id === 'gen3-corinne-stovall'
            ? 'A parent’s name, a hometown, or a memory.'
            : 'A memory, a correction to chase, or a story Fletcher wants kept.'
        }
        className="mt-3 w-full rounded-2xl border border-line bg-white px-3 py-3 font-narrative text-[16px] leading-7 outline-none"
      />
      <p className="mt-2 text-xs text-faint">{app.notes[person.id]?.trim() ? 'Saved on this device.' : 'Nothing saved yet.'}</p>
      <button className="mt-4 text-sm underline decoration-[#E0D5C8] underline-offset-4" onClick={() => app.setPhotoOpen(true)}>
        Add a photograph of {shortName(person.name)}
      </button>
      <div className="mt-3 space-y-2">
        {mine.map((item) => (
          <figure key={item.id} className="overflow-hidden rounded-2xl border border-line">
            {app.photoUrls[item.id] && <img src={app.photoUrls[item.id]} alt={item.title} className="max-h-48 w-full object-cover" />}
            <figcaption className="px-3 py-2 text-sm">
              {item.title}
              {item.note && <span className="block text-xs text-muted">{item.note}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-[11px] uppercase tracking-[0.16em] text-faint">{title}</h3>
      <div className="mt-2 space-y-2">{children}</div>
    </section>
  )
}

function PersonCard({ id }: { id: string }) {
  const app = useApp()
  const person = byId.get(id)
  if (!person) return null
  return (
    <button className="flex w-full items-center justify-between gap-3 rounded-2xl border border-line bg-white px-3 py-2 text-left" onClick={() => app.openPerson(id)}>
      <span className="min-w-0">
        <span className="block truncate font-serif text-lg leading-tight">{shortName(person.name)}</span>
        <span className="text-xs text-muted">{relationshipLabel(person)}</span>
      </span>
      <ConfidenceBadge confidence={person.confidence} />
    </button>
  )
}

function NamedRow({ name }: { name: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-line px-3 py-2">
      <p className="text-sm">{name}</p>
      <p className="text-[11px] text-faint">Named in the record — no separate profile</p>
    </div>
  )
}

function Empty({ label }: { label: string }) {
  return <p className="text-sm text-muted">{label}</p>
}
