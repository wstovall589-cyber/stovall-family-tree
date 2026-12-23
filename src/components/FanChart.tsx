import { useMemo, useRef, useState } from 'react'
import { useApp } from '../app-state'
import { personHasArchive } from '../lib/archive'
import {
  confidenceLabel,
  fanNodes,
  matchesBranch,
  paletteFor,
  pathToRoot,
  ROOT_ID,
  shortName,
  type FanNode,
} from '../lib/genealogy'

const CX = 500
const CY = 690
const INNER = 78
const OUTER = 560

export function FanChart({ maxGeneration }: { maxGeneration: number }) {
  const app = useApp()
  const nodes = useMemo(() => fanNodes(maxGeneration), [maxGeneration])
  const [hover, setHover] = useState<string | null>(null)
  const [tip, setTip] = useState<{ x: number; y: number; node: FanNode } | null>(null)
  const [camera, setCamera] = useState({ x: 0, y: 0, k: 1 })
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null)
  const moved = useRef(false)
  const activeId = hover ?? app.focusId
  const activePath = new Set(activeId ? pathToRoot(activeId).map((person) => person.id) : [])

  const rings = Math.max(maxGeneration - 1, 1)
  const slot = (OUTER - INNER) / rings

  return (
    <div
      className="relative h-full w-full touch-none"
      onPointerDown={(event) => {
        if (event.button !== 0) return
        const target = event.target as Element
        if (target.closest('[data-open-id]')) return
        drag.current = { x: event.clientX, y: event.clientY, ox: camera.x, oy: camera.y, moved: false }
      }}
      onPointerMove={(event) => {
        if (!drag.current) return
        const dx = event.clientX - drag.current.x
        const dy = event.clientY - drag.current.y
        if (Math.hypot(dx, dy) > 4) drag.current.moved = true
        setCamera((current) => ({ ...current, x: drag.current!.ox + dx, y: drag.current!.oy + dy }))
      }}
      onPointerUp={() => {
        moved.current = Boolean(drag.current?.moved)
        drag.current = null
      }}
      onWheel={(event) => {
        const factor = event.deltaY < 0 ? 1.08 : 0.92
        setCamera((current) => ({ ...current, k: clamp(current.k * factor, 0.45, 3.2) }))
      }}
    >
      <svg
        viewBox="-80 20 1160 760"
        preserveAspectRatio="xMidYMax meet"
        className="h-full w-full"
        role="img"
        aria-label="Fan chart of the Stovall and Collett ancestors"
        style={{ transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.k})`, transformOrigin: '50% 92%' }}
      >
        <defs>
          <pattern id="named-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#C9BBA8" strokeWidth="1.2" />
          </pattern>
        </defs>
        <path d={semicircle(CX, CY, OUTER + 8)} fill="none" stroke="#E4DDD2" strokeWidth="1" />
        {nodes.map((node) => {
          const { a0, a1 } = angles(node)
          const { r0, r1 } = radii(node.generation, slot)
          const person = node.person
          const colors = person ? paletteFor(person) : node.side === 'maternal' ? { fill: '#E3ECDD', ink: '#2C4030', accent: '#6D8864' } : { fill: '#F6E7D6', ink: '#6A4124', accent: '#C4A07A' }
          const onPath = person ? activePath.has(person.id) : activePath.has(node.relatedId)
          const branchOk = !person || matchesBranch(person, app.branch)
          const dim = (activeId && !onPath) || !branchOk
          const uncertain = person?.confidence === 'needs_confirmation'
          return (
            <g key={node.key} opacity={dim ? 0.28 : 1}>
              <path
                d={wedge(CX, CY, r0, r1, a0, a1)}
                fill={node.kind === 'named' ? 'url(#named-hatch)' : colors.fill}
                stroke={uncertain ? colors.accent : 'rgba(255,252,248,0.9)'}
                strokeWidth={onPath && activeId ? 2 : 1}
                strokeDasharray={uncertain || node.kind === 'named' ? '3 2' : undefined}
                data-open-id={node.relatedId}
                className="cursor-pointer"
                onMouseEnter={(event) => {
                  setHover(person?.id ?? node.relatedId)
                  setTip({ x: event.clientX, y: event.clientY, node })
                }}
                onMouseMove={(event) => setTip({ x: event.clientX, y: event.clientY, node })}
                onMouseLeave={() => {
                  setHover(null)
                  setTip(null)
                }}
                onPointerDown={(event) => {
                  event.stopPropagation()
                  const target = event.currentTarget as SVGPathElement
                  target.dataset.pressX = String(event.clientX)
                  target.dataset.pressY = String(event.clientY)
                }}
                onPointerUp={(event) => {
                  const target = event.currentTarget as SVGPathElement
                  const dx = event.clientX - Number(target.dataset.pressX ?? event.clientX)
                  const dy = event.clientY - Number(target.dataset.pressY ?? event.clientY)
                  if (Math.hypot(dx, dy) > 10) return
                  app.openPerson(node.relatedId)
                }}
              >
                <title>
                  {node.label}. {node.detail}
                  {person ? `. ${confidenceLabel(person.confidence)}` : '. Named in the record'}
                </title>
              </path>
              {person && personHasArchive(person.id) && (
                <circle
                  cx={polar((r0 + r1) / 2, (a0 + a1) / 2)[0]}
                  cy={polar((r0 + r1) / 2, (a0 + a1) / 2)[1]}
                  r="3.4"
                  fill="#C4A15A"
                  stroke="#fff"
                  strokeWidth="0.8"
                  pointerEvents="none"
                >
                  <title>Original document</title>
                </circle>
              )}
              {wedgeLabel(node.label, r0, r1, a0, a1) && (
                <>
                  <path id={`arc-${cssId(node.key)}`} d={arc(CX, CY, (r0 + r1) / 2, a0, a1)} fill="none" />
                  <text fill={colors.ink} fontSize={fontSize(r0, r1, a0, a1, wedgeLabel(node.label, r0, r1, a0, a1) ?? node.label)} fontFamily="Instrument Serif, Georgia, serif" pointerEvents="none">
                    <textPath href={`#arc-${cssId(node.key)}`} startOffset="50%" textAnchor="middle">
                      {wedgeLabel(node.label, r0, r1, a0, a1)}
                    </textPath>
                  </text>
                </>
              )}
            </g>
          )
        })}
        <g
          data-open-id={ROOT_ID}
          className="cursor-pointer"
          onPointerDown={(event) => event.stopPropagation()}
          onPointerUp={() => app.openPerson(ROOT_ID)}
        >
          <circle cx={CX} cy={CY} r={34} fill="#F7F4EE" stroke="#E4DDD2" />
          <circle cx={CX} cy={CY} r={28} fill="#EFE6DA" />
          <text x={CX} y={CY + 1} textAnchor="middle" dominantBaseline="middle" fontFamily="Instrument Serif, Georgia, serif" fontSize="16" fill="#3A2A1C" pointerEvents="none">
            {hubMonogram()}
          </text>
          <text x={CX} y={CY + 52} textAnchor="middle" fontFamily="Instrument Serif, Georgia, serif" fontSize="18" fill="#1F1C18" pointerEvents="none">
            Fletcher Stovall III
          </text>
          <text x={CX} y={CY + 70} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="#6F6A62" pointerEvents="none">
            Kirkwood, Missouri
          </text>
        </g>
      </svg>
      {tip && (
        <div className="pointer-events-none fixed z-50 max-w-xs rounded-xl border border-line bg-paper px-3 py-2 shadow-float" style={{ left: tip.x + 14, top: tip.y + 14 }}>
          <p className="font-serif text-lg leading-tight">{tip.node.person ? shortName(tip.node.person.name) : tip.node.label}</p>
          <p className="text-xs text-muted">
            {tip.node.detail}
            {tip.node.person ? ` · ${confidenceLabel(tip.node.person.confidence)}` : ''}
          </p>
          {tip.node.kind === 'named' && <p className="mt-1 text-xs text-muted">Opens the profile that names them.</p>}
        </div>
      )}
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1 rounded-full border border-line bg-white/90 p-1 shadow-sm md:bottom-4">
        <ZoomButton label="Zoom out" onClick={() => setCamera((current) => ({ ...current, k: clamp(current.k / 1.2, 0.45, 3.2) }))}>
          −
        </ZoomButton>
        <span className="w-12 text-center text-xs tabular-nums text-muted">{Math.round(camera.k * 100)}%</span>
        <ZoomButton label="Zoom in" onClick={() => setCamera((current) => ({ ...current, k: clamp(current.k * 1.2, 0.45, 3.2) }))}>
          +
        </ZoomButton>
        <ZoomButton
          label="Reset view"
          onClick={() => {
            setCamera({ x: 0, y: 0, k: 1 })
            app.setFocusId(null)
          }}
        >
          ↺
        </ZoomButton>
      </div>
    </div>
  )
}

