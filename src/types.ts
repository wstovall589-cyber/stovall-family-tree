export type Confidence = 'verified' | 'probable' | 'needs_confirmation'

export type LineId = string

export type BranchId =
  | 'paternal-stovall'
  | 'paternal-burton-hatcher'
  | 'paternal-askew-outlaw-read'
  | 'paternal-grandmother-maxwell'
  | 'maternal-collett'
  | 'maternal-heermance-fonda'
  | 'maternal-groff-wiggin'

export interface Source {
  title: string
  url: string
  excerpt: string
}

export interface Person {
  id: string
  generation: number
  line: LineId
  name: string
  birth_date: string | null
  birth_place: string | null
  death_date: string | null
  death_place: string | null
  spouse: string | null
  spouse_id?: string
  familysearch_pid?: string | null
  parents: string[]
  children: string[]
  occupations: string[]
  notes: string
  confidence: Confidence
  sources: Source[]
}

export interface MigrationStop {
  line: string
  year_range: string
  place: string
  lat: number
  lng: number
  generation: string
  summary: string
}

export interface Gap {
  area: string
  question: string
  why_it_matters: string
}

export interface BranchMeta {
  id: string
  label: string
  origin: string
  generations_traced: number
  generations_verified: number
  color: string
}

export interface LineageFile {
  subject: string
  compiled_date: string
  generations_traced_verified_or_probable: number
  generations_including_unverified_tradition: number
  earliest_documented_year: number
  earliest_documented_place: string
  people: Person[]
  migration_stops: MigrationStop[]
  gaps_and_questions: Gap[]
  branches: BranchMeta[]
}

export type BranchFilter = 'all' | BranchId
export type AppView = 'tree' | 'artifacts' | 'timeline' | 'places' | 'summary' | 'biographies' | 'requests'
export type TreeMode = 'fan' | 'sides' | 'list'
