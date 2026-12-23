import { readFileSync } from 'node:fs'

const data = JSON.parse(readFileSync(new URL('../src/data/lineage.json', import.meta.url), 'utf8'))
const ids = new Set(data.people.map((person) => person.id))
const errors = []

if (data.people.length !== 40) errors.push(`people ${data.people.length}`)
if (data.migration_stops.length !== 16) errors.push(`stops ${data.migration_stops.length}`)
if (data.generations_traced_verified_or_probable !== 13) errors.push('generations')
if (data.earliest_documented_year !== 1555) errors.push('year')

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
for (const person of data.people) {
  let current = person.id
  const seen = new Set()
  while (current && current !== root && !seen.has(current)) {
    seen.add(current)
    const child = data.people.find((candidate) => candidate.parents.includes(current))
    current = child?.id
  }
  if (current !== root) errors.push(`disconnected ${person.id}`)
}

for (const stop of data.migration_stops) {
  if (typeof stop.lat !== 'number' || typeof stop.lng !== 'number') errors.push(`coords ${stop.place}`)
}

if (errors.length) {
  console.error(errors.join('\n'))
  process.exit(1)
}
console.log('lineage graph ok', data.people.length, 'people', data.migration_stops.length, 'stops')