function ZoomButton({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button aria-label={label} className="grid h-8 w-8 place-items-center rounded-full text-sm hover:bg-[#F4F1EA]" onClick={onClick}>
      {children}
    </button>
  )
}

function hubMonogram() {
  return 'WS'
}

function angles(node: FanNode) {
  const left = node.side === 'paternal' ? Math.PI : Math.PI / 2
  const right = node.side === 'paternal' ? Math.PI / 2 : 0
  const span = (left - right) / node.count
  const a0 = left - span * node.index
  const a1 = a0 - span
  const inset = Math.min(0.012, span * 0.08)
  return { a0: a0 - inset, a1: a1 + inset }
}

function radii(generation: number, slot: number) {
  const index = generation - 2
  const pad = Math.min(4, slot * 0.1)
  return { r0: INNER + index * slot + pad, r1: INNER + (index + 1) * slot - pad }
}

function polar(radius: number, angle: number) {
  return [CX + radius * Math.cos(angle), CY - radius * Math.sin(angle)]
}

function wedge(cx: number, cy: number, r0: number, r1: number, a0: number, a1: number) {
  const [x0, y0] = polar(r0, a0)
  const [x1, y1] = polar(r0, a1)
  const [x2, y2] = polar(r1, a1)
  const [x3, y3] = polar(r1, a0)
  const large = a0 - a1 > Math.PI ? 1 : 0
  void cx
  void cy
  return `M ${x0} ${y0} A ${r0} ${r0} 0 ${large} 0 ${x1} ${y1} L ${x2} ${y2} A ${r1} ${r1} 0 ${large} 1 ${x3} ${y3} Z`
}

