import { useState } from 'react'
import { useApp } from '../../app-state'
import { FanChart } from '../FanChart'
import {
  byId,
  lifespan,
  matchesBranch,
  monogram,
  resolvedParents,
  ROOT_ID,
  shortName,
  unresolvedParents,
} from '../../lib/genealogy'
import { ConfidenceBadge, Swatch } from '../ui'
import type { TreeMode } from '../../types'

export function TreeView() {
  const app = useApp()
  const [maxGen, setMaxGen] = useState(13)

  return (
    <div className="relative h-full">
      <div className="absolute left-3 top-3 z-20 hidden flex-col gap-1 text-[11px] text-muted sm:flex">
        <span className="inline-flex items-center gap-2">
          <Swatch color="#EBCFB6" /> Stovall
        </span>
        <span className="inline-flex items-center gap-2">
          <Swatch color="#D5E4CC" /> Collett
        </span>
        <span className="inline-flex items-center gap-2">
          <Swatch color="#D7E2EE" /> Maxwell, Fletcher & Askew
        </span>
      </div>
      <div className="absolute right-3 top-3 z-20 flex flex-wrap justify-end gap-2">
        <label className="flex items-center rounded-full border border-line bg-white/95 px-3 py-1.5 text-sm shadow-sm">
          <select
            aria-label="Generations shown"
            value={maxGen}
            onChange={(event) => setMaxGen(Number(event.target.value))}
            className="bg-transparent outline-none"
          >
            <option value={8}>8 generations</option>
            <option value={11}>11 generations</option>
            <option value={13}>13 generations</option>
            <option value={14}>14, with John Stovold</option>
          </select>
        </label>
        <label className="flex items-center rounded-full border border-line bg-white/95 px-3 py-1.5 text-sm shadow-sm">
          <select
            aria-label="Chart type"
            value={app.treeMode}
            onChange={(event) => app.setTreeMode(event.target.value as TreeMode)}
            className="bg-transparent outline-none"
          >
            <option value="fan">Fan chart</option>
            <option value="list">Pedigree list</option>
          </select>
        </label>
      </div>
      {app.treeMode === 'fan' ? (
        <FanChart maxGeneration={maxGen} />
      ) : (
        <div className="h-full overflow-y-auto px-4 pb-28 pt-16 md:px-10">
          <div className="mx-auto max-w-xl">
            <Pedigree id={ROOT_ID} maxGen={maxGen} />
          </div>
        </div>
      )}
    </div>
  )
}

function Pedigree({ id, maxGen, depth = 0 }: { id: string; maxGen: number; depth?: number }) {
  const app = useApp()
  const person = byId.get(id)
  if (!person || person.generation > maxGen) return null
  const parents = resolvedParents(person).filter((parent) => parent.generation <= maxGen)
  const dim = !matchesBranch(person, app.branch)
  const nest = depth > 0 && depth <= 4
  return (
    <div className={nest ? 'ml-2 border-l border-line pl-2 sm:ml-3 sm:pl-3' : ''}>
      <button
        data-person-id={person.id}
        onClick={() => app.openPerson(person.id)}
        className={`mb-2 flex w-full items-start gap-3 rounded-2xl border border-line bg-white px-3 py-2 text-left ${dim ? 'opacity-40' : ''} ${
          app.focusId === person.id ? 'ring-1 ring-ink' : ''
        }`}
      >
        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#EFE8DC] font-serif text-sm">{monogram(person.name)}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-serif text-[17px] leading-tight">{shortName(person.name)}</span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-xs text-muted">
              Gen {person.generation} · {lifespan(person)}
            </span>
            <ConfidenceBadge confidence={person.confidence} />
          </span>
        </span>
      </button>
      {parents.map((parent) => (
        <Pedigree key={parent.id} id={parent.id} maxGen={maxGen} depth={depth + 1} />
      ))}
      {person.generation < maxGen &&
        unresolvedParents(person)
          .filter((name) => !byId.has(name))
          .map((name) => (
            <p key={name} className="mb-2 ml-4 text-xs text-muted">
              {name} — named in the record, no separate profile
            </p>
          ))}
    </div>
  )
}
