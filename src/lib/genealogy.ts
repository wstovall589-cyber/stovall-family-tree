import raw from '../data/lineage.json'
import type { BranchFilter, BranchId, Confidence, LineageFile, Person } from '../types'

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

export type FamilyBranch = BranchId

export const BRANCH_SHORT: { id: BranchId; label: string }[] = [
  { id: 'paternal-stovall', label: 'Stovall' },
  { id: 'paternal-burton-hatcher', label: 'Burton & Hatcher' },
  { id: 'paternal-askew-outlaw-read', label: 'Askew & Read' },
  { id: 'paternal-grandmother-maxwell', label: 'Maxwell' },
  { id: 'maternal-collett', label: 'Collett' },
  { id: 'maternal-heermance-fonda', label: 'Fonda' },
  { id: 'maternal-groff-wiggin', label: 'Groff' },
]

export function branchMeta(id: BranchId) {
  return lineage.branches.find((branch) => branch.id === id) ?? lineage.branches[0]
}

export function branchOf(person: Person): BranchId {
  const line = person.line
  if (line === 'paternal' || line === 'paternal-stovall-surrey' || line === 'paternal-allied-south') return 'paternal-stovall'
  if (line === 'paternal-burton-hatcher') return 'paternal-burton-hatcher'
  if (line === 'paternal-askew-outlaw-read') return 'paternal-askew-outlaw-read'
  if (line === 'paternal-grandmother-maxwell') return 'paternal-grandmother-maxwell'
  if (line === 'maternal-collett') return 'maternal-collett'
  if (line === 'maternal-heermance-fonda') return 'maternal-heermance-fonda'
  if (line === 'maternal-groff-wiggin') return 'maternal-groff-wiggin'
  const id = person.id
  if (/burton|hatcher/.test(id)) return 'paternal-burton-hatcher'
  if (/askew|outlaw|read|hewlett|allen/.test(id) && !/fletcher/.test(id)) return 'paternal-askew-outlaw-read'
  if (/heermance|fonda|heuston|melius/.test(id)) return 'maternal-heermance-fonda'
  if (/wiggin|groff|wegele|webb|hagen/.test(id)) return 'maternal-groff-wiggin'
  if (/maxwell/.test(id)) return 'paternal-grandmother-maxwell'
  return 'paternal-stovall'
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
  const color = branchMeta(branchOf(person)).color
  return { fill: mixHex(color, '#F6F1E8', 0.74), ink: mixHex(color, '#1C140E', 0.62), accent: color }
}

function mixHex(from: string, to: string, amount: number): string {
  const parse = (hex: string) => [1, 3, 5].map((index) => Number.parseInt(hex.slice(index, index + 2), 16))
  const left = parse(from)
  const right = parse(to)
  const mixed = left.map((value, index) => Math.round(value + (right[index] - value) * amount))
  return `#${mixed.map((value) => value.toString(16).padStart(2, '0')).join('')}`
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
  const reverse = people.find((candidate) => candidate.spouse_id === person.id)
  if (reverse) return reverse
  const hint = (person.spouse ?? '').toLowerCase()
  if (!hint) return null
  const ranked = people
    .filter((candidate) => candidate.id !== person.id)
    .map((candidate) => ({ candidate, name: shortName(candidate.name).toLowerCase() }))
    .filter((row) => row.name.length > 8 && hint.includes(row.name))
    .sort((a, b) => b.name.length - a.name.length)
  return ranked[0]?.candidate ?? null
}

export function profileChildren(person: Person): Person[] {
  return people.filter((candidate) => candidate.parents.includes(person.id))
}

export function namedChildren(person: Person): string[] {
  return person.children.filter((child) => !byId.has(child))
}

export function closeSiblings(person: Person): Person[] {
  return siblingRecords(person)
    .profiles.filter((sibling) => sibling.generation <= 3)
    .sort((a, b) => (extractYear(a.birth_date) ?? 9999) - (extractYear(b.birth_date) ?? 9999) || a.name.localeCompare(b.name))
}

export interface CloseGroup {
  label: string
  people: Person[]
}

export interface CloseKin {
  person: Person
  kin: 'spouse' | 'child'
}

/** Spouse and children who sit beside a close-generation person, not on the ancestor path. */
export function closeHousehold(person: Person): CloseKin[] {
  const out: CloseKin[] = []
  const seen = new Set<string>()
  const onAncestorPath = (id: string) => pathToRoot(id).at(-1)?.id === ROOT_ID
  const spouse = spousePerson(person)
  if (spouse && spouse.id !== ROOT_ID && !onAncestorPath(spouse.id)) {
    out.push({ person: spouse, kin: 'spouse' })
    seen.add(spouse.id)
  }
  const root = byId.get(ROOT_ID)
  const rootSiblingIds = new Set(root ? closeSiblings(root).map((sibling) => sibling.id) : [])
  for (const child of profileChildren(person)) {
    if (seen.has(child.id) || child.id === ROOT_ID || rootSiblingIds.has(child.id) || onAncestorPath(child.id)) continue
    out.push({ person: child, kin: 'child' })
    seen.add(child.id)
  }
  return out
}

