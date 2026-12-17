import { useId } from 'react'
import type { Language } from '../../types.ts'
import { ArrowDefs } from './ArrowDefs.tsx'

interface DiagramProps {
  readonly lang: Language
}

export function ResistorsCircuitDiagram({ lang }: DiagramProps) {
  const sTitle = lang === 'az' ? 'Ardıcıl (I = const)' : 'Последовательное (I = const)'
  const pTitle = lang === 'az' ? 'Paralel (U = const)' : 'Параллельное (U = const)'
  const label =
    lang === 'az'
      ? 'Rezistorların ardıcıl və paralel birləşmə sxemləri'
      : 'Схемы последовательного и параллельного соединения резисторов'

  return (
    <svg viewBox="0 0 420 144" className="block h-auto w-full" role="img" aria-label={label}>
      {/* Последовательное */}
      <text x="104" y="17" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" textAnchor="middle">{sTitle}</text>
      <line x1="20" y1="68" x2="48" y2="68" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <rect x="48" y="58" width="42" height="20" fill="var(--svg-surface)" stroke="var(--svg-field)" strokeWidth="1.75" />
      <line x1="90" y1="68" x2="118" y2="68" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <rect x="118" y="58" width="42" height="20" fill="var(--svg-surface)" stroke="var(--svg-field)" strokeWidth="1.75" />
      <line x1="160" y1="68" x2="188" y2="68" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <text x="69" y="49" fill="var(--svg-ink)" fontSize="11" fontStyle="italic" textAnchor="middle">
        R<tspan dy="2.5" fontSize="8.5" fontStyle="normal">1</tspan>
      </text>
      <text x="139" y="49" fill="var(--svg-ink)" fontSize="11" fontStyle="italic" textAnchor="middle">
        R<tspan dy="2.5" fontSize="8.5" fontStyle="normal">2</tspan>
      </text>
      <text x="104" y="114" fill="var(--svg-ink)" fillOpacity="0.82" fontSize="11" textAnchor="middle">U = U₁ + U₂</text>
      <text x="104" y="132" fill="var(--svg-ink)" fillOpacity="0.82" fontSize="11" textAnchor="middle">R = R₁ + R₂</text>

      <line x1="210" y1="14" x2="210" y2="136" stroke="var(--svg-muted)" strokeWidth="1" strokeOpacity="0.35" />

      {/* Параллельное */}
      <text x="316" y="17" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" textAnchor="middle">{pTitle}</text>
      <line x1="232" y1="68" x2="262" y2="68" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <polyline points="262,48 262,88" fill="none" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="262" y1="48" x2="294" y2="48" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <rect x="294" y="39" width="44" height="18" fill="var(--svg-surface)" stroke="var(--svg-field)" strokeWidth="1.75" />
      <line x1="338" y1="48" x2="370" y2="48" stroke="var(--svg-ink)" strokeWidth="1.75" />

      <line x1="262" y1="88" x2="294" y2="88" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <rect x="294" y="79" width="44" height="18" fill="var(--svg-surface)" stroke="var(--svg-field)" strokeWidth="1.75" />
      <line x1="338" y1="88" x2="370" y2="88" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <polyline points="370,48 370,88" fill="none" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="370" y1="68" x2="400" y2="68" stroke="var(--svg-ink)" strokeWidth="1.75" />

      <circle cx="262" cy="68" r="2.8" fill="var(--svg-ink)" />
      <circle cx="370" cy="68" r="2.8" fill="var(--svg-ink)" />
      <text x="316" y="33" fill="var(--svg-ink)" fontSize="11" fontStyle="italic" textAnchor="middle">
        R<tspan dy="2" fontSize="8.5" fontStyle="normal">1</tspan>
      </text>
      <text x="316" y="73" fill="var(--svg-ink)" fontSize="11" fontStyle="italic" textAnchor="middle">
        R<tspan dy="2" fontSize="8.5" fontStyle="normal">2</tspan>
      </text>
      <text x="316" y="114" fill="var(--svg-ink)" fillOpacity="0.82" fontSize="11" textAnchor="middle">I = I₁ + I₂</text>
      <text x="316" y="132" fill="var(--svg-ink)" fillOpacity="0.82" fontSize="11" textAnchor="middle">1/R = 1/R₁ + 1/R₂</text>
    </svg>
  )
}

