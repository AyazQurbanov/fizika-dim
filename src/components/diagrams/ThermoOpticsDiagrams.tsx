import { useId } from 'react'
import type { Language } from '../../types.ts'
import { ArrowDefs } from './ArrowDefs.tsx'

interface DiagramProps {
  readonly lang: Language
}

export function IsoProcessesDiagram({ lang }: DiagramProps) {
  const id = `iso-${useId().replace(/:/g, '')}`
  const label =
    lang === 'az'
      ? 'İdeal qazın izoprosesləri: p–V, V–T və p–T diaqramları'
      : 'Графики изопроцессов идеального газа в осях p–V, V–T и p–T'
  const tIso = lang === 'az' ? 'T = const (izoterm)' : 'T = const (изотерма)'
  const pIso = lang === 'az' ? 'p = const (izobar)' : 'p = const (изобара)'
  const vIso = lang === 'az' ? 'V = const (izoxor)' : 'V = const (изохора)'

  return (
    <svg viewBox="0 0 420 156" className="block h-auto w-full" role="img" aria-label={label}>
      <ArrowDefs prefix={id} />

      {/* 1. p - V */}
      <g transform="translate(12 6)">
        <line x1="20" y1="108" x2="118" y2="108" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
        <line x1="20" y1="108" x2="20" y2="12" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
        <text x="12" y="16" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" textAnchor="end" dominantBaseline="middle">p</text>
        <text x="118" y="123" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" textAnchor="middle">V</text>
        <text x="12" y="118" fill="var(--svg-muted)" fontSize="10" textAnchor="end">0</text>
        {/* Изотерма */}
        <path d="M 38 28 Q 52 78 102 90" fill="none" stroke="var(--svg-field)" strokeWidth="2" />
        {/* Изобара */}
        <line x1="34" y1="54" x2="100" y2="54" stroke="var(--svg-force)" strokeWidth="1.75" />
        {/* Изохора */}
        <line x1="68" y1="30" x2="68" y2="96" stroke="var(--svg-velocity)" strokeWidth="1.75" />
        <text x="108" y="90" fill="var(--svg-field)" fontSize="11" fontWeight="600" fontStyle="italic" dominantBaseline="middle">T</text>
        <text x="106" y="54" fill="var(--svg-force)" fontSize="11" fontWeight="600" fontStyle="italic" dominantBaseline="middle">p</text>
        <text x="68" y="21" fill="var(--svg-velocity)" fontSize="11" fontWeight="600" fontStyle="italic" textAnchor="middle">V</text>
      </g>

      {/* 2. V - T */}
      <g transform="translate(150 6)">
        <line x1="20" y1="108" x2="118" y2="108" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
        <line x1="20" y1="108" x2="20" y2="12" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
        <text x="12" y="16" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" textAnchor="end" dominantBaseline="middle">V</text>
        <text x="118" y="123" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" textAnchor="middle">T</text>
        <text x="12" y="118" fill="var(--svg-muted)" fontSize="10" textAnchor="end">0</text>
        {/* Изобара через 0 */}
        <line x1="20" y1="108" x2="46" y2="82" stroke="var(--svg-force)" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="46" y1="82" x2="100" y2="28" stroke="var(--svg-force)" strokeWidth="1.75" />
        {/* Изотерма */}
        <line x1="74" y1="30" x2="74" y2="98" stroke="var(--svg-field)" strokeWidth="2" />
        {/* Изохора */}
        <line x1="36" y1="62" x2="102" y2="62" stroke="var(--svg-velocity)" strokeWidth="1.75" />
        <text x="106" y="24" fill="var(--svg-force)" fontSize="11" fontWeight="600" fontStyle="italic" dominantBaseline="middle">p</text>
        <text x="74" y="21" fill="var(--svg-field)" fontSize="11" fontWeight="600" fontStyle="italic" textAnchor="middle">T</text>
        <text x="108" y="62" fill="var(--svg-velocity)" fontSize="11" fontWeight="600" fontStyle="italic" dominantBaseline="middle">V</text>
      </g>

      {/* 3. p - T */}
      <g transform="translate(288 6)">
        <line x1="20" y1="108" x2="118" y2="108" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
        <line x1="20" y1="108" x2="20" y2="12" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
        <text x="12" y="16" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" textAnchor="end" dominantBaseline="middle">p</text>
        <text x="118" y="123" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" textAnchor="middle">T</text>
        <text x="12" y="118" fill="var(--svg-muted)" fontSize="10" textAnchor="end">0</text>
        {/* Изохора через 0 */}
        <line x1="20" y1="108" x2="46" y2="82" stroke="var(--svg-velocity)" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="46" y1="82" x2="100" y2="28" stroke="var(--svg-velocity)" strokeWidth="1.75" />
        {/* Изотерма */}
        <line x1="74" y1="30" x2="74" y2="98" stroke="var(--svg-field)" strokeWidth="2" />
        {/* Изобара */}
        <line x1="36" y1="62" x2="102" y2="62" stroke="var(--svg-force)" strokeWidth="1.75" />
        <text x="106" y="24" fill="var(--svg-velocity)" fontSize="11" fontWeight="600" fontStyle="italic" dominantBaseline="middle">V</text>
        <text x="74" y="21" fill="var(--svg-field)" fontSize="11" fontWeight="600" fontStyle="italic" textAnchor="middle">T</text>
        <text x="108" y="62" fill="var(--svg-force)" fontSize="11" fontWeight="600" fontStyle="italic" dominantBaseline="middle">p</text>
      </g>

      {/* Общая легенда */}
      <g fontSize="10.5" dominantBaseline="middle">
        <line x1="24" y1="144" x2="40" y2="144" stroke="var(--svg-field)" strokeWidth="2" />
        <text x="45" y="144" fill="var(--svg-ink)">{tIso}</text>

        <line x1="164" y1="144" x2="180" y2="144" stroke="var(--svg-force)" strokeWidth="1.75" />
        <text x="185" y="144" fill="var(--svg-ink)">{pIso}</text>

        <line x1="298" y1="144" x2="314" y2="144" stroke="var(--svg-velocity)" strokeWidth="1.75" />
        <text x="319" y="144" fill="var(--svg-ink)">{vIso}</text>
      </g>
    </svg>
  )
}