function arc(cx: number, cy: number, radius: number, a0: number, a1: number) {
  const [x0, y0] = polar(radius, a0)
  const [x1, y1] = polar(radius, a1)
  const large = a0 - a1 > Math.PI ? 1 : 0
  void cx
  void cy
  return `M ${x0} ${y0} A ${radius} ${radius} 0 ${large} 0 ${x1} ${y1}`
}

function semicircle(cx: number, cy: number, radius: number) {
  const [x0, y0] = [cx + radius * Math.cos(Math.PI), cy - radius * Math.sin(Math.PI)]
  const [x1, y1] = [cx + radius, cy]
  return `M ${x0} ${y0} A ${radius} ${radius} 0 0 0 ${x1} ${y1}`
}

function labelFits(label: string, r0: number, r1: number, a0: number, a1: number) {
  const mid = (r0 + r1) / 2
  const length = (a0 - a1) * mid
  return length > label.length * 7.2 + 8
}

function wedgeLabel(label: string, r0: number, r1: number, a0: number, a1: number): string | null {
  if (labelFits(label, r0, r1, a0, a1)) return label
  const last = label.split(' ').at(-1) ?? ''
  if (last && last !== label && labelFits(last, r0, r1, a0, a1)) return last
  return null
}

function fontSize(r0: number, r1: number, a0: number, a1: number, label: string) {
  const band = r1 - r0
  const length = (a0 - a1) * ((r0 + r1) / 2)
  const byArc = length / (label.length * 0.55)
  return Math.max(9, Math.min(16, band * 0.38, byArc))
}

function cssId(value: string) {
  return value.replace(/[^a-zA-Z0-9_-]/g, '')
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}
