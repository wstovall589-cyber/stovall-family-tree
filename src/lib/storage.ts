const NOTES_KEY = 'stovall-family-notes-v1'
const DB_NAME = 'stovall-family'
const STORE = 'photos'

export interface FamilyPhoto {
  id: string
  personId: string | null
  title: string
  note: string
  createdAt: string
  blob: Blob
}

export function loadNotes(): Record<string, string> {
  try {
    const parsed = JSON.parse(localStorage.getItem(NOTES_KEY) ?? '{}') as unknown
    if (!parsed || typeof parsed !== 'object') return {}
    return parsed as Record<string, string>
  } catch {
    return {}
  }
}

export function writeNotes(notes: Record<string, string>) {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes))
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE, { keyPath: 'id' })
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

export async function listPhotos(): Promise<FamilyPhoto[]> {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readonly')
    const request = tx.objectStore(STORE).getAll()
    request.onsuccess = () => {
      const rows = (request.result as FamilyPhoto[]).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      resolve(rows)
    }
    request.onerror = () => reject(request.error)
  })
}

export async function addPhoto(input: {
  file: File
  personId: string | null
  title: string
  note: string
}): Promise<void> {
  const db = await openDb()
  const record: FamilyPhoto = {
    id: crypto.randomUUID(),
    personId: input.personId,
    title: input.title.trim() || input.file.name.replace(/\.[^.]+$/, ''),
    note: input.note.trim(),
    createdAt: new Date().toISOString(),
    blob: input.file,
  }
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).put(record)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

export async function deletePhoto(id: string): Promise<void> {
  const db = await openDb()
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite')
    tx.objectStore(STORE).delete(id)
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}
