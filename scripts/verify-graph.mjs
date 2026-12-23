import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../src/data/lineage.json', import.meta.url), 'utf8'))
const ids = new Set(data.people.map((person) => person.id))
const errors = []

if (data.people.length !== 248) errors.push(`people ${data.people.length}`)
if (data.migration_stops.length !== 34) errors.push(`stops ${data.migration_stops.length}`)
const counts = { verified: 0, probable: 0, needs_confirmation: 0 }
for (const person of data.people) counts[person.confidence] = (counts[person.confidence] ?? 0) + 1
if (counts.verified !== 207 || counts.probable !== 40 || counts.needs_confirmation !== 1) errors.push(`confidence ${JSON.stringify(counts)}`)
if (data.generations_traced_verified_or_probable !== 17) errors.push('generations')
if (data.earliest_documented_year !== 1500) errors.push('year')

const allowed = new Set(['verified', 'probable', 'needs_confirmation'])
for (const person of data.people) {
  if (!person.name || !allowed.has(person.confidence)) errors.push(`bad person ${person.id}`)
  if (!Array.isArray(person.sources) || person.sources.length === 0) errors.push(`no sources ${person.id}`)
}

const childOf = new Map()
for (const person of data.people) {
  for (const parent of person.parents) {
    if (!ids.has(parent)) continue
    const list = childOf.get(parent) ?? []
    list.push(person.id)
    childOf.set(parent, list)
  }
}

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
