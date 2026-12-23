import type { BranchFilter } from '../types'
import { lineage, matchesBranch, people } from './genealogy'
import type { MigrationStop } from '../types'

export interface PlaceLink {
  stop: MigrationStop
  index: number
  personIds: string[]
}

const links: string[][] = [
  [
    'gen14-john-stovold',
    'gen13-george-stovold-sr',
    'gen12-george-stovold-jr',
    'gen11-george-stovold',
    'gen10-bartholomew-stovall',
  ],
  ['gen10-bartholomew-stovall', 'gen10-anne-burton', 'gen9-john-stovall-sr', 'gen8-josiah-stovall-sr'],
  ['gen9-john-stovall-sr', 'gen9-dorcas-stovall', 'gen8-josiah-stovall-sr', 'gen7-william-stovall', 'gen7-cynthia-ann-tatom'],
  ['gen8-josiah-stovall-sr', 'gen7-william-stovall', 'gen7-cynthia-ann-tatom'],
  ['gen7-william-stovall', 'gen7-cynthia-ann-tatom', 'gen6-william-tatum-stovall', 'gen6-sara-clementine-ewing'],
  ['gen7-william-stovall', 'gen6-william-tatum-stovall', 'gen5-peter-simpson-stovall', 'gen5-anna-read-askew'],
  ['gen5-peter-simpson-stovall', 'gen8-mary-polly-hicks'],
  [
    'gen6-william-tatum-stovall',
    'gen5-anna-read-askew',
    'gen4-john-askew-stovall-sr',
    'gen4-willie-o-fletcher',
    'gen3-william-fletcher-stovall-sr',
  ],
  ['gen2-william-fletcher-stovall-jr', 'gen3-william-fletcher-stovall-sr'],
  [
    'gen3-william-fletcher-stovall-sr',
    'gen3-corinne-stovall',
    'gen2-william-fletcher-stovall-jr',
    'gen2-jamie-marie-collett',
    'gen1-william-fletcher-stovall-iii',
    'gen3-kent-groff-collett',
  ],
  [
    'gen13-thomas-collett-1646',
    'gen12-william-collett-1682',
    'gen11-thomas-collett-1717',
    'gen10-benjamin-collett',
    'gen9-john-collett-1764',
    'gen8-john-collett-1796',
    'gen8-mary-elizabeth-barrow',
    'gen7-john-collett-1832',
  ],
  ['gen7-john-collett-1832', 'gen6-robert-william-barrow-collett', 'gen7-mary-elizabeth-heuston'],
  [
    'gen7-john-collett-1832',
    'gen6-robert-william-barrow-collett',
    'gen6-annie-heermance',
    'gen5-william-barrow-collett-jr',
    'gen5-vera-frances-groff',
    'gen4-groff-collett',
  ],
  ['gen4-groff-collett', 'gen4-lila-grace-wiggin', 'gen5-william-barrow-collett-jr'],
  [
    'gen4-groff-collett',
    'gen3-kent-groff-collett',
    'gen3-constance-hagen',
    'gen2-jamie-marie-collett',
    'gen5-vera-frances-groff',
  ],
  [
    'gen3-kent-groff-collett',
    'gen2-jamie-marie-collett',
    'gen2-william-fletcher-stovall-jr',
    'gen1-william-fletcher-stovall-iii',
  ],
]

export const places: PlaceLink[] = lineage.migration_stops.map((stop, index) => ({
  stop,
  index,
  personIds: (links[index] ?? []).filter((id) => people.some((person) => person.id === id)),
}))

export function placeMatches(place: PlaceLink, filter: BranchFilter): boolean {
  if (filter === 'all') return true
  if (filter === 'stovall' && place.stop.line === 'paternal-stovall') return true
  if (filter === 'collett' && place.stop.line === 'maternal-collett') return true
  return place.personIds.some((id) => {
    const person = people.find((candidate) => candidate.id === id)
    return person ? matchesBranch(person, filter) : false
  })
}

export function routeFor(line: MigrationStop['line'], filter: BranchFilter): [number, number][] {
  if (filter === 'allied') return []
  if (filter === 'stovall' && line !== 'paternal-stovall') return []
  if (filter === 'collett' && line !== 'maternal-collett') return []
  return places.filter((place) => place.stop.line === line).map((place) => [place.stop.lat, place.stop.lng])
}

export function arcBetween(a: [number, number], b: [number, number]): [number, number][] {
  const [lat1, lng1] = a
  const [lat2, lng2] = b
  const dx = lat2 - lat1
  const dy = lng2 - lng1
  const len = Math.hypot(dx, dy) || 1
  const bend = Math.min(10, len * 0.08)
  const cLat = (lat1 + lat2) / 2 + (-dy / len) * bend
  const cLng = (lng1 + lng2) / 2 + (dx / len) * bend
  const points: [number, number][] = []
  for (let i = 0; i <= 28; i += 1) {
    const t = i / 28
    const u = 1 - t
    points.push([u * u * lat1 + 2 * u * t * cLat + t * t * lat2, u * u * lng1 + 2 * u * t * cLng + t * t * lng2])
  }
  return points
}
