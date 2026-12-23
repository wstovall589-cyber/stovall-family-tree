import { useMemo, useState } from 'react'
import { useApp } from '../../app-state'
import { printablePosters } from '../../lib/archive'
import { artifactById, artifactsFor, type Artifact } from '../../lib/artifacts'
import { byId, shortName } from '../../lib/genealogy'
import { ConfidenceBadge } from '../ui'

export function ArtifactsView() {
  const app = useApp()
  const records = artifactsFor(app.branch)
  const open = app.artifactId ? artifactById(app.artifactId) : undefined
  const photos = app.photos
  const photographs = records.filter((record) => record.kind === 'Photograph')
  const stories = records.filter((record) => record.kind === 'Story')
  const articles = records.filter((record) => record.kind === 'Article')
  const featured = articles.find((record) => /complete dual-side summary/i.test(record.title))
  const documents = records.filter((record) => record.kind !== 'Photograph' && record.kind !== 'Story' && record.kind !== 'Article')

  return (
    <div className="relative h-full">
      <div className="h-full overflow-y-auto px-4 pb-28 pt-6 md:px-10">
        <div className="mx-auto max-w-4xl">
          <p className="font-serif text-sm italic text-collett">Reading cards</p>
          <h1 className="mt-1 font-serif text-4xl md:text-5xl">The archive</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
            Reading cards quote a source already in the compilation. Photographs below are the open-access pictures in the archive, with their captions and attributions. Family pictures you add stay on this device.
          </p>
          {featured && (
            <button
              onClick={() => app.openArtifact(featured.id)}
              className="mt-8 block w-full rounded-3xl border border-[#E4D3B0] bg-[#F8F1E4] p-5 text-left shadow-sm"
            >
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#8A6A32]">Both sides, for Christmas</p>
              <p className="mt-2 font-serif text-3xl leading-tight">{featured.title}</p>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5C5348]">{blurb(featured.summary)}</p>
            </button>
          )}
          <section className="mt-8">
            <h2 className="font-serif text-2xl">Printable Christmas posters</h2>
            <p className="mt-1 max-w-2xl text-sm leading-6 text-muted">Four vector PDFs. Each preview is the page itself. Download and print whichever side you want on the table.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {printablePosters.map((poster) => (
                <a key={poster.pdf} href={poster.pdf} download className="overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm">
                  <img src={poster.png} alt="" className="h-52 w-full bg-[#F7F4EE] object-contain" />
                  <span className="block px-4 py-3">
                    <span className="block font-serif text-xl leading-tight">{poster.title}</span>
                    <span className="mt-1 block text-sm text-muted">{poster.detail} · Download PDF</span>
                  </span>
                </a>
              ))}
            </div>
          </section>
          {photographs.length > 0 && (
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {photographs.map((record) => (
                <button key={record.id} onClick={() => app.openArtifact(record.id)} className="overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm">
                  {record.image && <img src={record.image} alt={record.title} className="h-52 w-full object-cover" />}
                  <span className="block px-4 py-3">
                    <span className="block font-serif text-2xl leading-tight">{record.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted">{record.summary}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
          <ArchiveList title="Stories" items={stories} onOpen={app.openArtifact} />
          <ArchiveList title="Saved articles" items={articles} onOpen={app.openArtifact} />
          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {documents.slice(0, 3).map((record) => (
              <button key={record.id} onClick={() => app.openArtifact(record.id)} className="rounded-2xl border border-line bg-[#F3EAD7] p-4 text-left shadow-sm">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#7A6246]">{record.dateLabel}</p>
                <p className="mt-2 font-serif text-2xl leading-tight">{record.title}</p>
                <p className="mt-2 line-clamp-3 font-narrative text-sm leading-6 text-[#4A4034]">{record.excerpt}</p>
              </button>
            ))}
          </div>
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {documents.map((record) => (
              <li key={record.id}>
                <button onClick={() => app.openArtifact(record.id)} className="flex w-full items-baseline gap-4 py-3 text-left">
                  <span className="w-16 shrink-0 text-xs text-muted">{record.year < 0 ? '' : record.year}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-serif text-xl leading-tight">{record.title}</span>
                    <span className="text-sm text-muted">{record.kind}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <section className="mt-10">
            <div className="flex items-baseline justify-between">
              <h2 className="font-serif text-2xl">Photographs on this device</h2>
              <button className="text-sm underline decoration-[#E0D5C8] underline-offset-4" onClick={() => app.setPhotoOpen(true)}>
                Add one
              </button>
            </div>
            {photos.length === 0 && <p className="mt-2 text-sm text-muted">None yet. A picture you add is not treated as a historical record.</p>}
            <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
              {photos.map((photo) => (
                <figure key={photo.id} className="overflow-hidden rounded-2xl border border-line bg-white">
                  {app.photoUrls[photo.id] && <img src={app.photoUrls[photo.id]} alt={photo.title} className="h-36 w-full object-cover" />}
                  <figcaption className="px-2 py-2 text-sm">
                    {photo.title}
                    <button className="mt-1 block text-xs text-muted underline" onClick={() => app.removePhoto(photo.id)}>
                      Remove
                    </button>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </div>
      </div>
      {open && <Viewer record={open} pool={records} />}
    </div>
  )
}

function Viewer({ record, pool }: { record: Artifact; pool: Artifact[] }) {
  const app = useApp()
  const index = Math.max(0, pool.findIndex((item) => item.id === record.id))
  const [scale, setScale] = useState(1)
  const people = useMemo(() => record.personIds.map((id) => byId.get(id)).filter((person) => person !== undefined), [record])

  return (
    <div className="absolute inset-0 z-30 grid bg-[#141311] text-[#F4EFE6] md:grid-cols-[1.15fr_0.85fr]">
      <div className="relative flex min-h-0 flex-col">
        <div className="flex items-center justify-between px-4 py-3 text-xs tracking-[0.14em] text-[#B7B0A4]">
          <span>
            {String(index + 1).padStart(2, '0')} / {String(pool.length).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-2">
            <button aria-label="Previous record" className="grid h-8 w-8 place-items-center rounded-full bg-white/10" onClick={() => app.openArtifact(pool[(index - 1 + pool.length) % pool.length].id)}>
              ‹
            </button>
            <button aria-label="Close record" className="grid h-8 w-8 place-items-center rounded-full bg-white/10" onClick={app.closeArtifact}>
              ×
            </button>
          </div>
        </div>
        <div className="flex flex-1 items-center justify-center overflow-auto px-6 pb-16">
          {record.image ? (
            <figure className="max-w-3xl">
              <img src={record.image} alt={record.title} className="max-h-[70vh] w-full object-contain" style={{ transform: `scale(${scale})` }} />
              {record.attribution && <figcaption className="mt-3 text-center text-xs text-[#C8BEB0]">{record.attribution}</figcaption>}
            </figure>
          ) : record.body ? (
            <article className="reading-card h-full w-full max-w-2xl overflow-y-auto px-8 py-10">
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#8A7052]">{record.kind}</p>
              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#2A241C]">{record.title}</h2>
              <div className="my-5 h-px bg-[#D9C7A8]" />
              <div className="whitespace-pre-wrap font-narrative text-[17px] leading-8 text-[#2C261E]">{plain(record.body)}</div>
            </article>
          ) : (
          <article className="reading-card w-full max-w-md px-8 py-10" style={{ transform: `scale(${scale})` }}>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#8A7052]">Archival reading card</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-[#2A241C]">{record.title}</h2>
            <p className="mt-1 text-sm italic text-[#6E5A42]">{record.dateLabel}</p>
            <div className="my-5 h-px bg-[#D9C7A8]" />
            <p className="font-narrative text-[17px] leading-8 text-[#2C261E]">{record.excerpt}</p>
            <p className="mt-6 text-xs leading-5 text-[#7C6850]">{record.sourceTitle}</p>
            <p className="mt-4 text-[11px] leading-5 text-[#8A7052]">Excerpt from the cited source. Not a scan of the original document.</p>
          </article>
          )}
        </div>
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white/10 px-3 py-1 text-sm">
          <button aria-label="Smaller" onClick={() => setScale((value) => Math.max(0.7, value - 0.1))}>
            −
          </button>
          <span className="w-12 text-center tabular-nums">{Math.round(scale * 100)}%</span>
          <button aria-label="Larger" onClick={() => setScale((value) => Math.min(1.4, value + 0.1))}>
            +
          </button>
        </div>
      </div>
      <aside className="overflow-y-auto border-t border-white/10 px-5 py-6 md:border-l md:border-t-0 md:px-7">
        <p className="text-xs uppercase tracking-[0.16em] text-[#B7B0A4]">{record.kind}</p>
        <h3 className="mt-2 font-serif text-4xl leading-none">{record.title}</h3>
        <p className="mt-4 text-sm leading-6 text-[#D9D0C4]">{record.summary}</p>
        <ul className="mt-6 divide-y divide-white/10">
          {record.facts.map((fact) => (
            <li key={fact.label} className="grid grid-cols-[120px_1fr] gap-3 py-2.5 text-sm">
              <span className="text-[#A79E92]">{fact.label}</span>
              <span>{fact.value}</span>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#B7B0A4]">People</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {people.map((person) => (
              <button
                key={person.id}
                className="rounded-full bg-white/10 px-3 py-1 text-sm"
                onClick={() => {
                  app.closeArtifact()
                  app.openPerson(person.id)
                }}
              >
                {shortName(person.name)}
              </button>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {people.map((person) => (
              <ConfidenceBadge key={person.id} confidence={person.confidence} />
            ))}
          </div>
        </div>
        {record.relatedIds.length > 0 && (
          <div className="mt-6">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#B7B0A4]">Related records</p>
            <ul className="mt-2 space-y-2">
              {record.relatedIds.map((id) => {
                const related = artifactById(id)
                if (!related) return null
                return (
                  <li key={id}>
                    <button className="text-left text-sm underline decoration-white/20 underline-offset-4" onClick={() => app.openArtifact(id)}>
                      {related.title}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
        {record.sourceUrl && (
          <a href={record.sourceUrl} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm underline decoration-white/30 underline-offset-4">
            Open the source
          </a>
        )}
        <div className="mt-8 rounded-2xl bg-white/5 p-4">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#B7B0A4]">Parsed text</p>
          <p className="mt-2 font-narrative text-[15px] leading-7 text-[#E7E0D4]">{record.excerpt}</p>
        </div>
        <button className="mt-6 text-sm text-[#B7B0A4]" onClick={() => app.openArtifact(pool[(index + 1) % pool.length].id)}>
          Next record →
        </button>
      </aside>
    </div>
  )
}

function ArchiveList({ title, items, onOpen }: { title: string; items: Artifact[]; onOpen: (id: string) => void }) {
  if (!items.length) return null
  return (
    <section className="mt-10">
      <h2 className="font-serif text-2xl">{title}</h2>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {items.map((item) => (
          <li key={item.id}>
            <button onClick={() => onOpen(item.id)} className="flex w-full items-baseline gap-4 py-3 text-left">
              <span className="w-14 shrink-0 text-xs text-muted">{item.year}</span>
              <span className="min-w-0">
                <span className="block font-serif text-xl leading-tight">{item.title}</span>
                <span className="line-clamp-2 text-sm text-muted">{item.summary}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function plain(value: string): string {
  return value.replace(/\*\*/g, '').replace(/\*/g, '').replace(/^>\s?/gm, '')
}

function blurb(value: string): string {
  return plain(value).replace(/\s+>\s+/g, ' ').replace(/\s+/g, ' ').trim()
}
