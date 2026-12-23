import { useEffect, useMemo, useRef, useState } from 'react'
import { useApp } from '../app-state'
import { personHasArchive } from '../lib/archive'
import { byId, closeHousehold, closeSiblings, extractYear, lifespan, matchesBranch, paletteFor, resolvedParents, ROOT_ID, shortName } from '../lib/genealogy'
import type { Person } from '../types'

const NODE_W = 156
const NODE_H = 48
const COL = 196
const ROW = 12

interface LocalNode {
  id: string
  depth: number
  y: number
  parentIds: string[]
  sibling?: boolean
  kin?: 'sibling' | 'spouse' | 'child'
}

export function TwoSides({ maxGeneration }: { maxGeneration: number }) {
  const app = useApp()
  const frame = useRef<HTMLDivElement>(null)
  const [camera, setCamera] = useState({ x: 0, y: 0, k: 0.92 })
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)
  const layout = useMemo(() => buildLayout(maxGeneration), [maxGeneration])
  const rootNode = layout.nodes.find((node) => node.id === ROOT_ID)
  const anchorX = (rootNode?.x ?? layout.width / 2) + (rootNode ? 88 : 0)
  const anchorY = (rootNode?.y ?? layout.height / 2) + (rootNode ? 29 : 0)

  useEffect(() => {
    const width = frame.current?.clientWidth ?? 1100
    const height = frame.current?.clientHeight ?? 700
    setCamera({ x: 0, y: 0, k: openingScale(width, height, layout.height, maxGeneration) })
  }, [layout.height, maxGeneration])

  return (
    <div
      ref={frame}
      className="relative h-full touch-none"
      onPointerDown={(event) => {
        if (event.button !== 0) return
        if ((event.target as Element).closest('[data-person-id]')) return
        drag.current = { x: event.clientX, y: event.clientY, ox: camera.x, oy: camera.y }
      }}
      onPointerMove={(event) => {
        if (!drag.current) return
        setCamera((current) => ({
          ...current,
          x: drag.current!.ox + event.clientX - drag.current!.x,
          y: drag.current!.oy + event.clientY - drag.current!.y,
        }))
      }}
      onPointerUp={() => {
        drag.current = null
      }}
      onWheel={(event) => {
        const factor = event.deltaY < 0 ? 1.08 : 0.92
        setCamera((current) => ({ ...current, k: clamp(current.k * factor, 0.28, 2.2) }))
      }}
    >
      <div
        className="absolute left-1/2 top-1/2"
        style={{ transform: `translate(${camera.x}px, ${camera.y}px) scale(${camera.k})`, transformOrigin: '0 0' }}
      >
        <div className="relative" style={{ width: layout.width, height: layout.height, marginLeft: -anchorX, marginTop: -anchorY }}>
          <svg className="absolute inset-0 h-full w-full" width={layout.width} height={layout.height}>
            {layout.edges.map((edge) => (
              <path key={edge.key} d={edge.d} fill="none" stroke="#D9D1C6" strokeWidth="1.4" />
            ))}
          </svg>
          {layout.nodes.map((node) => {
            const person = byId.get(node.id)
            if (!person) return null
            const colors = paletteFor(person)
            const dim = !matchesBranch(person, app.branch)
            const sibling = Boolean(node.sibling)
            const kinLabel = node.kin === 'spouse' ? 'Spouse' : node.kin === 'child' ? 'Child' : sibling ? 'Sibling' : null
            return (
              <button
                key={node.id}
                data-person-id={node.id}
                data-sibling={sibling ? 'true' : undefined}
                data-kin={node.kin}
                onPointerDown={(event) => event.stopPropagation()}
                onClick={() => app.openPerson(node.id)}
                className={`absolute overflow-hidden rounded-lg border px-2 py-1 text-left touch-manipulation ${sibling ? 'border-dashed shadow-none' : 'shadow-sm'}`}
                style={{
                  left: node.x,
                  top: node.y,
                  width: node.id === ROOT_ID ? 176 : NODE_W,
                  height: node.id === ROOT_ID ? 58 : NODE_H,
                  background: sibling ? '#FBF9F6' : colors.fill,
                  borderColor: colors.accent,
                  opacity: dim ? 0.35 : 1,
                }}
              >
                {personHasArchive(person.id) && (
                  <span title="Original document" aria-label="Original document" className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#C4A15A] ring-1 ring-white" />
                )}
                <span className="block truncate font-serif text-[13px] leading-tight" style={{ color: colors.ink }}>
                  {shortName(person.name)}
                </span>
                <span className="block truncate text-[10px] text-[#6F675E]">{kinLabel ? `${kinLabel} · ${lifespan(person)}` : lifespan(person)}</span>
              </button>
            )
          })}
        </div>
      </div>
      <div className="absolute bottom-3 right-3 z-20 flex items-center gap-1 rounded-full border border-line bg-white/90 p-1 shadow-sm">
        <Zoom label="Zoom out" onClick={() => setCamera((current) => ({ ...current, k: clamp(current.k / 1.2, 0.28, 2.2) }))}>
          −
        </Zoom>
        <span className="w-12 text-center text-xs tabular-nums text-muted">{Math.round(camera.k * 100)}%</span>
        <Zoom label="Zoom in" onClick={() => setCamera((current) => ({ ...current, k: clamp(current.k * 1.2, 0.28, 2.2) }))}>
          +
        </Zoom>
        <Zoom
          label="Reset view"
          onClick={() => {
            const width = frame.current?.clientWidth ?? 1100
            const height = frame.current?.clientHeight ?? 700
            setCamera({ x: 0, y: 0, k: openingScale(width, height, layout.height, maxGeneration) })
          }}
        >
          ↺
        </Zoom>
      </div>
    </div>
  )
}

