import storiesMd from '../content/archive/stories.md?raw'
import manifest from '../content/archive/manifest.json'
import { branchOf, extractYear, people, shortName } from './genealogy'
import type { BranchId } from '../types'

interface ArchiveCard {
  id: string
  title: string
  dateLabel: string
  year: number
  kind: string
  branch: BranchId
  summary: string
  excerpt: string
  facts: { label: string; value: string }[]
  personIds: string[]
  sourceTitle: string
  sourceUrl: string
  relatedIds: string[]
  image?: string
  body?: string
  attribution?: string
}

export interface ArchivePhoto {
  filename: string
  title: string
  caption: string
  source_url: string
  license: string
  attribution: string
  person_id: string
  person_ids: string[]
  src: string
}

export const archivePhotos: ArchivePhoto[] = manifest.media.map((item) => ({
  ...item,
  src: `/archive/media/${item.filename}`,
}))

export function photosForPerson(id: string): ArchivePhoto[] {
  return archivePhotos.filter((photo) => photo.person_ids.includes(id) || photo.person_id === id)
}

const archivePersonIds = new Set(archivePhotos.flatMap((photo) => [photo.person_id, ...photo.person_ids]))

export function personHasArchive(id: string): boolean {
  return archivePersonIds.has(id)
}

const articleFiles = import.meta.glob('../content/archive/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const articles = Object.entries(articleFiles)
  .sort(([a], [b]) => articleRank(a).localeCompare(articleRank(b), undefined, { numeric: true }))
  .map(([, markdown]) => markdown)

function articleRank(path: string): string {
  if (path.includes('complete-stovall-and-collett-family-summary')) return `0-${path}`
  return `1-${path}`
}

export const printablePosters: { title: string; detail: string; pdf: string; png: string }[] = [
  {
    title: 'Christmas ancestor chart',
    detail: 'Both sides, for the table',
    pdf: '/posters/stovall-collett-christmas-ancestor-chart.pdf',
    png: '/posters/stovall-collett-christmas-ancestor-chart.png',
  },
  {
    title: 'Stovall paternal line',
    detail: 'Dad’s side, Surrey to Missouri',
    pdf: '/posters/stovall-paternal-lineage-poster.pdf',
    png: '/posters/stovall-paternal-lineage-poster.png',
  },
  {
    title: 'Collett maternal line',
    detail: 'Mom’s side, Staffordshire to St. Louis',
    pdf: '/posters/collett-maternal-lineage-poster.pdf',
    png: '/posters/collett-maternal-lineage-poster.png',
  },
  {
    title: 'Full family tree',
    detail: 'Every documented person',
    pdf: '/posters/stovall-collett-full-family-tree.pdf',
    png: '/posters/stovall-collett-full-family-tree.png',
  },
]

function mentioned(text: string): string[] {
  const hay = text.toLowerCase()
  const hits = people.filter((person) => {
    const name = shortName(person.name).toLowerCase()
    if (name.length > 12 && hay.includes(name)) return true
    const year = extractYear(person.birth_date)
    const last = name.split(' ').at(-1) ?? ''
    return Boolean(year && last.length > 4 && hay.includes(last) && hay.includes(String(year)))
  })
  const seen = new Set<string>()
  const ids: string[] = []
  for (const person of hits) {
    if (seen.has(person.id)) continue
    seen.add(person.id)
    ids.push(person.id)
    if (ids.length === 8) break
  }
  return ids
}

function firstYear(text: string): number {
  const years = [...text.matchAll(/\b(1[0-9]\d{2}|20[0-2]\d)\b/g)].map((match) => Number(match[1]))
  if (!years.length) return 1475
  return Math.min(...years)
}

function storyArtifacts(): ArchiveCard[] {
  return storiesMd
    .split(/\n(?=## \d+\. )/)
    .map((block) => block.trim())
    .filter((block) => block.startsWith('## '))
    .map((block) => {
      const titleLine = block.match(/^## \d+\. (.+)$/m)?.[1]?.trim() ?? 'Family story'
      const body = block.replace(/^## .+\n/, '').trim()
      const source = body.match(/\*Source: ([^*]+)\*/)?.[1]?.trim() ?? 'Family archive'
      const excerpt = body.replace(/\*Source:[^*]+\*/, '').replace(/\*\*/g, '').trim().slice(0, 420)
      const personIds = mentioned(block)
      const lead = personIds[0] ? people.find((person) => person.id === personIds[0]) : undefined
      const id = `story-${titleLine.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48)}`
      return {
        id,
        title: titleLine,
        dateLabel: 'Family archive',
        year: firstYear(block),
        kind: 'Story',
        branch: lead ? branchOf(lead) : 'paternal-stovall',
        summary: excerpt.slice(0, 220),
        excerpt,
        body,
        facts: [{ label: 'Source', value: source }],
        personIds,
        sourceTitle: source,
        sourceUrl: '',
        relatedIds: [],
      }
    })
}

function articleArtifacts(): ArchiveCard[] {
  return articles.map((markdown, index) => {
    const title = markdown.match(/^# (.+)$/m)?.[1]?.trim() ?? `Article ${index + 1}`
    const body = markdown.replace(/^# .+\n/, '').trim()
    const personIds = mentioned(markdown)
    const lead = personIds[0] ? people.find((person) => person.id === personIds[0]) : undefined
    const year = firstYear(markdown)
    return {
      id: `article-${index + 1}`,
      title,
      dateLabel: 'Saved article',
      year,
      kind: 'Article',
      branch: lead ? branchOf(lead) : 'paternal-stovall',
      summary: body.replace(/\*\*/g, '').replace(/\n+/g, ' ').slice(0, 220),
      excerpt: body.replace(/\*\*/g, '').slice(0, 500),
      body,
      facts: [{ label: 'In the archive', value: `Article ${index + 1} of ${articles.length}` }],
      personIds,
      sourceTitle: title,
      sourceUrl: '',
      relatedIds: [],
    }
  })
}

function photoArtifacts(): ArchiveCard[] {
  return archivePhotos.map((photo) => {
    const lead = people.find((person) => person.id === photo.person_id)
    return {
      id: `photo-${photo.filename.replace(/\.jpg$/, '')}`,
      title: photo.title,
      dateLabel: 'Open-access photograph',
      year: firstYear(`${photo.title} ${photo.caption}`),
      kind: 'Photograph',
      branch: lead ? branchOf(lead) : 'paternal-stovall',
      summary: photo.caption,
      excerpt: photo.caption,
      body: `${photo.caption}\n\n${photo.attribution}. ${photo.license}.`,
      image: photo.src,
      attribution: `${photo.attribution}. ${photo.license}.`,
      facts: [
        { label: 'Attribution', value: photo.attribution },
        { label: 'License', value: photo.license },
      ],
      personIds: photo.person_ids.filter((id) => people.some((person) => person.id === id)),
      sourceTitle: photo.attribution,
      sourceUrl: photo.source_url,
      relatedIds: [],
    }
  })
}

export const archiveArtifacts: ArchiveCard[] = [...photoArtifacts(), ...storyArtifacts(), ...articleArtifacts()]

export function storiesForPerson(id: string): ArchiveCard[] {
  return archiveArtifacts.filter((item) => item.kind === 'Story' && item.personIds.includes(id))
}

export function articlesForPerson(id: string): ArchiveCard[] {
  return archiveArtifacts.filter((item) => item.kind === 'Article' && item.personIds.includes(id))
}
