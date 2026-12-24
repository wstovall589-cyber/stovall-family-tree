import { lazy, Suspense } from 'react'
import { AppProvider, useApp } from './app-state'
import { AncestorDrawer } from './components/AncestorDrawer'
import { CommandPalette, Header, Nav, PhotoDialog } from './components/Chrome'
import { ArtifactsView } from './components/views/ArtifactsView'
import { BiographiesView } from './components/views/BiographiesView'
import { RequestsView } from './components/views/RequestsView'
import { SummaryView } from './components/views/SummaryView'
import { TimelineView } from './components/views/TimelineView'
import { TreeView } from './components/views/TreeView'

const PlacesView = lazy(() => import('./components/views/PlacesView').then((mod) => ({ default: mod.PlacesView })))

export function App() {
  return (
    <AppProvider>
      <Frame />
    </AppProvider>
  )
}

function Frame() {
  const app = useApp()
  return (
    <div className="h-dvh bg-[#141311] md:p-3 lg:p-4">
      <div className="app-grain relative flex h-full min-h-0 flex-col overflow-hidden md:rounded-[28px] md:shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
        <Header />
        <main className="relative min-h-0 flex-1" data-view={app.view}>
          <div className="absolute inset-x-0 top-0 bottom-[5.25rem]">
            {app.view === 'tree' && <TreeView />}
            {app.view === 'artifacts' && <ArtifactsView />}
            {app.view === 'timeline' && <TimelineView />}
            {app.view === 'places' && (
              <Suspense fallback={<div className="grid h-full place-items-center text-sm text-muted">Opening the map…</div>}>
                <PlacesView />
              </Suspense>
            )}
            {app.view === 'summary' && <SummaryView />}
            {app.view === 'biographies' && <BiographiesView />}
            {app.view === 'requests' && <RequestsView />}
          </div>
        </main>
        <Nav />
        <AncestorDrawer />
        <CommandPalette />
        <PhotoDialog />
      </div>
    </div>
  )
}
