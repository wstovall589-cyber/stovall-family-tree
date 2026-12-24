export type SuggestionCategory = 'correction' | 'biography' | 'missing_detail' | 'story' | 'photo_or_doc' | 'general'
export type SuggestionStatus = 'open' | 'resolved'

export interface Suggestion {
  id: string
  created_at: string
  submitted_by: string
  person_id: string | null
  person_name: string | null
  category: SuggestionCategory
  message: string
  status: SuggestionStatus
  admin_note: string | null
}

export const CATEGORY_LABEL: Record<SuggestionCategory, string> = {
  correction: 'Correction',
  biography: 'Biography / Memory',
  missing_detail: 'Missing Detail',
  story: 'Family Story',
  photo_or_doc: 'Photo or Document',
  general: 'General Suggestion',
}

const API = 'https://stovall-suggestions-api.stovall-family.workers.dev'
const NAME_KEY = 'stovall-family-name'

let suggestions: Suggestion[] = []
let loaded = false
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

export function subscribeSuggestions(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function suggestionSnapshot() {
  return suggestions
}

export function openSuggestionCount() {
  return suggestions.filter((item) => item.status === 'open').length
}

export function rememberedName(): string {
  try {
    return localStorage.getItem(NAME_KEY) ?? ''
  } catch {
    return ''
  }
}

export function rememberName(name: string) {
  try {
    localStorage.setItem(NAME_KEY, name)
  } catch {
    /* private mode */
  }
}

async function request(path: string, init?: RequestInit) {
  let response: Response
  try {
    response = await fetch(`${API}${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        'X-Family-Key': 'stovall-family-2026',
        ...(init?.headers ?? {}),
      },
    })
  } catch {
    throw new Error('The family request book could not be reached. Try again in a moment.')
  }
  if (!response.ok) {
    throw new Error(`The family request book answered ${response.status}.`)
  }
  return response.json()
}

export async function refreshSuggestions(): Promise<Suggestion[]> {
  const body = (await request('/api/suggestions')) as { suggestions: Suggestion[] }
  suggestions = body.suggestions ?? []
  loaded = true
  emit()
  return suggestions
}

export function suggestionsLoaded() {
  return loaded
}

export async function createSuggestion(input: {
  submitted_by: string
  person_id?: string | null
  person_name?: string | null
  category: SuggestionCategory
  message: string
}): Promise<Suggestion> {
  const body = (await request('/api/suggestions', {
    method: 'POST',
    body: JSON.stringify({
      submitted_by: input.submitted_by,
      person_id: input.person_id || undefined,
      person_name: input.person_name || undefined,
      category: input.category,
      message: input.message,
    }),
  })) as { suggestion: Suggestion }
  rememberName(input.submitted_by.trim())
  await refreshSuggestions()
  return body.suggestion
}

export async function updateSuggestion(id: string, patch: { status?: SuggestionStatus; admin_note?: string }): Promise<Suggestion> {
  const body = (await request(`/api/suggestions/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(patch),
  })) as { suggestion: Suggestion }
  suggestions = suggestions.map((item) => (item.id === id ? body.suggestion : item))
  emit()
  return body.suggestion
}
