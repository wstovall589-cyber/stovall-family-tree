import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../src/data/lineage.json', import.meta.url), 'utf8'))
const ids = new Set(data.people.map((person) => person.id))
const errors = []

if (data.people.length !== 289) errors.push(`people ${data.people.length}`)
if (data.migration_stops.length !== 38) errors.push(`stops ${data.migration_stops.length}`)
const counts = { verified: 0, probable: 0, needs_confirmation: 0 }
for (const person of data.people) counts[person.confidence] = (counts[person.confidence] ?? 0) + 1
if (counts.verified !== 256 || counts.probable !== 32 || counts.needs_confirmation !== 1) errors.push(`confidence ${JSON.stringify(counts)}`)
if (data.generations_traced_verified_or_probable !== 18) errors.push('generations')
if (data.earliest_documented_year !== 1475) errors.push('year')

const allowed = new Set(['verified', 'probable', 'needs_confirmation'])
for (const person of data.people) {
  if (!person.name || !allowed.has(person.confidence)) errors.push(`bad person ${person.id}`)
  if (!Array.isArray(person.sources) || person.sources.length === 0) errors.push(`no sources ${person.id}`)
}

const childOf = new Map()
const spousesOf = new Map()
for (const person of data.people) {
  for (const parent of person.parents) {
    if (!ids.has(parent)) continue
    const list = childOf.get(parent) ?? []
    list.push(person.id)
    childOf.set(parent, list)
  }
  if (person.spouse_id && ids.has(person.spouse_id)) {
    for (const [from, to] of [[person.id, person.spouse_id], [person.spouse_id, person.id]]) {
      const list = spousesOf.get(from) ?? []
      if (!list.includes(to)) list.push(to)
      spousesOf.set(from, list)
    }
  }
}

const required = [
  'gen2-james-fitzgerald',
  'gen1-teagan-fitzgerald',
  'gen4-joseph-vincent-maxwell',
  'gen4-margaret-mary-maxwell',
  'gen3-marilyn-maxwell-klein',
  'gen3-robert-maxwell',
  'gen18-henne-jeltesz',
  'gen18-sybbel-unknown',
  'gen17-eernst-unknown',
  'gen13-richard-farley',
  'gen13-elizabeth-aldridge',
  'gen12-evert-evertsen-pels',
  'gen5-samuel-thomas-maxwell',
  'gen5-sarah-nelson-chapman',
  'gen6-joseph-maxwell',
  'gen6-nancy-herbert',
  'gen9-thomas-barrow',
  'gen9-hannah-barrow',
  'gen11-hugh-mcwhorter-sr',
  'gen12-phoebe-bruen',
  'gen11-william-barry-sr',
  'gen12-duncan-campbell',
]
const byIdEarly = new Map(data.people.map((person) => [person.id, person]))
for (const id of required) {
  if (!byIdEarly.has(id)) errors.push(`missing ${id}`)
}
const marilyn = byIdEarly.get('gen2-marilyn-stovall-fitzgerald')
if (marilyn?.spouse_id !== 'gen2-james-fitzgerald' || !marilyn.children.includes('gen1-teagan-fitzgerald')) errors.push('marilyn links')
const corinne = byIdEarly.get('gen3-corinne-stovall')
if (!corinne?.parents.includes('gen4-joseph-vincent-maxwell') || !corinne.parents.includes('gen4-margaret-mary-maxwell')) errors.push('corinne parents')
const ewing = byIdEarly.get('gen8-charles-ewing')
if (!ewing || !String(ewing.death_date).includes('1822')) errors.push(`ewing death ${ewing?.death_date}`)

const root = 'gen1-william-fletcher-stovall-iii'
const allied = new Set(['gen11-william-hatcher-jr', 'gen12-william-hatcher-sr'])
const byId = new Map(data.people.map((person) => [person.id, person]))
function reachesRoot(start) {
  const queue = [start]
  const seen = new Set()
  while (queue.length) {
    const id = queue.shift()
    if (!id || seen.has(id)) continue
    seen.add(id)
    const down = [id]
    const downSeen = new Set()
    while (down.length) {
      const current = down.shift()
      if (!current || downSeen.has(current)) continue
      downSeen.add(current)
      if (current === root) return true
      for (const child of childOf.get(current) ?? []) down.push(child)
    }
    for (const parent of byId.get(id)?.parents ?? []) {
      if (ids.has(parent)) queue.push(parent)
    }
    for (const spouse of spousesOf.get(id) ?? []) queue.push(spouse)
  }
  return false
}
for (const person of data.people) {
  if (!reachesRoot(person.id) && !allied.has(person.id)) errors.push(`disconnected ${person.id}`)
  for (const parent of person.parents) {
    if (!byId.has(parent)) errors.push(`missing parent ${parent} of ${person.id}`)
  }
}

for (const stop of data.migration_stops) {
  if (typeof stop.lat !== 'number' || typeof stop.lng !== 'number') errors.push(`coords ${stop.place}`)
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log('lineage graph ok', data.people.length, 'people', data.migration_stops.length, 'stops')
