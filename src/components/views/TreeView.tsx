import { useState } from 'react'
import { useApp } from '../../app-state'
import { FanChart } from '../FanChart'
import { TwoSides } from '../TwoSides'
import {
  BRANCH_SHORT,
  branchMeta,
  byId,
  closeFamilyGroups,
  closeHousehold,
  closeSiblings,
  lifespan,
  matchesBranch,
  monogram,
  resolvedParents,
  lineageStats,
  ROOT_ID,
  shortName,
  unresolvedParents,
} from '../../lib/genealogy'
import { personHasArchive } from '../../lib/archive'
import { ArchiveMark, ConfidenceBadge } from '../ui'
import type { TreeMode } from '../../types'

export function TreeView() {
  const app = useApp()
  const stats = lineageStats()
  const depth = stats.generations
  const [maxGen, setMaxGen] = useState(app.treeMode === 'sides' ? 4 : 13)

  return (
    <div className="flex h-full flex-col">
      <div className="z-20 flex flex-wrap items-center justify-end gap-2 px-3 pt-3">
        {app.treeMode === 'sides' && (
          <div className="mr-auto flex gap-4 px-1 text-xs">
            <span className="text-stovall">← Dad’s side</span>
            <span className="text-collett">Mom’s side →</span>
          </div>
        )}
        <div className="flex rounded-full border border-line bg-white/95 p-1 text-sm shadow-sm">
          {(
            [
              ['fan', 'Fan chart'],
              ['sides', 'Two sides'],
              ['list', 'Pedigree list'],
            ] as [TreeMode, string][]
          ).map(([mode, label]) => (
            <button
              key={mode}
              onClick={() => {
                app.setTreeMode(mode)
                if (mode === 'sides') setMaxGen((value) => (value > 6 ? 4 : value))
                if (mode === 'fan') setMaxGen((value) => (value === 8 || value === depth ? value : 13))
              }}
              className={`rounded-full px-3 py-1 ${app.treeMode === mode ? 'bg-ink text-[#F7F6F2]' : 'text-muted'}`}
            >
              {label}
            </button>
          ))}
        </div>
        {app.treeMode === 'sides' ? (
          <div className="flex items-center gap-1 rounded-full border border-line bg-white/95 px-2 py-1 text-sm shadow-sm">
            <span className="px-1 text-xs text-muted">Generations</span>
            <button aria-label="Fewer generations" className="grid h-7 w-7 place-items-center rounded-full hover:bg-[#F4F1EA]" onClick={() => setMaxGen((value) => Math.max(2, value - 1))}>
              −
            </button>
            <span className="w-6 text-center tabular-nums">{maxGen >= depth ? 'All' : maxGen}</span>
            <button aria-label="More generations" className="grid h-7 w-7 place-items-center rounded-full hover:bg-[#F4F1EA]" onClick={() => setMaxGen((value) => Math.min(depth, value + 1))}>
              +
            </button>
            <button aria-label="All generations" className={`rounded-full px-2 py-1 text-xs ${maxGen >= depth ? 'bg-ink text-[#F7F6F2]' : ''}`} onClick={() => setMaxGen(depth)}>
              All
            </button>
          </div>
        ) : (
          <label className="flex items-center rounded-full border border-line bg-white/95 px-3 py-1.5 text-sm shadow-sm">
            <select
              aria-label="Generations shown"
              value={maxGen > depth ? depth : maxGen}
              onChange={(event) => setMaxGen(Number(event.target.value))}
              className="bg-transparent outline-none"
            >
              <option value={8}>8 generations</option>
              <option value={13}>13 generations</option>
              <option value={depth}>{depth} generations</option>
            </select>
          </label>
        )}
      </div>
      <p className="px-3 pb-1 text-[11px] text-muted">
        {stats.verified} verified · {stats.probable} probable · {stats.needsConfirmation} needs confirmation · {stats.stops} places
      </p>
      {app.treeMode === 'fan' && <CloseFamilyStrip />}
      <div className="relative min-h-0 flex-1">
      {app.treeMode === 'fan' && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 hidden max-w-[220px] flex-col gap-1 rounded-2xl border border-line bg-white/90 px-3 py-2 text-[11px] text-muted shadow-sm sm:flex">
          {BRANCH_SHORT.map((branch) => (
            <span key={branch.id} className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: branchMeta(branch.id).color }} />
              {branch.label}
            </span>
          ))}
        </div>
      )}
      {app.treeMode === 'fan' ? (
        <FanChart maxGeneration={maxGen} />
      ) : app.treeMode === 'sides' ? (
        <TwoSides maxGeneration={maxGen} />
      ) : (
        <div className="h-full overflow-y-auto px-4 pb-28 pt-3 md:px-10">
          <div className="mx-auto max-w-xl">
            <Pedigree id={ROOT_ID} maxGen={maxGen} />
          </div>
        </div>
      )}
      </div>
    </div>
  )
}

function CloseFamilyStrip() {
  const app = useApp()
  const groups = closeFamilyGroups()
  if (!groups.length) return null
  return (
    <div className="z-20 flex flex-wrap gap-2 px-3 pb-2">
      {groups.map((group) => (
        <div key={group.label} className="flex items-center gap-1 rounded-2xl border border-line bg-white/95 px-2 py-1 shadow-sm">
          <span className="px-1 text-[10px] uppercase tracking-[0.12em] text-faint">{group.label}</span>
          {group.people.map((person) => (
            <button
              key={person.id}
              data-person-id={person.id}
              onClick={() => app.openPerson(person.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line bg-[#FBF9F6] px-2 py-0.5 font-serif text-[13px] leading-tight hover:border-ink"
            >
              {personHasArchive(person.id) && <ArchiveMark />}
              {shortName(person.name)}
            </button>
          ))}
        </div>
      ))}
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
          <span className="flex items-center gap-1.5 font-serif text-[17px] leading-tight">
            {shortName(person.name)}
            {personHasArchive(person.id) && <ArchiveMark />}
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-xs text-muted">
              Gen {person.generation} · {lifespan(person)}
            </span>
            <ConfidenceBadge confidence={person.confidence} />
          </span>
        </span>
      </button>
      {person.generation <= 3 && closeSiblings(person).length > 0 && (
        <div className="mb-2 ml-12 flex flex-wrap gap-1.5">
          {closeSiblings(person).flatMap((sibling) => [
            { person: sibling, kin: 'Sibling' as const },
            ...closeHousehold(sibling).map((item) => ({ person: item.person, kin: item.kin === 'spouse' ? 'Spouse' as const : 'Child' as const })),
          ]).map((item) => (
            <button
              key={item.person.id}
              data-person-id={item.person.id}
              onClick={() => app.openPerson(item.person.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-line bg-[#FBF9F6] px-2.5 py-1 text-left text-xs"
            >
              {personHasArchive(item.person.id) && <ArchiveMark />}
              <span className="font-serif">{shortName(item.person.name)}</span>
              <span className="ml-1 text-muted">{item.kin}</span>
            </button>
          ))}
        </div>
      )}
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
