import type { Confidence } from '../types'
import { confidenceLabel } from '../lib/genealogy'

export function ConfidenceBadge({ confidence }: { confidence: Confidence }) {
  const tone =
    confidence === 'verified'
      ? 'bg-[#E5F0E2] text-[#234626]'
      : confidence === 'probable'
        ? 'bg-[#F8EBD3] text-[#7A4E12]'
        : 'bg-transparent text-[#8C3A32] ring-1 ring-inset ring-[#E7C9C3]'
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium tracking-wide ${tone}`}>
      {confidenceLabel(confidence)}
    </span>
  )
}

export function SourceLink({ url, children }: { url: string; children: string }) {
  if (!url.startsWith('http')) {
    return <span className="text-sm text-ink">{children}</span>
  }
  return (
    <a href={url} target="_blank" rel="noreferrer" className="text-sm text-ink underline decoration-[#E0D5C8] underline-offset-4 hover:decoration-stovall">
      {children}
    </a>
  )
}

export function ArchiveMark({ label = 'Original document' }: { label?: string }) {
  return (
    <span
      title={label}
      aria-label={label}
      className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#C4A15A] ring-2 ring-white"
    />
  )
}

export function Swatch({ color }: { color: string }) {
  return <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: color }} />
}