function Zoom({ label, onClick, children }: { label: string; onClick: () => void; children: string }) {
  return (
    <button aria-label={label} className="grid h-8 w-8 place-items-center rounded-full text-sm hover:bg-[#F4F1EA]" onClick={onClick}>
      {children}
    </button>
  )
}

function buildLayout(maxGeneration: number) {
  const root = byId.get(ROOT_ID)
  const fatherId = root?.parents[0]
  const motherId = root?.parents[1]
  const left = fatherId ? layoutBranch(fatherId, maxGeneration) : null
  const right = motherId ? layoutBranch(motherId, maxGeneration) : null
  const nodes: { id: string; x: number; y: number; sibling?: boolean; kin?: LocalNode['kin'] }[] = []
  const edges: { key: string; d: string }[] = []

  const placeSide = (tree: ReturnType<typeof layoutBranch> | null, direction: -1 | 1) => {
    if (!tree) return
    const shift = -tree.anchor
    for (const node of tree.nodes) {
      const x = direction * (node.depth + 1) * COL + (direction < 0 ? -NODE_W : 0)
      const y = node.y + shift
      nodes.push({ id: node.id, x, y, sibling: node.sibling, kin: node.kin })
    }
  }
  placeSide(left, -1)
  placeSide(right, 1)

  const rootX = -88
  const rootY = -29
  nodes.push({ id: ROOT_ID, x: rootX, y: rootY })
  if (root) {
    const { above, below } = splitByBirth(root, closeSiblings(root).filter((sibling) => sibling.generation <= maxGeneration))
    const rootXForSibling = rootX + (176 - NODE_W) / 2
    for (const node of stackBeside(rootY, 58, 0, above, 'above', maxGeneration, [])) {
      nodes.push({ id: node.id, x: rootXForSibling, y: node.y, sibling: true, kin: node.kin })
    }
    for (const node of stackBeside(rootY, 58, 0, below, 'below', maxGeneration, [])) {
      nodes.push({ id: node.id, x: rootXForSibling, y: node.y, sibling: true, kin: node.kin })
    }
  }

  const at = new Map(nodes.map((node) => [node.id, node]))
  const connect = (fromId: string, toId: string) => {
    const from = at.get(fromId)
    const to = at.get(toId)
    if (!from || !to) return
    edges.push({ key: `${fromId}-${toId}`, d: elbow(from, to) })
  }
  if (fatherId) connect(ROOT_ID, fatherId)
  if (motherId) connect(ROOT_ID, motherId)
  if (root) {
    for (const sibling of closeSiblings(root)) {
      if (!at.has(sibling.id)) continue
      for (const parentId of root.parents) connect(sibling.id, parentId)
    }
  }
  for (const tree of [left, right]) {
    if (!tree) continue
    for (const node of tree.nodes) {
      for (const parentId of node.parentIds) connect(node.id, parentId)
    }
  }

  let minX = 0
  let minY = 0
  let maxX = 200
  let maxY = 80
  for (const node of nodes) {
    minX = Math.min(minX, node.x)
    minY = Math.min(minY, node.y)
    maxX = Math.max(maxX, node.x + 180)
    maxY = Math.max(maxY, node.y + 64)
  }
  const pad = 32
  const width = maxX - minX + pad * 2
  const height = maxY - minY + pad * 2
  return {
    width,
    height,
    nodes: nodes.map((node) => ({ ...node, x: node.x - minX + pad, y: node.y - minY + pad })),
    edges: edges.map((edge) => ({
      ...edge,
      d: shiftPath(edge.d, -minX + pad, -minY + pad),
    })),
  }
}

function shiftPath(path: string, dx: number, dy: number): string {
  return path.replace(/-?\d+(\.\d+)?/g, (value, _fraction, offset: number) => {
    const index = path.slice(0, offset).match(/-?\d+(\.\d+)?/g)?.length ?? 0
    const number = Number(value)
    return String(Math.round((index % 2 === 0 ? number + dx : number + dy) * 10) / 10)
  })
}

