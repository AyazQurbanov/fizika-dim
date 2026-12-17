import { useId } from 'react'
import type { GraphSketchKind } from '../../types.ts'
import { ArrowDefs } from './ArrowDefs.tsx'

interface GraphSketchProps {
  readonly kind: GraphSketchKind
  readonly xAxis: string
  readonly yAxis: string
}

export function GraphSketch({ kind, xAxis, yAxis }: GraphSketchProps) {
  const id = `gs-${useId().replace(/:/g, '')}`
  const isArea = kind.startsWith('area-')

  return (
    <svg viewBox="0 0 116 84" className="block h-auto w-full" aria-hidden="true">
      <ArrowDefs prefix={id} />
      <line x1="20" y1="68" x2="106" y2="68" stroke="var(--svg-ink)" strokeWidth="1.4" markerEnd={`url(#${id}-ink)`} />
      <line x1="20" y1="68" x2="20" y2="10" stroke="var(--svg-ink)" strokeWidth="1.4" markerEnd={`url(#${id}-ink)`} />
      <text x="14" y="14" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" fontStyle="italic" textAnchor="end" dominantBaseline="middle">
        {yAxis.endsWith('ₓ') ? (
          <>
            {yAxis.slice(0, -1)}
            <tspan dy="2.5" fontSize="8.5" fontStyle="normal">x</tspan>
          </>
        ) : (
          yAxis
        )}
      </text>
      <text x="106" y="80" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" fontStyle="italic" textAnchor="middle">{xAxis}</text>

      {isArea ? (
        kind === 'area-fx' ? (
          <>
            <polygon points="20,68 90,68 90,26" fill="var(--svg-field)" fillOpacity="0.22" />
            <line x1="20" y1="68" x2="90" y2="26" stroke="var(--svg-field)" strokeWidth="1.8" />
            <line x1="90" y1="26" x2="90" y2="68" stroke="var(--svg-muted)" strokeWidth="1.1" strokeDasharray="3 2" />
            <text x="68" y="56" fill="var(--svg-field)" fontSize="11" fontWeight="600" textAnchor="middle">S</text>
          </>
        ) : kind === 'area-vt' ? (
          <>
            <polygon points="20,68 20,42 88,22 88,68" fill="var(--svg-field)" fillOpacity="0.22" />
            <line x1="20" y1="42" x2="88" y2="22" stroke="var(--svg-field)" strokeWidth="1.8" />
            <line x1="88" y1="22" x2="88" y2="68" stroke="var(--svg-muted)" strokeWidth="1.1" strokeDasharray="3 2" />
            <text x="54" y="52" fill="var(--svg-field)" fontSize="11" fontWeight="600" textAnchor="middle">S</text>
          </>
        ) : (
          <>
            <rect x="34" y="30" width="52" height="38" fill="var(--svg-field)" fillOpacity="0.22" />
            <line x1="34" y1="30" x2="86" y2="30" stroke="var(--svg-field)" strokeWidth="1.8" />
            <line x1="34" y1="30" x2="34" y2="68" stroke="var(--svg-muted)" strokeWidth="1.1" strokeDasharray="3 2" />
            <line x1="86" y1="30" x2="86" y2="68" stroke="var(--svg-muted)" strokeWidth="1.1" strokeDasharray="3 2" />
            <text x="60" y="53" fill="var(--svg-field)" fontSize="11" fontWeight="600" textAnchor="middle">S</text>
          </>
        )
      ) : (
        <>
          <line x1="28" y1="56" x2="90" y2="20" stroke="var(--svg-velocity)" strokeWidth="1.8" />
          <line x1="28" y1="56" x2="90" y2="56" stroke="var(--svg-muted)" strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="90" y1="20" x2="90" y2="56" stroke="var(--svg-muted)" strokeWidth="1.1" strokeDasharray="3 2" />
          <path d="M 48 56 A 20 20 0 0 0 45.2 46" fill="none" stroke="var(--svg-velocity)" strokeWidth="1.2" />
          <text x="56" y="50" fill="var(--svg-velocity)" fontSize="10" fontStyle="italic">α</text>
        </>
      )}
    </svg>
  )
}