export function CapacitorsCircuitDiagram({ lang }: DiagramProps) {
  const sTitle = lang === 'az' ? 'Ardıcıl (q = const)' : 'Последовательное (q = const)'
  const pTitle = lang === 'az' ? 'Paralel (U = const)' : 'Параллельное (U = const)'
  const label =
    lang === 'az'
      ? 'Kondensatorların ardıcıl və paralel birləşmə sxemləri'
      : 'Схемы последовательного и параллельного соединения конденсаторов'

  return (
    <svg viewBox="0 0 420 132" className="block h-auto w-full" role="img" aria-label={label}>
      {/* Последовательное */}
      <text x="104" y="18" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" textAnchor="middle">{sTitle}</text>
      <line x1="22" y1="64" x2="66" y2="64" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="66" y1="48" x2="66" y2="80" stroke="var(--svg-field)" strokeWidth="2" />
      <line x1="76" y1="48" x2="76" y2="80" stroke="var(--svg-field)" strokeWidth="2" />
      <line x1="76" y1="64" x2="132" y2="64" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="132" y1="48" x2="132" y2="80" stroke="var(--svg-field)" strokeWidth="2" />
      <line x1="142" y1="48" x2="142" y2="80" stroke="var(--svg-field)" strokeWidth="2" />
      <line x1="142" y1="64" x2="186" y2="64" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <text x="71" y="40" fill="var(--svg-ink)" fontSize="11" fontStyle="italic" textAnchor="middle">
        C<tspan dy="2.5" fontSize="8.5" fontStyle="normal">1</tspan>
      </text>
      <text x="137" y="40" fill="var(--svg-ink)" fontSize="11" fontStyle="italic" textAnchor="middle">
        C<tspan dy="2.5" fontSize="8.5" fontStyle="normal">2</tspan>
      </text>
      <text x="104" y="106" fill="var(--svg-ink)" fillOpacity="0.82" fontSize="11" textAnchor="middle">1/C = 1/C₁ + 1/C₂</text>

      <line x1="210" y1="16" x2="210" y2="122" stroke="var(--svg-muted)" strokeWidth="1" strokeOpacity="0.35" />

      {/* Параллельное */}
      <text x="316" y="18" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" textAnchor="middle">{pTitle}</text>
      <line x1="234" y1="64" x2="266" y2="64" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="266" y1="44" x2="266" y2="84" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="266" y1="44" x2="311" y2="44" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="311" y1="32" x2="311" y2="56" stroke="var(--svg-field)" strokeWidth="2" />
      <line x1="321" y1="32" x2="321" y2="56" stroke="var(--svg-field)" strokeWidth="2" />
      <line x1="321" y1="44" x2="366" y2="44" stroke="var(--svg-ink)" strokeWidth="1.75" />

      <line x1="266" y1="84" x2="311" y2="84" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="311" y1="72" x2="311" y2="96" stroke="var(--svg-field)" strokeWidth="2" />
      <line x1="321" y1="72" x2="321" y2="96" stroke="var(--svg-field)" strokeWidth="2" />
      <line x1="321" y1="84" x2="366" y2="84" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="366" y1="44" x2="366" y2="84" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <line x1="366" y1="64" x2="398" y2="64" stroke="var(--svg-ink)" strokeWidth="1.75" />

      <circle cx="266" cy="64" r="2.8" fill="var(--svg-ink)" />
      <circle cx="366" cy="64" r="2.8" fill="var(--svg-ink)" />
      <text x="338" y="37" fill="var(--svg-ink)" fontSize="10.5" fontStyle="italic">C₁</text>
      <text x="338" y="77" fill="var(--svg-ink)" fontSize="10.5" fontStyle="italic">C₂</text>
      <text x="316" y="114" fill="var(--svg-ink)" fillOpacity="0.82" fontSize="11" textAnchor="middle">C = C₁ + C₂, q = q₁ + q₂</text>
    </svg>
  )
}

function FieldCross({ cx, cy }: { readonly cx: number; readonly cy: number }) {
  return (
    <g stroke="var(--svg-field)" strokeWidth="1.1" strokeOpacity="0.6">
      <circle cx={cx} cy={cy} r="6.5" fill="none" />
      <line x1={cx - 4} y1={cy - 4} x2={cx + 4} y2={cy + 4} />
      <line x1={cx + 4} y1={cy - 4} x2={cx - 4} y2={cy + 4} />
    </g>
  )
}

