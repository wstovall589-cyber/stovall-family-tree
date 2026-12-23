import { useEffect, useMemo, useState } from 'react'
import { MapContainer, Marker, Polyline, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import { useApp } from '../../app-state'
import { byId, lifespan, relationshipLabel, shortName } from '../../lib/genealogy'
import { arcBetween, placeMatches, places, routeFor } from '../../lib/places'
import { timelineEntries } from '../../lib/timeline'
import { ConfidenceBadge } from '../ui'

export function PlacesView() {
  const app = useApp()
  const [routes, setRoutes] = useState(true)
  const visible = places.filter((place) => placeMatches(place, app.branch))
  const selected = app.placeIndex !== null ? places[app.placeIndex] : undefined
  const positions = visible.map((place) => [place.stop.lat, place.stop.lng] as [number, number])
  const fitKey = visible.map((place) => place.index).join(',')
  const stovall = routeFor('paternal-stovall', app.branch)
  const collett = routeFor('maternal-collett', app.branch)

  return (
    <div className="relative h-full">
      <MapContainer center={[40, -40]} zoom={3} className="h-full w-full" zoomControl={false} scrollWheelZoom>
        <TileLayer
          attribution="Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ"
          url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
        />
        <TileLayer url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}" />
        <Fit positions={positions} fitKey={fitKey} />
        {selected && <FlyTo lat={selected.stop.lat} lng={selected.stop.lng} />}
        {routes && <Route points={stovall} color="#C17A45" />}
        {routes && <Route points={collett} color="#5C7A50" />}
        {visible.map((place) => (
          <Marker
            key={place.index}
            position={[place.stop.lat, place.stop.lng]}
            icon={pinIcon(place.index + 1, place.stop.line === 'paternal-stovall' ? 'stovall' : 'collett', app.placeIndex === place.index)}
            eventHandlers={{ click: () => app.openPlace(place.index) }}
          />
        ))}
      </MapContainer>
      <div className="absolute left-3 top-3 z-10 flex flex-col gap-2">
        <button className="rounded-full border border-line bg-white/95 px-3 py-1.5 text-sm shadow-sm" onClick={() => setRoutes((value) => !value)}>
          {routes ? 'Hide routes' : 'Show routes'}
        </button>
        <div className="rounded-2xl border border-line bg-white/95 px-3 py-2 text-xs text-muted shadow-sm">
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-6 rounded-full bg-[#C17A45]" /> Stovall · Surrey to St. Louis
          </p>
          <p className="mt-1 flex items-center gap-2">
            <span className="h-1.5 w-6 rounded-full bg-[#5C7A50]" /> Collett · Staffordshire to St. Louis
          </p>
        </div>
      </div>
      {selected && (
        <aside className="absolute inset-y-0 right-0 z-20 w-full max-w-[420px] overflow-y-auto border-l border-line bg-[#FBFAF7] shadow-drawer">
          <div className="px-5 pb-24 pt-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-faint">{selected.stop.year_range}</p>
                <h2 className="mt-1 font-serif text-3xl leading-tight">{selected.stop.place}</h2>
                <p className="mt-1 text-xs text-muted">{selected.stop.generation}</p>
              </div>
              <button aria-label="Close place" className="grid h-8 w-8 place-items-center rounded-full text-lg text-muted hover:bg-[#F1EEE8]" onClick={app.closePlace}>
                ×
              </button>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#3C3832]">{selected.stop.summary}</p>
            <h3 className="mt-6 text-[11px] uppercase tracking-[0.16em] text-faint">People & events</h3>
            <ul className="mt-3 divide-y divide-line">
              {selected.personIds.map((id) => {
                const person = byId.get(id)
                if (!person) return null
                return (
                  <li key={id}>
                    <button className="flex w-full items-center justify-between gap-3 py-3 text-left" onClick={() => app.openPerson(id)}>
                      <span>
                        <span className="block font-serif text-lg leading-tight">{shortName(person.name)}</span>
                        <span className="text-xs text-muted">
                          {relationshipLabel(person)} · {lifespan(person)}
                        </span>
                      </span>
                      <ConfidenceBadge confidence={person.confidence} />
                    </button>
                  </li>
                )
              })}
            </ul>
            <PlaceEvents ids={selected.personIds} />
          </div>
        </aside>
      )}
    </div>
  )
}

function PlaceEvents({ ids }: { ids: string[] }) {
  const stories = useMemo(
    () => timelineEntries('all', 'story').filter((entry) => entry.personIds.some((id) => ids.includes(id))).slice(0, 6),
    [ids],
  )
  if (!stories.length) return null
  return (
    <ul className="mt-2 space-y-3">
      {stories.map((story) => (
        <li key={story.id} className="text-sm">
          <span className="text-xs text-muted">{story.yearLabel}</span>
          <p className="font-serif text-lg leading-tight">{story.title}</p>
        </li>
      ))}
    </ul>
  )
}

function Route({ points, color }: { points: [number, number][]; color: string }) {
  if (points.length < 2) return null
  const line = points.slice(1).flatMap((point, index) => arcBetween(points[index], point))
  return <Polyline positions={line} pathOptions={{ color, weight: 2, opacity: 0.85 }} />
}

function Fit({ positions, fitKey }: { positions: [number, number][]; fitKey: string }) {
  const map = useMap()
  useEffect(() => {
    if (!positions.length) return
    map.fitBounds(positions, { padding: [48, 48] })
    const timer = window.setTimeout(() => map.invalidateSize(), 80)
    return () => window.clearTimeout(timer)
    // fitKey is the stable signal; positions matches it for this render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, fitKey])
  return null
}

function FlyTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap()
  useEffect(() => {
    map.flyTo([lat, lng], Math.max(map.getZoom(), 6), { duration: 0.6 })
  }, [map, lat, lng])
  return null
}

function pinIcon(number: number, line: string, active: boolean) {
  return L.divIcon({
    className: 'stop-pin',
    html: `<div class="pin ${line}${active ? ' active' : ''}">${number}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  })
}
