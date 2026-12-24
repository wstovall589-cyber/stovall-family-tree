import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { artifactById } from './lib/artifacts'
import { byId } from './lib/genealogy'
import { addPhoto, deletePhoto, listPhotos, loadNotes, writeNotes, type FamilyPhoto } from './lib/storage'
import type { AppView, BranchFilter, TreeMode } from './types'

interface HashState {
  view: AppView
  personId: string | null
  artifactId: string | null
  placeIndex: number | null
  chapter: string
}

function isView(value: string): value is AppView {
  return ['tree', 'artifacts', 'timeline', 'places', 'summary', 'biographies', 'requests'].includes(value)
}

export function parseHash(hash: string): HashState {
  const [head = '', tail = ''] = hash.replace(/^#\/?/, '').split('/')
  const view = isView(head) ? head : 'tree'
  const personId =
    tail && byId.has(tail) && (view === 'tree' || view === 'timeline' || view === 'places') ? tail : null
  const artifactId = view === 'artifacts' && tail && artifactById(tail) ? tail : null
  const placeIndex = view === 'places' && /^\d+$/.test(tail) ? Number(tail) : null
  const chapter = view === 'summary' && tail ? tail : 'cover'
  return { view, personId, artifactId, placeIndex, chapter }
}

function buildHash(state: HashState): string {
  if (state.view === 'tree' && state.personId) return `tree/${state.personId}`
  if (state.view === 'timeline' && state.personId) return `timeline/${state.personId}`
  if (state.view === 'artifacts' && state.artifactId) return `artifacts/${state.artifactId}`
  if (state.view === 'places' && state.placeIndex !== null) return `places/${state.placeIndex}`
  if (state.view === 'summary' && state.chapter !== 'cover') return `summary/${state.chapter}`
  return state.view
}

interface AppContextValue extends HashState {
  setView: (view: AppView) => void
  branch: BranchFilter
  setBranch: (branch: BranchFilter) => void
  openPerson: (id: string) => void
  closePerson: () => void
  showInTree: (id: string) => void
  focusId: string | null
  setFocusId: (id: string | null) => void
  openArtifact: (id: string) => void
  closeArtifact: () => void
  openPlace: (index: number) => void
  closePlace: () => void
  palette: boolean
  setPalette: (open: boolean) => void
  treeMode: TreeMode
  setTreeMode: (mode: TreeMode) => void
  notes: Record<string, string>
  setNote: (id: string, value: string) => void
  photos: FamilyPhoto[]
  photoUrls: Record<string, string>
  refreshPhotos: () => Promise<void>
  savePhoto: (input: { file: File; personId: string | null; title: string; note: string }) => Promise<void>
  removePhoto: (id: string) => Promise<void>
  photoOpen: boolean
  setPhotoOpen: (open: boolean) => void
  setChapter: (chapter: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const initial = useMemo(() => parseHash(window.location.hash), [])
  const [view, setViewState] = useState<AppView>(initial.view)
  const [personId, setPersonId] = useState<string | null>(initial.personId)
  const [artifactId, setArtifactId] = useState<string | null>(initial.artifactId)
  const [placeIndex, setPlaceIndex] = useState<number | null>(initial.placeIndex)
  const [chapter, setChapter] = useState(initial.chapter)
  const [branch, setBranch] = useState<BranchFilter>('all')
  const [palette, setPalette] = useState(false)
  const [focusId, setFocusId] = useState<string | null>(initial.personId)
  const [treeMode, setTreeMode] = useState<TreeMode>(() => (window.innerWidth < 800 ? 'list' : 'fan'))
  const [notes, setNotes] = useState<Record<string, string>>(() => loadNotes())
  const [photos, setPhotos] = useState<FamilyPhoto[]>([])
  const [photoUrls, setPhotoUrls] = useState<Record<string, string>>({})
  const [photoOpen, setPhotoOpen] = useState(false)

  const refreshPhotos = useCallback(async () => {
    const rows = await listPhotos()
    setPhotos(rows)
    setPhotoUrls((previous) => {
      for (const url of Object.values(previous)) URL.revokeObjectURL(url)
      const next: Record<string, string> = {}
      for (const row of rows) next[row.id] = URL.createObjectURL(row.blob)
      return next
    })
  }, [])

  useEffect(() => {
    refreshPhotos().catch((error: unknown) => console.error(error))
  }, [refreshPhotos])

  useEffect(() => {
    const hash = buildHash({ view, personId, artifactId, placeIndex, chapter })
    if (window.location.hash !== `#${hash}`) {
      window.history.replaceState(null, '', `#${hash}`)
    }
  }, [view, personId, artifactId, placeIndex, chapter])

  useEffect(() => {
    const onPop = () => {
      const next = parseHash(window.location.hash)
      setViewState(next.view)
      setPersonId(next.personId)
      setArtifactId(next.artifactId)
      setPlaceIndex(next.placeIndex)
      setChapter(next.chapter)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPalette((open) => !open)
      }
      if (event.key === 'Escape') {
        setPalette(false)
        setPhotoOpen(false)
        setArtifactId(null)
        setPersonId(null)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const setView = useCallback((next: AppView) => {
    setViewState(next)
    if (next !== 'artifacts') setArtifactId(null)
  }, [])

  const openPerson = useCallback((id: string) => {
    if (!byId.has(id)) return
    setPersonId(id)
    setFocusId(id)
    setPalette(false)
  }, [])

  const showInTree = useCallback((id: string) => {
    setViewState('tree')
    setFocusId(id)
    setPersonId(id)
    if (window.innerWidth < 800) setTreeMode('list')
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      view,
      personId,
      artifactId,
      placeIndex,
      chapter,
      setView,
      branch,
      setBranch,
      openPerson,
      closePerson: () => setPersonId(null),
      showInTree,
      focusId,
      setFocusId,
      openArtifact: (id: string) => {
        setViewState('artifacts')
        setArtifactId(id)
        setPalette(false)
      },
      closeArtifact: () => setArtifactId(null),
      openPlace: (index: number) => {
        setViewState('places')
        setPlaceIndex(index)
        setPalette(false)
      },
      closePlace: () => setPlaceIndex(null),
      palette,
      setPalette,
      treeMode,
      setTreeMode,
      notes,
      setNote: (id: string, note: string) => {
        setNotes((previous) => {
          const next = { ...previous }
          if (note.trim()) next[id] = note
          else delete next[id]
          writeNotes(next)
          return next
        })
      },
      photos,
      photoUrls,
      refreshPhotos,
      savePhoto: async (input) => {
        await addPhoto(input)
        await refreshPhotos()
      },
      removePhoto: async (id: string) => {
        await deletePhoto(id)
        await refreshPhotos()
      },
      photoOpen,
      setPhotoOpen,
      setChapter,
    }),
    [
      view,
      personId,
      artifactId,
      placeIndex,
      chapter,
      setView,
      branch,
      openPerson,
      showInTree,
      focusId,
      palette,
      treeMode,
      notes,
      photos,
      photoUrls,
      refreshPhotos,
      photoOpen,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const value = useContext(AppContext)
  if (!value) throw new Error('useApp must be used within AppProvider')
  return value
}