export function closeFamilyGroups(): CloseGroup[] {
  const root = byId.get(ROOT_ID)
  if (!root) return []
  const groups: CloseGroup[] = []
  const own = closeSiblings(root)
  if (own.length) groups.push({ label: 'Fletcher’s siblings', people: own })
  const [father, mother] = resolvedParents(root)
  const add = (person: Person | undefined, label: string) => {
    if (!person) return
    const siblings = closeSiblings(person)
    if (siblings.length) groups.push({ label, people: siblings })
    for (const grand of resolvedParents(person)) {
      const theirs = closeSiblings(grand)
      if (theirs.length) groups.push({ label: `Siblings of ${shortName(grand.name)}`, people: theirs })
    }
  }
  add(father, 'Dad’s siblings')
  add(mother, 'Mom’s siblings')
  const households: CloseGroup[] = []
  for (const group of groups) {
    for (const person of group.people) {
      const house = closeHousehold(person)
      if (house.length) households.push({ label: `${shortName(person.name)}’s family`, people: house.map((item) => item.person) })
    }
  }
  return [...groups, ...households]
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

const childrenOf = new Map<string, string[]>()
const spousesOf = new Map<string, string[]>()
for (const person of people) {
  for (const parentId of person.parents) {
    if (!byId.has(parentId)) continue
    const list = childrenOf.get(parentId) ?? []
    list.push(person.id)
    childrenOf.set(parentId, list)
  }
  if (person.spouse_id && byId.has(person.spouse_id)) {
    for (const [from, to] of [
      [person.id, person.spouse_id],
      [person.spouse_id, person.id],
    ] as const) {
      const list = spousesOf.get(from) ?? []
      if (!list.includes(to)) list.push(to)
      spousesOf.set(from, list)
    }
  }
}

export function pathToRoot(id: string): Person[] {
  const start = byId.get(id)
  if (!start) return []
  if (id === ROOT_ID) return [start]
  const previous = new Map<string, string | null>()
  const queue = [id]
  previous.set(id, null)
  let found = false
  while (queue.length) {
    const current = queue.shift()
    if (!current) break
    if (current === ROOT_ID) {
      found = true
      break
    }
    for (const childId of childrenOf.get(current) ?? []) {
      if (previous.has(childId)) continue
      previous.set(childId, current)
      queue.push(childId)
    }
  }
  if (!found) return [start]
  const chain: string[] = []
  let cursor: string | null = ROOT_ID
  while (cursor) {
    chain.push(cursor)
    cursor = previous.get(cursor) ?? null
  }
  chain.reverse()
  return chain.map((personId) => byId.get(personId)).filter((person): person is Person => Boolean(person))
}

export function sideOf(person: Person): 'home' | 'paternal' | 'maternal' {
  if (person.id === ROOT_ID) return 'home'
  const path = pathToRoot(person.id)
  const root = byId.get(ROOT_ID)
  if (!root || path.at(-1)?.id !== ROOT_ID) return person.line.startsWith('maternal') ? 'maternal' : 'paternal'
  const through = root.parents.find((parentId) => path.some((node) => node.id === parentId))
  return through === root.parents[1] ? 'maternal' : 'paternal'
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
  if (path.at(-1)?.id !== ROOT_ID) {
    const parentOnPath = resolvedParents(person).find((parent) => pathToRoot(parent.id).at(-1)?.id === ROOT_ID)
    const direct = parentOnPath
      ? profileChildren(parentOnPath).find((child) => child.id !== person.id && pathToRoot(child.id).at(-1)?.id === ROOT_ID)
      : undefined
    if (direct) return `Sibling of ${shortName(direct.name)}`
    const meta = branchMeta(branchOf(person))
    return `${sideOf(person) === 'maternal' ? 'Maternal' : 'Paternal'} allied · ${meta.label}`
  }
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
    if (person.id === 'gen11-susannah-hatcher-burton') visit('gen11-william-hatcher-jr', side, sort + 0.49)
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

export function reachesHome(id: string): boolean {
  const seen = new Set<string>()
  const stack = [id]
  while (stack.length) {
    const current = stack.pop()
    if (!current || seen.has(current)) continue
    seen.add(current)
    if (pathToRoot(current).at(-1)?.id === ROOT_ID) return true
    const person = byId.get(current)
    if (!person) continue
    for (const parentId of person.parents) {
      if (byId.has(parentId)) stack.push(parentId)
    }
    for (const spouseId of spousesOf.get(current) ?? []) stack.push(spouseId)
  }
  return false
}

export function lineageStats() {
  return {
    people: people.length,
    verified: people.filter((person) => person.confidence === 'verified').length,
    probable: people.filter((person) => person.confidence === 'probable').length,
    needsConfirmation: people.filter((person) => person.confidence === 'needs_confirmation').length,
    generations: lineage.generations_traced_verified_or_probable,
    stops: lineage.migration_stops.length,
    year: lineage.earliest_documented_year,
  }
}

export function patriots(): Person[] {
  return people
    .filter((person) => {
      if (!reachesHome(person.id)) return false
      const occupations = person.occupations.join(' ')
      if (/\brevolutionary war patriot\b/i.test(occupations)) return true
      return /american revolution/i.test(occupations) && /\b(private|captain|militia)\b/i.test(occupations)
    })
    .sort((a, b) => a.name.localeCompare(b.name))
}

export function familySearchUrl(pid: string): string {
  return `https://www.familysearch.org/en/tree/person/details/${pid}`
}

export function graphProblems(): string[] {
  const problems: string[] = []
  const allied = new Set(['gen11-william-hatcher-jr', 'gen12-william-hatcher-sr'])
  for (const person of people) {
    if (!reachesHome(person.id) && !allied.has(person.id)) problems.push(`no path to Fletcher: ${person.id}`)
    for (const parentId of person.parents) {
      if (!byId.has(parentId)) problems.push(`missing parent ${parentId} of ${person.id}`)
    }
  }
  if (!lineage.migration_stops.length) problems.push('no migration stops')
  return problems
}

export function searchPeople(query: string): Person[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return []
  return people
    .map((person) => {
      const hay = [person.name, person.birth_place, person.death_place, person.notes, person.occupations.join(' '), person.spouse ?? '', person.familysearch_pid ?? '']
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
