import { useEffect, useRef, useState } from 'react'
import { useApp } from '../../app-state'
import { chapters, type Block, type Chapter } from '../../content/chapters'
import { artifacts } from '../../lib/artifacts'
import { byId, lineage, lineageStats, patriots, shortName } from '../../lib/genealogy'
import { compiledLabel } from '../../lib/timeline'

export function SummaryView() {
  const app = useApp()
  const [menu, setMenu] = useState(false)
  const scroller = useRef<HTMLDivElement>(null)
  const stats = lineageStats()
  const patriotList = patriots()
  const archiveItems = artifacts.filter((item) => item.kind === 'Photograph' || item.kind === 'Story' || item.kind === 'Article')
  const storyCount = archiveItems.filter((item) => item.kind === 'Story').length
  const articleCount = archiveItems.filter((item) => item.kind === 'Article').length
  const photoCount = archiveItems.filter((item) => item.kind === 'Photograph').length

  useEffect(() => {
    if (app.chapter === 'cover') {
      scroller.current?.scrollTo({ top: 0 })
      return
    }
    const node = document.getElementById(app.chapter === 'frontiers' ? 'chapter-frontiers' : `chapter-${app.chapter}`)
    node?.scrollIntoView({ block: 'start' })
  }, [app.chapter])

  return (
    <div className="relative h-full">
    <div ref={scroller} className="h-full overflow-y-auto px-4 pb-8 pt-8 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[200px_minmax(0,680px)]">
        <nav className="hidden lg:block">
          <p className="text-[11px] uppercase tracking-[0.16em] text-faint">Contents</p>
          <ol className="mt-3 space-y-2">
            <li>
              <button className={`text-left text-sm ${app.chapter === 'cover' ? 'text-ink' : 'text-muted'}`} onClick={() => app.setChapter('cover')}>
                The chronicle
              </button>
            </li>
            {chapters.map((chapter) => (
              <li key={chapter.id}>
                <button className={`text-left text-sm ${app.chapter === chapter.id ? 'text-ink' : 'text-muted'}`} onClick={() => app.setChapter(chapter.id)}>
                  <span className="mr-2 font-serif text-faint">{chapter.numeral}</span>
                  {chapter.title}
                </button>
              </li>
            ))}
            <li>
              <button className={`text-left text-sm ${app.chapter === 'frontiers' ? 'text-ink' : 'text-muted'}`} onClick={() => app.setChapter('frontiers')}>
                Open research frontiers
              </button>
            </li>
          </ol>
        </nav>
        <article className="min-w-0">
          <header className="border-b border-line pb-8 text-center">
            <p className="text-[11px] uppercase tracking-[0.22em] text-faint">A family chronicle</p>
            <h1 className="mx-auto mt-3 max-w-[12ch] text-balance font-serif text-4xl leading-[1.02] sm:max-w-none sm:text-5xl md:text-6xl">
              The Stovall & Collett Family
            </h1>
            <p className="mt-4 font-serif text-xl italic text-[#5C5348]">{lineage.earliest_documented_year}–2026</p>
            <p className="mx-auto mt-6 max-w-md font-narrative text-lg leading-8 text-[#3A342C]">
              Compiled {compiledLabel} for William Fletcher Stovall III. {stats.generations} generations, {stats.people} people, {stats.stops} migration stops, from {lineage.earliest_documented_place}.
            </p>
            <dl className="mx-auto mt-6 grid max-w-xl grid-cols-2 gap-2 text-left sm:grid-cols-4">
              <Stat label="Verified" value={stats.verified} />
              <Stat label="Probable" value={stats.probable} />
              <Stat label="Needs confirmation" value={stats.needsConfirmation} />
              <Stat label="Stories" value={storyCount} />
            </dl>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted">
              {patriotList.length} Revolutionary War {patriotList.length === 1 ? 'patriot' : 'patriots'}:{' '}
              {patriotList.map((person, index) => (
                <span key={person.id}>
                  {index > 0 && (index === patriotList.length - 1 ? ', and ' : ', ')}
                  <button className="underline decoration-[#E0D5C8] underline-offset-4" onClick={() => app.openPerson(person.id)}>
                    {shortName(person.name)}
                  </button>
                </span>
              ))}
              .
            </p>
            <div className="relative mt-6 flex justify-center">
              <button className="rounded-full border border-line bg-white px-4 py-2 text-sm shadow-sm" onClick={() => setMenu((open) => !open)}>
                Download
              </button>
              {menu && (
                <div className="absolute top-11 z-20 w-44 rounded-2xl border border-line bg-paper p-1.5 text-left shadow-float">
                  <button
                    className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F4F1EA]"
                    onClick={() => {
                      downloadChronicle()
                      setMenu(false)
                    }}
                  >
                    Download text
                  </button>
                  <button
                    className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F4F1EA]"
                    onClick={() => {
                      printChronicle()
                      setMenu(false)
                    }}
                  >
                    Print
                  </button>
                  <a href="/stovall-family.ged" download="stovall-family.ged" className="block rounded-xl px-3 py-2 text-sm hover:bg-[#F4F1EA]">
                    Download GEDCOM
                  </a>
                </div>
              )}
            </div>
          </header>
          <div className="mt-6 flex gap-2 overflow-x-auto no-scrollbar lg:hidden">
            {chapters.map((chapter) => (
              <button key={chapter.id} className="shrink-0 rounded-full border border-line px-3 py-1 text-xs" onClick={() => app.setChapter(chapter.id)}>
                {chapter.numeral}. {chapter.title}
              </button>
            ))}
          </div>
          {chapters.map((chapter) => (
            <ChapterView key={chapter.id} chapter={chapter} />
          ))}
          <section id="chapter-archive" className="scroll-mt-6 border-t border-line py-12">
            <p className="text-[11px] uppercase tracking-[0.16em] text-faint">Saved in full</p>
            <h2 className="mt-2 font-serif text-4xl">The historical archive</h2>
            <p className="mt-4 font-narrative text-lg leading-8">
              {storyCount} stories and {articleCount} articles from the compilation, plus {photoCount} open-access {photoCount === 1 ? 'photograph' : 'photographs'}. Each one opens in the archive.
            </p>
            <ul className="mt-6 divide-y divide-line border-y border-line">
              {archiveItems.map((item) => (
                  <li key={item.id}>
                    <button
                      className="flex w-full items-baseline gap-4 py-3 text-left"
                      onClick={() => {
                        app.setView('artifacts')
                        app.openArtifact(item.id)
                      }}
                    >
                      <span className="w-24 shrink-0 text-xs uppercase tracking-[0.12em] text-faint">{item.kind}</span>
                      <span className="font-serif text-xl leading-tight">{item.title}</span>
                    </button>
                  </li>
                ))}
            </ul>
          </section>
          <section id="chapter-frontiers" className="scroll-mt-6 border-t border-line py-12">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#8C3A32]">Still open</p>
            <h2 className="mt-2 font-serif text-4xl">Open research frontiers</h2>
            <p className="mt-4 font-narrative text-lg leading-8">
              These are the questions the compilation itself leaves unanswered. They are not guesses.
            </p>
            <ol className="mt-6 space-y-5">
              {lineage.gaps_and_questions.map((gap) => (
                <li key={gap.area} className="rounded-2xl border border-line bg-white p-4">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-faint">{gap.area}</p>
                  <p className="mt-2 font-serif text-2xl leading-tight">{gap.question}</p>
                  <p className="mt-2 text-sm leading-6 text-muted">{gap.why_it_matters}</p>
                </li>
              ))}
            </ol>
          </section>
        </article>
      </div>
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-line bg-white px-3 py-2">
      <dt className="text-[11px] uppercase tracking-[0.14em] text-faint">{label}</dt>
      <dd className="font-serif text-2xl leading-tight">{value}</dd>
    </div>
  )
}