function stackBeside(
  hostY: number,
  hostHeight: number,
  depth: number,
  siblings: Person[],
  side: 'above' | 'below',
  maxGeneration: number,
  siblingParentIds: string[],
  seen = new Set<string>(),
): LocalNode[] {
  const nodes: LocalNode[] = []
  let cursor = side === 'above' ? hostY : hostY + hostHeight + ROW
  for (const sibling of siblings) {
    if (seen.has(sibling.id) || sibling.generation > maxGeneration) continue
    const pack: { person: Person; kin: 'sibling' | 'spouse' | 'child' }[] = [
      { person: sibling, kin: 'sibling' },
      ...closeHousehold(sibling).filter((item) => !seen.has(item.person.id) && item.person.generation <= maxGeneration),
    ]
    for (const item of pack) {
      if (seen.has(item.person.id)) continue
      seen.add(item.person.id)
      const y = side === 'above' ? cursor - NODE_H - ROW : cursor
      if (side === 'above') cursor = y
      nodes.push({
        id: item.person.id,
        depth,
        y,
        parentIds: item.kin === 'sibling' ? siblingParentIds : [],
        sibling: true,
        kin: item.kin,
      })
      if (side === 'below') cursor += NODE_H + ROW
    }
  }
  return nodes
}

function layoutBranch(rootId: string, maxGeneration: number) {
  const seen = new Set<string>()
  function walk(id: string, depth: number): { nodes: LocalNode[]; height: number; anchor: number } {
    const person = byId.get(id)
    if (!person || seen.has(id)) return { nodes: [], height: NODE_H, anchor: NODE_H / 2 }
    seen.add(id)
    const parents = chartParents(person, maxGeneration)
    const nodes: LocalNode[] = []
    const anchors: number[] = []
    if (parents.length) {
      let cursor = 0
      for (const parent of parents) {
        const sub = walk(parent.id, depth + 1)
        if (!sub.nodes.length) continue
        for (const node of sub.nodes) nodes.push({ ...node, y: node.y + cursor })
        anchors.push(cursor + sub.anchor)
        cursor += sub.height + ROW
      }
    }
    const anchor = anchors.length ? (anchors[0] + anchors[anchors.length - 1]) / 2 : NODE_H / 2
    const parentIds = parents.map((parent) => parent.id)
    const y = anchor - NODE_H / 2
    nodes.push({ id, depth, y, parentIds })
    const { above, below } = splitByBirth(
      person,
      closeSiblings(person).filter((sibling) => !seen.has(sibling.id) && sibling.generation <= maxGeneration),
    )
    nodes.push(...stackBeside(y, NODE_H, depth, above, 'above', maxGeneration, parentIds, seen))
    nodes.push(...stackBeside(y, NODE_H, depth, below, 'below', maxGeneration, parentIds, seen))
    let minY = 0
    let maxY = NODE_H
    for (const node of nodes) {
      minY = Math.min(minY, node.y)
      maxY = Math.max(maxY, node.y + NODE_H)
    }
    if (minY < 0) {
      for (const node of nodes) node.y -= minY
    }
    return { nodes, height: Math.max(maxY - Math.min(minY, 0), NODE_H), anchor: anchor - Math.min(minY, 0) }
  }
  return walk(rootId, 0)
}

function splitByBirth(person: Person, siblings: Person[]) {
  const mine = extractYear(person.birth_date)
  const above: Person[] = []
  const below: Person[] = []
  for (const sibling of siblings) {
    const year = extractYear(sibling.birth_date)
    if (mine != null && year != null && year < mine) above.push(sibling)
    else below.push(sibling)
  }
  above.sort((a, b) => (extractYear(b.birth_date) ?? 0) - (extractYear(a.birth_date) ?? 0))
  below.sort((a, b) => (extractYear(a.birth_date) ?? 9999) - (extractYear(b.birth_date) ?? 9999) || a.name.localeCompare(b.name))
  return { above, below }
}

function elbow(from: { id: string; x: number; y: number }, to: { id: string; x: number; y: number }) {
  const fromW = from.id === ROOT_ID ? 176 : NODE_W
  const fromH = from.id === ROOT_ID ? 58 : NODE_H
  const goingLeft = to.x + NODE_W / 2 < from.x + fromW / 2
  const x1 = goingLeft ? from.x : from.x + fromW
  const y1 = from.y + fromH / 2
  const x2 = goingLeft ? to.x + NODE_W : to.x
  const y2 = to.y + NODE_H / 2
  const lane = (x1 + x2) / 2
  return `M ${x1} ${y1} H ${lane} V ${y2} H ${x2}`
}

function chartParents(person: Person, maxGeneration: number): Person[] {
  const parents = resolvedParents(person).filter((parent) => parent.generation <= maxGeneration)
  if (person.id === 'gen11-susannah-hatcher-burton') {
    const extra = byId.get('gen11-william-hatcher-jr')
    if (extra && extra.generation <= maxGeneration && !parents.some((parent) => parent.id === extra.id)) parents.push(extra)
  }
  return parents
}

function openingScale(width: number, frameHeight: number, layoutHeight: number, maxGeneration: number) {
  const fit = (frameHeight * 0.82) / Math.max(layoutHeight, 1)
  if (width < 800) return Math.min(0.62, Math.max(0.34, fit))
  if (maxGeneration >= 17) return Math.min(0.36, Math.max(0.2, fit))
  return Math.min(0.86, Math.max(0.62, fit))
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}