export function MagneticForceDiagram({ lang }: DiagramProps) {
  const id = `mag-${useId().replace(/:/g, '')}`
  const aTitle = lang === 'az' ? 'Amper qüvvəsi (B bizdən)' : 'Сила Ампера (B от нас ⊗)'
  const lTitle = lang === 'az' ? 'Lorens qüvvəsi (+q və −q)' : 'Сила Лоренца (+q и −q)'
  const lSub = lang === 'az' ? 'L' : 'Л'
  const label =
    lang === 'az'
      ? 'Sol əl qaydası ilə Amper və Lorens qüvvələrinin istiqamətləri'
      : 'Направления силы Ампера и силы Лоренца в однородном магнитном поле по правилу левой руки'

  return (
    <svg viewBox="0 0 420 156" className="block h-auto w-full" role="img" aria-label={label}>
      <ArrowDefs prefix={id} />

      {/* Поле ⊗ слева */}
      <text x="104" y="16" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" textAnchor="middle">{aTitle}</text>
      {[38, 72, 136, 170].map((x) =>
        [46, 130].map((y) => <FieldCross key={`a-${x}-${y}`} cx={x} cy={y} />),
      )}
      <text x="182" y="46" fill="var(--svg-field)" fontSize="12" fontStyle="italic" dominantBaseline="middle">B</text>

      {/* Проводник с током вправо */}
      <line x1="28" y1="94" x2="180" y2="94" stroke="var(--svg-ink)" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="68" y1="94" x2="140" y2="94" stroke="var(--svg-velocity)" strokeWidth="2" markerEnd={`url(#${id}-velocity)`} />
      <text x="148" y="109" fill="var(--svg-velocity)" fontSize="12" fontStyle="italic" dominantBaseline="middle">I</text>

      {/* Сила Ампера вверх */}
      <line x1="104" y1="94" x2="104" y2="42" stroke="var(--svg-force)" strokeWidth="2" markerEnd={`url(#${id}-force)`} />
      <text x="115" y="46" fill="var(--svg-force)" fontSize="12" fontStyle="italic" dominantBaseline="middle">
        F<tspan dy="3" fontSize="9" fontStyle="normal">A</tspan>
      </text>

      <line x1="210" y1="16" x2="210" y2="144" stroke="var(--svg-muted)" strokeWidth="1" strokeOpacity="0.35" />

      {/* Сила Лоренца справа */}
      <text x="316" y="16" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" textAnchor="middle">{lTitle}</text>
      {[286, 358, 398].map((x) =>
        [42, 90, 138].map((y) => <FieldCross key={`l-${x}-${y}`} cx={x} cy={y} />),
      )}

      {/* +q влетает вправо -> вверх */}
      <circle cx="250" cy="68" r="8" fill="var(--svg-surface)" stroke="var(--svg-force)" strokeWidth="1.5" />
      <text x="250" y="68.5" fill="var(--svg-force)" fontSize="11" fontWeight="700" textAnchor="middle" dominantBaseline="middle">+</text>
      <line x1="258" y1="68" x2="294" y2="68" stroke="var(--svg-velocity)" strokeWidth="1.75" markerEnd={`url(#${id}-velocity)`} />
      <line x1="250" y1="60" x2="250" y2="30" stroke="var(--svg-force)" strokeWidth="1.75" markerEnd={`url(#${id}-force)`} />
      <path d="M 294 68 Q 326 68 338 40" fill="none" stroke="var(--svg-force)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd={`url(#${id}-force)`} />
      <text x="236" y="38" fill="var(--svg-force)" fontSize="11" fontStyle="italic" textAnchor="end" dominantBaseline="middle">
        F<tspan dy="2.5" fontSize="8" fontStyle="normal">{lSub}</tspan>
      </text>
      <text x="298" y="58" fill="var(--svg-velocity)" fontSize="11" fontStyle="italic" dominantBaseline="middle">v</text>

      {/* -q влетает вправо -> вниз */}
      <circle cx="250" cy="112" r="8" fill="var(--svg-surface)" stroke="var(--svg-field)" strokeWidth="1.5" />
      <text x="250" y="112.5" fill="var(--svg-field)" fontSize="12" fontWeight="700" textAnchor="middle" dominantBaseline="middle">−</text>
      <line x1="258" y1="112" x2="294" y2="112" stroke="var(--svg-velocity)" strokeWidth="1.75" markerEnd={`url(#${id}-velocity)`} />
      <line x1="250" y1="120" x2="250" y2="146" stroke="var(--svg-field)" strokeWidth="1.75" markerEnd={`url(#${id}-field)`} />
      <path d="M 294 112 Q 326 112 338 140" fill="none" stroke="var(--svg-field)" strokeWidth="1.5" strokeDasharray="4 3" markerEnd={`url(#${id}-field)`} />
      <text x="236" y="138" fill="var(--svg-field)" fontSize="11" fontStyle="italic" textAnchor="end" dominantBaseline="middle">
        F<tspan dy="2.5" fontSize="8" fontStyle="normal">{lSub}</tspan>
      </text>
    </svg>
  )
}