function ChapterView({ chapter }: { chapter: Chapter }) {
  return (
    <section id={`chapter-${chapter.id}`} className="scroll-mt-6 border-t border-line py-12">
      <p className="text-[11px] uppercase tracking-[0.16em] text-faint">
        Chapter {chapter.numeral} · {chapter.kicker}
      </p>
      <h2 className="mt-2 font-serif text-4xl leading-tight">{chapter.title}</h2>
      <div className="mt-6 space-y-5">
        {chapter.blocks.map((block, index) => (
          <BlockView key={index} block={block} chapter={chapter} />
        ))}
      </div>
      <ol className="mt-8 space-y-3 border-t border-line pt-4">
        {chapter.notes.map((note) => (
          <li id={`note-${chapter.id}-${note.id}`} key={note.id} className="text-sm text-muted">
            <span className="mr-2 font-serif text-ink">{note.id}</span>
            {note.url ? (
              <a href={note.url} target="_blank" rel="noreferrer" className="underline decoration-[#E0D5C8] underline-offset-4">
                {note.label}
              </a>
            ) : (
              note.label
            )}
            <span className="mt-1 block text-xs leading-5">{note.detail}</span>
          </li>
        ))}
      </ol>
    </section>
  )
}

function BlockView({ block, chapter }: { block: Block; chapter: Chapter }) {
  const app = useApp()
  if (block.type === 'quote') {
    return (
      <blockquote className="border-l-2 border-[#E4D3C2] pl-4">
        <p className="font-serif text-2xl italic leading-snug">{block.text}</p>
        <footer className="mt-2 text-xs uppercase tracking-[0.14em] text-faint">{block.cite}</footer>
      </blockquote>
    )
  }
  if (block.type === 'callout') {
    const person = block.personId ? byId.get(block.personId) : undefined
    return (
      <div className="rounded-2xl bg-[#F4F1EA] px-5 py-4">
        <p className="text-[11px] uppercase tracking-[0.16em] text-stovall">{block.kicker}</p>
        <p className="mt-1 font-serif text-2xl">{block.title}</p>
        <p className="mt-2 font-narrative text-[17px] leading-7">{block.text}</p>
        {person && (
          <button className="mt-3 text-sm underline decoration-[#E0D5C8] underline-offset-4" onClick={() => app.openPerson(person.id)}>
            Open {shortName(person.name)}
          </button>
        )}
      </div>
    )
  }
  return (
    <p className="font-narrative text-[18px] leading-8 text-[#2A2622]">
      {block.text.split(/(\{\{\d+\}\})/).map((part, index) => {
        const match = part.match(/^\{\{(\d+)\}\}$/)
        if (!match) return <span key={index}>{part}</span>
        return (
          <button
            key={index}
            className="mx-0.5 align-super text-[11px] text-stovall"
            onClick={() => document.getElementById(`note-${chapter.id}-${match[1]}`)?.scrollIntoView({ block: 'center' })}
          >
            {match[1]}
          </button>
        )
      })}
    </p>
  )
}

