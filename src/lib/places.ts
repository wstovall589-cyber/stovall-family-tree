import type { BranchFilter, BranchId, MigrationStop } from '../types'
import { branchMeta, branchOf, lineage, matchesBranch, people } from './genealogy'

export interface PlaceLink {
  stop: MigrationStop
  index: number
  personIds: string[]
  branch: BranchId
}

const STOP_BRANCH: Record<string, BranchId> = {
  'paternal-stovall': 'paternal-stovall',
  'maternal-collett': 'maternal-collett',
  'maternal-heermance-fonda': 'maternal-heermance-fonda',
  'paternal-burton-hatcher': 'paternal-burton-hatcher',
  'paternal-askew-outlaw-read': 'paternal-askew-outlaw-read',
  'maternal-groff-wiggin': 'maternal-groff-wiggin',
}

const KEYWORDS = [
  ['cranleigh', 'albury', 'surrey'],
  ['jamestown', 'henrico', 'powhatan', 'goochland', 'lunenburg', 'deep creek'],
  ['granville', 'grassy creek'],
  ['wilkes', 'lincoln county', 'georgia'],
  ['moulton', 'lawrence county', 'alabama'],
  ['verona', 'pontotoc', 'panola'],
  ['clinton', 'hinds'],
  ['greenville', 'leland', 'stoneville', 'washington county'],
  ['houston'],
  ['st. louis', 'chesterfield', 'kirkwood', 'oakville'],
  ['mavesyn', 'colwich', 'haywood', 'staffordshire', 'wolverhampton'],
  ['liverpool'],
  ['atchison', 'nortonville'],
  ['detroit', 'st. joseph', 'oak park'],
  ['appleton', 'wisconsin rapids', 'madison', 'de pere'],
  ['oakville', 'chesterfield'],
  ['friesland', 'lutkewierum', 'nijland', 'kollum', 'eagum'],
  ['ruinen', 'drenthe'],
  ['albany', 'beverwyck', 'rensselaer'],
  ['kingston', 'rhinebeck', 'claverack', 'livingston', 'hudson', 'catskill'],
  ['varina', 'turkey island', 'cobbs'],
  ['norfolk'],
  ['chowan', 'bertie'],
  ['decatur', 'macon county'],
  ['allenwood', 'union county'],
  ['nortonville'],
  ['ellsworth', 'pittsburgh'],
  ['pencader', 'new castle', 'delaware'],
  ['cecil'],
  ['chestnut level', 'drumore', 'lancaster'],
  ['york county', 'rock hill'],
  ['mount hope', 'rowan county', 'kentucky', 'tennessee'],
  ['lycoming', 'williamsport'],
  ['hocking', 'leavenworth'],
  ['lutkewierum', 'nijland', 'kollum'],
  ['bramley', 'cranleigh', 'albury', 'blackheath', 'farley'],
  ['stettin', 'pomerania', 'bredstedt', 'schleswig'],
  ['turnhout', 'brabant'],
]

function stopBranch(line: string): BranchId {
  return STOP_BRANCH[line] ?? 'paternal-stovall'
}

export const places: PlaceLink[] = lineage.migration_stops.map((stop, index) => {
  const words = KEYWORDS[index] ?? []
  const branch = stopBranch(stop.line)
  const personIds = people
    .filter((person) => {
      const hay = `${person.birth_place ?? ''} ${person.death_place ?? ''}`.toLowerCase()
      if (!words.some((word) => hay.includes(word))) return false
      if (index === 15) return branchOf(person) === 'maternal-collett' || /oakville|chesterfield/i.test(hay)
      if (index === 9) return branchOf(person) !== 'maternal-collett' || /kirkwood|st\. louis/i.test(hay)
      if (index === 20) return branchOf(person) === 'paternal-burton-hatcher' || /hatcher|burton|cobbs/i.test(hay)
      if (index === 1) return branchOf(person) !== 'paternal-burton-hatcher'
      if (index === 4) return person.line !== 'paternal-allied-south'
      return true
    })
    .map((person) => person.id)
  return { stop, index, personIds, branch }
})

export const routeLines: { line: string; branch: BranchId; label: string; color: string }[] = [
  { line: 'paternal-stovall', branch: 'paternal-stovall', label: 'Stovall · Surrey to St. Louis', color: branchMeta('paternal-stovall').color },
  { line: 'paternal-burton-hatcher', branch: 'paternal-burton-hatcher', label: 'Burton & Hatcher · Henrico', color: branchMeta('paternal-burton-hatcher').color },
  { line: 'paternal-askew-outlaw-read', branch: 'paternal-askew-outlaw-read', label: 'Askew & Read · Norfolk to Illinois', color: branchMeta('paternal-askew-outlaw-read').color },
  { line: 'paternal-allied-south', branch: 'paternal-stovall', label: 'Ewing & McWhorter · Delaware to Alabama', color: '#6B3E2A' },
  { line: 'maternal-collett', branch: 'maternal-collett', label: 'Collett · Staffordshire to St. Louis', color: branchMeta('maternal-collett').color },
  { line: 'maternal-heermance-fonda', branch: 'maternal-heermance-fonda', label: 'Fonda · Friesland to the Hudson', color: branchMeta('maternal-heermance-fonda').color },
  { line: 'maternal-groff-wiggin', branch: 'maternal-groff-wiggin', label: 'Groff · Pennsylvania to Kansas', color: branchMeta('maternal-groff-wiggin').color },
]

export function placeMatches(place: PlaceLink, filter: BranchFilter): boolean {
  if (filter === 'all') return true
  if (place.branch === filter) return true
  return place.personIds.some((id) => {
    const person = people.find((candidate) => candidate.id === id)
    return person ? matchesBranch(person, filter) : false
  })
}

export function routeFor(line: string, filter: BranchFilter): [number, number][] {
  const route = routeLines.find((item) => item.line === line)
  if (filter !== 'all' && route && route.branch !== filter) return []
  return places.filter((place) => place.stop.line === line).map((place) => [place.stop.lat, place.stop.lng])
}

export function arcBetween(a: [number, number], b: [number, number]): [number, number][] {
  const [lat1, lng1] = a
  const [lat2, lng2] = b
  const dx = lat2 - lat1
  const dy = lng2 - lng1
  const len = Math.hypot(dx, dy) || 1
  const bend = Math.min(8, len * 0.06)
  const cLat = (lat1 + lat2) / 2 + (-dy / len) * bend
  const cLng = (lng1 + lng2) / 2 + (dx / len) * bend
  const points: [number, number][] = []
  for (let i = 0; i <= 24; i += 1) {
    const t = i / 24
    const u = 1 - t
    points.push([u * u * lat1 + 2 * u * t * cLat + t * t * lat2, u * u * lng1 + 2 * u * t * cLng + t * t * lng2])
  }
  return points
}