export function ThinLensDiagram({ lang }: DiagramProps) {
  const id = `lens-${useId().replace(/:/g, '')}`
  const convTitle = lang === 'az' ? 'Toplayıcı (+F, d > 2F)' : 'Собирающая (+F, d > 2F)'
  const divTitle = lang === 'az' ? 'Səpici (−F, −f)' : 'Рассеивающая (−F, −f)'
  const label =
    lang === 'az'
      ? 'Toplayıcı və səpici nazik linzalarda şüaların gedişi'
      : 'Ход лучей в собирающей и рассеивающей тонких линзах'

  return (
    <svg viewBox="0 0 420 182" className="block h-auto w-full" role="img" aria-label={label}>
      <ArrowDefs prefix={id} />

      {/* ─── Собирающая линза (O = 112, F = 28, d = 72 -> f = 45.8) ─── */}
      <text x="108" y="16" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" textAnchor="middle">{convTitle}</text>
      <line x1="14" y1="100" x2="202" y2="100" stroke="var(--svg-muted)" strokeWidth="1.25" strokeDasharray="4 3" />
      <line x1="112" y1="34" x2="112" y2="162" stroke="var(--svg-ink)" strokeWidth="2" />
      <polyline points="105,42 112,34 119,42" fill="none" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <polyline points="105,154 112,162 119,154" fill="none" stroke="var(--svg-ink)" strokeWidth="1.75" />

      {/* Точки F, 2F */}
      {[56, 84, 140, 168].map((x) => (
        <circle key={x} cx={x} cy="100" r="2.2" fill="var(--svg-ink)" />
      ))}
      <text x="56" y="114" fill="var(--svg-muted)" fontSize="9.5" textAnchor="middle">2F</text>
      <text x="84" y="114" fill="var(--svg-muted)" fontSize="9.5" textAnchor="middle">F</text>
      <text x="140" y="90" fill="var(--svg-muted)" fontSize="9.5" textAnchor="middle">F</text>
      <text x="168" y="90" fill="var(--svg-muted)" fontSize="9.5" textAnchor="middle">2F</text>

      {/* Предмет (x=40, h=38) */}
      <line x1="40" y1="100" x2="40" y2="62" stroke="var(--svg-ink)" strokeWidth="2" markerEnd={`url(#${id}-ink)`} />
      <text x="31" y="76" fill="var(--svg-ink)" fontSize="11" fontStyle="italic" textAnchor="end">h</text>

      {/* Лучи */}
      <line x1="40" y1="62" x2="112" y2="62" stroke="var(--svg-field)" strokeWidth="1.5" />
      <line x1="112" y1="62" x2="165" y2="134" stroke="var(--svg-field)" strokeWidth="1.5" />
      <line x1="40" y1="62" x2="168" y2="130" stroke="var(--svg-velocity)" strokeWidth="1.5" />

      {/* Изображение (x=158, H=24.2 вниз) */}
      <line x1="158" y1="100" x2="158" y2="124" stroke="var(--svg-force)" strokeWidth="2" markerEnd={`url(#${id}-force)`} />
      <text x="148" y="139" fill="var(--svg-force)" fontSize="11.5" fontWeight="600" fontStyle="italic" textAnchor="end" paintOrder="stroke" stroke="var(--svg-surface)" strokeWidth="3.5">H</text>

      {/* Разделитель */}
      <line x1="212" y1="22" x2="212" y2="166" stroke="var(--svg-muted)" strokeWidth="1" strokeOpacity="0.35" />

      {/* ─── Рассеивающая линза (O = 324, F = 34, d = 62 -> f = -22) ─── */}
      <text x="316" y="16" fill="var(--svg-ink)" fontSize="11.5" fontWeight="600" textAnchor="middle">{divTitle}</text>
      <line x1="224" y1="100" x2="406" y2="100" stroke="var(--svg-muted)" strokeWidth="1.25" strokeDasharray="4 3" />
      <line x1="324" y1="34" x2="324" y2="162" stroke="var(--svg-ink)" strokeWidth="2" />
      <polyline points="317,34 324,42 331,34" fill="none" stroke="var(--svg-ink)" strokeWidth="1.75" />
      <polyline points="317,162 324,154 331,162" fill="none" stroke="var(--svg-ink)" strokeWidth="1.75" />

      {/* Фокусы */}
      <circle cx="290" cy="100" r="2.2" fill="var(--svg-ink)" />
      <circle cx="358" cy="100" r="2.2" fill="var(--svg-ink)" />
      <text x="290" y="114" fill="var(--svg-muted)" fontSize="9.5" textAnchor="middle">F</text>
      <text x="358" y="114" fill="var(--svg-muted)" fontSize="9.5" textAnchor="middle">F</text>

      {/* Предмет (x=262, h=42) */}
      <line x1="262" y1="100" x2="262" y2="58" stroke="var(--svg-ink)" strokeWidth="2" markerEnd={`url(#${id}-ink)`} />
      <text x="253" y="74" fill="var(--svg-ink)" fontSize="11" fontStyle="italic" textAnchor="end">h</text>

      {/* Лучи */}
      <line x1="262" y1="58" x2="324" y2="58" stroke="var(--svg-field)" strokeWidth="1.5" />
      <line x1="324" y1="58" x2="348" y2="28" stroke="var(--svg-field)" strokeWidth="1.5" />
      <line x1="324" y1="58" x2="290" y2="100" stroke="var(--svg-field)" strokeWidth="1.25" strokeDasharray="3 3" />
      <line x1="262" y1="58" x2="366" y2="128" stroke="var(--svg-velocity)" strokeWidth="1.5" />

      {/* Мнимое изображение (x=302, H=15 вверх) */}
      <line x1="302" y1="100" x2="302" y2="85" stroke="var(--svg-force)" strokeWidth="2" strokeDasharray="2 1.5" markerEnd={`url(#${id}-force)`} />
      <text x="306" y="72" fill="var(--svg-force)" fontSize="11.5" fontWeight="600" fontStyle="italic" textAnchor="end" paintOrder="stroke" stroke="var(--svg-surface)" strokeWidth="3.5">H</text>
    </svg>
  )
}
