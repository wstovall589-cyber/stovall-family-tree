import raw from '../data/lineage.json'
import type { BranchFilter, Confidence, LineageFile, Person } from '../types'

export const lineage = raw as unknown as LineageFile
export const people: Person[] = lineage.people
export const byId = new Map(people.map((person) => [person.id, person]))
export const ROOT_ID = 'gen1-william-fletcher-stovall-iii'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function extractYear(value: string | null | undefined): number | null {
  if (!value) return null
  const match = value.match(/\d{4}/)
  if (!match) return null
  const year = Number(match[0])
  if (year < 1400 || year > 2035) return null
  return year
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return '—'
  const full = value.match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (full) return `${Number(full[3])} ${MONTHS[Number(full[2]) - 1]} ${full[1]}`
  const month = value.match(/^(\d{4})-(\d{2})$/)
  if (month) return `${MONTHS[Number(month[2]) - 1]} ${month[1]}`
  return value
}

export function shortName(name: string): string {
  return name
    .replace(/\(.*?\)/g, '')
    .replace(/\b(Pvt\.|Lt\.|Col\.|Dr\.)\s*/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function arcLabel(name: string): string {
  const cleaned = shortName(name).replace(/\s+(Sr\.|Jr\.|II|III|IV)$/i, (suffix) => suffix)
  if (cleaned.length <= 26) return cleaned
  const parts = cleaned.split(' ')
  if (parts.length <= 2) return cleaned
  const suffix = parts[parts.length - 1].match(/^(Sr\.|Jr\.|II|III|IV)$/) ? parts.pop() : ''
  const first = parts[0]
  const last = parts[parts.length - 1]
  return suffix ? `${first} ${last} ${suffix}` : `${first} ${last}`
}

export function monogram(name: string): string {
  const cleaned = name
    .replace(/\(.*?\)/g, ' ')
    .replace(/['’]/g, '')
    .replace(/\b(Sr|Jr|II|III|IV|Pvt|Lt|Col|Dr)\b\.?/gi, ' ')
  const parts = cleaned
    .split(/[^A-Za-z]+/)
    .filter((part) => part && !/^(of|the|and|de)$/i.test(part))
  if (!parts.length) return '•'
  const first = parts[0][0]
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return `${first}${last}`.toUpperCase()
}

export function isLiving(person: Person): boolean {
  if (person.death_date && !/unknown/i.test(person.death_date)) return false
  if (/living/i.test(person.birth_date ?? '')) return true
  if (/\bliving\b/i.test(person.notes)) return true
  if (/\bresides\b/i.test(person.notes)) return true
  return false
}

export function lifespan(person: Person): string {
  const birthYear = extractYear(person.birth_date)
  const deathYear = extractYear(person.death_date)
  if (isLiving(person)) {
    if (birthYear) return `${birthYear}–`
    return 'Living'
  }
  if (birthYear && deathYear) return `${birthYear}–${deathYear}`
  if (birthYear) return `b. ${birthYear}`
  if (deathYear) return `d. ${deathYear}`
  return 'Dates unrecorded'
}

export function lifespanLong(person: Person): string {
  const birth = person.birth_date ? formatDate(person.birth_date) : null
  const death = person.death_date ? formatDate(person.death_date) : null
  if (isLiving(person)) {
    if (birth && !/living/i.test(birth)) return `${birth} – living`
    return 'Living'
  }
  if (birth && death) return `${birth} – ${death}`
  if (birth) return `Born ${birth}`
  if (death) return `Died ${death}`
  return 'Dates unrecorded'
}

export type FamilyBranch = 'stovall' | 'collett' | 'allied'

export function branchOf(person: Person): FamilyBranch {
  if (person.line === 'paternal-grandmother-maxwell') return 'allied'
  if (person.line === 'maternal-collett') return 'collett'
  if (person.line === 'maternal-spouse' && /fletcher|askew/i.test(`${person.id} ${person.name}`)) {
    return 'allied'
  }
  return 'stovall'
}

export function matchesBranch(person: Person, filter: BranchFilter): boolean {
  if (filter === 'all') return true
  return branchOf(person) === filter
}

export function confidenceLabel(confidence: Confidence): string {
  if (confidence === 'needs_confirmation') return 'Needs confirmation'
  if (confidence === 'probable') return 'Probable'
  return 'Verified'
}

export interface Palette {
  fill: string
  ink: string
  accent: string
}

export function paletteFor(person: Person): Palette {
  const branch = branchOf(person)
  if (branch === 'allied') return { fill: '#D7E2EE', ink: '#24364A', accent: '#5E738C' }
  if (branch === 'collett') return { fill: '#D5E4CC', ink: '#243528', accent: '#5C7A50' }
  if (person.line === 'maternal-spouse') return { fill: '#F3E2D0', ink: '#5C3418', accent: '#C48A5A' }
  return { fill: '#EBCFB6', ink: '#5A3014', accent: '#C17A45' }
}

export function resolvedParents(person: Person): Person[] {
  return person.parents.map((id) => byId.get(id)).filter((parent): parent is Person => Boolean(parent))
}

export function unresolvedParents(person: Person): string[] {
  return person.parents.filter((id) => !byId.has(id)).map(humanizeRef)
}

export function humanizeRef(ref: string): string {
  if (!ref.startsWith('gen')) return ref
  const slug = ref.replace(/^gen\d+-/, '').replace(/-/g, ' ')
  return slug.replace(/\b[a-z]/g, (letter) => letter.toUpperCase())
}

export function spousePerson(person: Person): Person | null {
  if (person.spouse_id && byId.has(person.spouse_id)) return byId.get(person.spouse_id) ?? null
  return people.find((candidate) => candidate.spouse_id === person.id) ?? null
}

export function profileChildren(person: Person): Person[] {
  return people.filter((candidate) => candidate.parents.includes(person.id))
}

export function namedChildren(person: Person): string[] {
  return person.children.filter((child) => !byId.has(child))
}

export function siblingRecords(person: Person): { profiles: Person[]; named: string[] } {
  const profiles = new Map<string, Person>()
  const named = new Set<string>()
  for (const parent of resolvedParents(person)) {
    for (const child of profileChildren(parent)) {
      if (child.id !== person.id) profiles.set(child.id, child)
    }
    for (const child of namedChildren(parent)) named.add(child)
  }
  return {
    profiles: [...profiles.values()].sort((a, b) => a.generation - b.generation || a.name.localeCompare(b.name)),
    named: [...named].sort((a, b) => a.localeCompare(b)),
  }
}

export function pathToRoot(id: string): Person[] {
  const path: Person[] = []
  const seen = new Set<string>()
  let current = byId.get(id)
  while (current && !seen.has(current.id)) {
    path.push(current)
    seen.add(current.id)
    if (current.id === ROOT_ID) break
    const child = people.find((candidate) => candidate.parents.includes(current!.id))
    if (!child) break
    current = child
  }
  return path
}

function ordinal(value: number): string {
  const mod100 = value % 100
  if (mod100 >= 11 && mod100 <= 13) return `${value}th`
  const mod10 = value % 10
  if (mod10 === 1) return `${value}st`
  if (mod10 === 2) return `${value}nd`
  if (mod10 === 3) return `${value}rd`
  return `${value}th`
}

export function relationshipLabel(person: Person): string {
  if (person.id === ROOT_ID) return 'Home person'
  const path = pathToRoot(person.id)
  if (path.at(-1)?.id !== ROOT_ID) return 'Recorded relative'
  const steps = path.length - 1
  const child = path[1]
  const female = Boolean(child && child.parents[1] === person.id)
  let noun: string
  if (steps === 1) noun = female ? 'mother' : 'father'
  else if (steps === 2) noun = female ? 'grandmother' : 'grandfather'
  else if (steps === 3) noun = female ? 'great-grandmother' : 'great-grandfather'
  else {
    const degree = ordinal(steps - 2)
    noun = female ? `${degree} great-grandmother` : `${degree} great-grandfather`
  }
  const root = byId.get(ROOT_ID)
  const through = root?.parents.find((parentId) => path.some((node) => node.id === parentId))
  const side = through && root && through === root.parents[1] ? 'Maternal' : 'Paternal'
  return `${side} ${noun}`
}

export type FanSide = 'paternal' | 'maternal'

export interface FanNode {
  key: string
  kind: 'person' | 'named'
  person?: Person
  label: string
  detail: string
  side: FanSide
  generation: number
  index: number
  count: number
  relatedId: string
}

export function fanNodes(maxGeneration: number): FanNode[] {
  const root = byId.get(ROOT_ID)
  if (!root) return []
  const items: Array<Omit<FanNode, 'index' | 'count'> & { sort: number }> = []

  const visit = (id: string, side: FanSide, sort: number) => {
    const person = byId.get(id)
    if (!person || person.generation > maxGeneration) return
    items.push({
      key: person.id,
      kind: 'person',
      person,
      label: arcLabel(person.name),
      detail: lifespan(person),
      side,
      generation: person.generation,
      relatedId: person.id,
      sort,
    })
    const refs = person.parents
    const resolved = refs.filter((ref) => {
      const parent = byId.get(ref)
      return Boolean(parent && parent.generation <= maxGeneration)
    })
    refs.forEach((ref, refIndex) => {
      const parent = byId.get(ref)
      if (parent) {
        if (parent.generation <= maxGeneration) {
          const slot = side === 'paternal' ? refIndex : resolved.length - 1 - refIndex
          visit(parent.id, side, sort + (slot + 1) / 10 ** Math.min(person.generation, 8))
        }
        return
      }
      if (!ref.startsWith('gen')) return
      const generation = Number(ref.match(/^gen(\d+)/)?.[1] ?? 0)
      if (!generation || generation > maxGeneration) return
      const label = humanizeRef(ref)
      const holder = people.find((candidate) => (candidate.spouse ?? '').includes(label.split(' ')[0]) && candidate.spouse?.includes(label.split(' ').slice(-1)[0]))
      items.push({
        key: `named-${ref}`,
        kind: 'named',
        label,
        detail: 'Named in the record',
        side,
        generation,
        relatedId: holder?.id ?? person.id,
        sort: sort + (refIndex + 1) / 10 ** Math.min(person.generation, 8),
      })
    })
  }

  const [father, mother] = root.parents
  if (father && byId.has(father)) visit(father, 'paternal', 0)
  if (mother && byId.has(mother)) visit(mother, 'maternal', 0)

  const groups = new Map<string, typeof items>()
  for (const item of items) {
    const bucket = `${item.side}:${item.generation}`
    const list = groups.get(bucket) ?? []
    if (!list.some((existing) => existing.key === item.key)) list.push(item)
    groups.set(bucket, list)
  }

  const nodes: FanNode[] = []
  for (const list of groups.values()) {
    list.sort((a, b) => a.sort - b.sort || a.label.localeCompare(b.label))
    list.forEach((item, index) => {
      nodes.push({ ...item, index, count: list.length })
    })
  }
  return nodes
}

export function graphProblems(): string[] {
  const problems: string[] = []
  if (people.length !== 40) problems.push(`expected 40 people, found ${people.length}`)
  if (lineage.migration_stops.length !== 16) problems.push('expected 16 migration stops')
  for (const person of people) {
    if (pathToRoot(person.id).at(-1)?.id !== ROOT_ID) problems.push(`no path to Fletcher: ${person.id}`)
  }
  return problems
}

export function searchPeople(query: string): Person[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return []
  return people
    .map((person) => {
      const hay = [person.name, person.birth_place, person.death_place, person.notes, person.occupations.join(' '), person.spouse ?? '']
        .join(' ')
        .toLowerCase()
      let score = 0
      if (person.name.toLowerCase().startsWith(needle)) score += 6
      else if (person.name.toLowerCase().includes(needle)) score += 4
      if (hay.includes(needle)) score += 1
      return { person, score }
    })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || a.person.generation - b.person.generation)
    .map((row) => row.person)
}