function chronicleText() {
  const lines: string[] = [
    `The Stovall & Collett Family Chronicles, ${lineage.earliest_documented_year}–2026`,
    `Compiled ${compiledLabel} for William Fletcher Stovall III`,
    '',
  ]
  for (const chapter of chapters) {
    lines.push(`${chapter.numeral}. ${chapter.title}`, '')
    for (const block of chapter.blocks) {
      if (block.type === 'p') lines.push(block.text.replace(/\{\{\d+\}\}/g, ''), '')
      if (block.type === 'quote') lines.push(`“${block.text}” — ${block.cite}`, '')
      if (block.type === 'callout') lines.push(`${block.title}. ${block.text}`, '')
    }
    for (const note of chapter.notes) lines.push(`${note.id}. ${note.label}${note.url ? ` ${note.url}` : ''}`)
    lines.push('')
  }
  lines.push('Open research frontiers', '')
  for (const gap of lineage.gaps_and_questions) {
    lines.push(gap.area, gap.question, gap.why_it_matters, '')
  }
  return lines.join('\n')
}

function downloadChronicle() {
  const blob = new Blob([chronicleText()], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'stovall-collett-chronicles.txt'
  link.click()
  URL.revokeObjectURL(url)
}

function printChronicle() {
  const popup = window.open('', '_blank', 'noopener,noreferrer')
  if (!popup) return
  popup.document.write(`<pre style="white-space:pre-wrap;font-family:Georgia,serif;padding:32px;max-width:680px">${escapeHtml(chronicleText())}</pre>`)
  popup.document.close()
  popup.focus()
  popup.print()
}

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}
