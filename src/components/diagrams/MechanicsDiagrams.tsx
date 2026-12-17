import { useId } from 'react'
import type { Language } from '../../types.ts'
import { ArrowDefs } from './ArrowDefs.tsx'

interface DiagramProps {
  readonly lang: Language
}

function buildWavePath(fn: (theta: number) => number, x0: number, width: number, y0: number, amp: number): string {
  const steps = 40
  const parts: string[] = []
  for (let i = 0; i <= steps; i += 1) {
    const ratio = i / steps
    const x = +(x0 + ratio * width).toFixed(1)
    const y = +(y0 - amp * fn(ratio * Math.PI * 2)).toFixed(1)
    parts.push(`${i === 0 ? 'M' : 'L'} ${x} ${y}`)
  }
  return parts.join(' ')
}

const COS_PATH = buildWavePath(Math.cos, 38, 320, 82, 46)
const NEG_SIN_PATH = buildWavePath((a) => -Math.sin(a), 38, 320, 82, 46)
const NEG_COS_PATH = buildWavePath((a) => -Math.cos(a), 38, 320, 82, 46)

export function InclinedPlaneDiagram({ lang }: DiagramProps) {
  const id = `inc-${useId().replace(/:/g, '')}`
  const fSub = lang === 'az' ? 'sürt' : 'тр'
  const label =
    lang === 'az'
      ? 'Mail müstəvidə cismə təsir edən qüvvələr və Ox, Oy oxları üzrə proyeksiyalar'
      : 'Силы на наклонной плоскости и проекции силы тяжести на оси Ox и Oy'

  return (
    <svg viewBox="0 0 380 225" className="block h-auto w-full" role="img" aria-label={label}>
      <ArrowDefs prefix={id} />
      {/* Клин и основание */}
      <polygon
        points="45,55 305,195 45,195"
        fill="var(--svg-surface)"
        stroke="var(--svg-ink)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <line x1="25" y1="195" x2="345" y2="195" stroke="var(--svg-muted)" strokeWidth="1.5" strokeLinecap="round" />

      {/* Дуга угла alpha */}
      <path d="M 267 195 A 38 38 0 0 1 271.5 177" fill="none" stroke="var(--svg-ink)" strokeWidth="1.25" />
      <text x="256" y="185" fill="var(--svg-ink)" fontSize="13" fontStyle="italic" textAnchor="end" dominantBaseline="middle">
        α
      </text>

      {/* Брусок */}
      <g transform="translate(175 125) rotate(28.3)">
        <rect
          x="-28"
          y="-34"
          width="56"
          height="34"
          rx="2"
          fill="var(--svg-surface)"
          stroke="var(--svg-ink)"
          strokeWidth="1.75"
        />
      </g>

      {/* Оси Ox и Oy */}
      <line x1="183" y1="110" x2="290" y2="167.5" stroke="var(--svg-muted)" strokeWidth="1.25" strokeDasharray="4 3" markerEnd={`url(#${id}-muted)`} />
      <line x1="183" y1="110" x2="230" y2="23" stroke="var(--svg-muted)" strokeWidth="1.25" strokeDasharray="4 3" markerEnd={`url(#${id}-muted)`} />
      <text x="299" y="170" fill="var(--svg-muted)" fontSize="12" fontStyle="italic" textAnchor="start" dominantBaseline="middle">x</text>
      <text x="239" y="23" fill="var(--svg-muted)" fontSize="12" fontStyle="italic" textAnchor="start" dominantBaseline="middle">y</text>

      {/* Пунктир проекций */}
      <line x1="149" y1="173.5" x2="183" y2="192" stroke="var(--svg-muted)" strokeWidth="1.25" strokeDasharray="4 3" />
      <line x1="217" y1="128.5" x2="183" y2="192" stroke="var(--svg-muted)" strokeWidth="1.25" strokeDasharray="4 3" />

      {/* Проекции mg */}
      <line x1="183" y1="110" x2="149" y2="173.5" stroke="var(--svg-field)" strokeWidth="1.5" markerEnd={`url(#${id}-field)`} />
      <line x1="183" y1="110" x2="217" y2="128.5" stroke="var(--svg-field)" strokeWidth="1.5" markerEnd={`url(#${id}-field)`} />

      {/* Основные силы */}
      <line x1="183" y1="110" x2="183" y2="192" stroke="var(--svg-force)" strokeWidth="2" markerEnd={`url(#${id}-force)`} />
      <line x1="183" y1="110" x2="217" y2="46.5" stroke="var(--svg-force)" strokeWidth="2" markerEnd={`url(#${id}-force)`} />
      <line x1="183" y1="110" x2="138" y2="85.8" stroke="var(--svg-force)" strokeWidth="2" markerEnd={`url(#${id}-force)`} />

      {/* Скорость спуска */}
      <line x1="230" y1="104" x2="274" y2="127.5" stroke="var(--svg-velocity)" strokeWidth="1.75" markerEnd={`url(#${id}-velocity)`} />
      <text x="282" y="124" fill="var(--svg-velocity)" fontSize="13" fontStyle="italic" textAnchor="start" dominantBaseline="middle">v</text>

      {/* Центр масс */}
      <circle cx="183" cy="110" r="2.6" fill="var(--svg-ink)" />

      {/* Подписи */}
      <text x="193" y="184" fill="var(--svg-force)" fontSize="12" fontStyle="italic" textAnchor="start" dominantBaseline="middle" paintOrder="stroke" stroke="var(--svg-surface)" strokeWidth="3">
        mg
      </text>
      <text x="142" y="177" fill="var(--svg-field)" fontSize="11.5" fontStyle="italic" textAnchor="end" dominantBaseline="middle">
        mg cos α
      </text>
      <text
        x="0"
        y="0"
        transform="translate(239 149) rotate(28.3)"
        fill="var(--svg-field)"
        fontSize="10.5"
        fontStyle="italic"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        mg sin α
      </text>
      <text x="224" y="52" fill="var(--svg-force)" fontSize="13" fontStyle="italic" textAnchor="start" dominantBaseline="middle">
        N
      </text>
      <text x="130" y="79" fill="var(--svg-force)" fontSize="12.5" fontStyle="italic" textAnchor="end" dominantBaseline="middle">
        F<tspan dy="3" fontSize="9" fontStyle="normal">{fSub}</tspan>
      </text>

      {/* Краткая памятка осей */}
      <text x="360" y="42" fill="var(--svg-muted)" fontSize="11" textAnchor="end" dominantBaseline="middle">
        Oy: N = mg cos α
      </text>
      <text x="360" y="60" fill="var(--svg-muted)" fontSize="11" textAnchor="end" dominantBaseline="middle">
        Ox: mg sin α − F<tspan dy="2.5" fontSize="8">{fSub}</tspan><tspan dy="-2.5"> = ma</tspan>
      </text>
    </svg>
  )
}

export function ProjectileDiagram({ lang }: DiagramProps) {
  const id = `proj-${useId().replace(/:/g, '')}`
  const label =
    lang === 'az'
      ? 'Üfüqə bucaq altında atılmış cismin parabolik trayektoriyası'
      : 'Траектория тела, брошенного под углом к горизонту'

  return (
    <svg viewBox="0 0 380 185" className="block h-auto w-full" role="img" aria-label={label}>
      <ArrowDefs prefix={id} />
      {/* Оси */}
      <line x1="36" y1="152" x2="352" y2="152" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
      <line x1="48" y1="164" x2="48" y2="20" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
      <text x="358" y="152" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" dominantBaseline="middle">x</text>
      <text x="38" y="22" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" textAnchor="end" dominantBaseline="middle">y</text>

      {/* Парабола (вершина (188, 52), касательная в (48, 152) к (188, -48)) */}
      <path d="M 48 152 Q 188 -48 328 152" fill="none" stroke="var(--svg-field)" strokeWidth="2" />

      {/* h_max */}
      <line x1="188" y1="52" x2="188" y2="152" stroke="var(--svg-muted)" strokeWidth="1.25" strokeDasharray="4 3" />
      <text x="196" y="106" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" dominantBaseline="middle">
        h<tspan dy="3" fontSize="9" fontStyle="normal">max</tspan>
      </text>

      {/* Вектор скорости в вершине */}
      <circle cx="188" cy="52" r="3" fill="var(--svg-ink)" />
      <line x1="188" y1="52" x2="236" y2="52" stroke="var(--svg-velocity)" strokeWidth="1.75" markerEnd={`url(#${id}-velocity)`} />
      <text x="242" y="52" fill="var(--svg-velocity)" fontSize="11.5" fontStyle="italic" dominantBaseline="middle">
        v = v<tspan dy="3" fontSize="8.5" fontStyle="normal">0</tspan><tspan dy="-3"> cos α</tspan>
      </text>
      <line x1="188" y1="52" x2="188" y2="82" stroke="var(--svg-force)" strokeWidth="1.75" markerEnd={`url(#${id}-force)`} />
      <text x="178" y="76" fill="var(--svg-force)" fontSize="12" fontStyle="italic" textAnchor="end" dominantBaseline="middle">g</text>

      {/* v0 и проекции */}
      <line x1="48" y1="152" x2="96" y2="84" stroke="var(--svg-velocity)" strokeWidth="2" markerEnd={`url(#${id}-velocity)`} />
      <line x1="48" y1="152" x2="96" y2="152" stroke="var(--svg-velocity)" strokeWidth="1.5" strokeDasharray="3 2" markerEnd={`url(#${id}-velocity)`} />
      <line x1="48" y1="152" x2="48" y2="84" stroke="var(--svg-velocity)" strokeWidth="1.5" strokeDasharray="3 2" markerEnd={`url(#${id}-velocity)`} />
      <path d="M 74 152 A 26 26 0 0 0 63 130.5" fill="none" stroke="var(--svg-ink)" strokeWidth="1.25" />
      <text x="80" y="139" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" dominantBaseline="middle">α</text>
      <text x="102" y="82" fill="var(--svg-velocity)" fontSize="12" fontStyle="italic" dominantBaseline="middle">
        v<tspan dy="3" fontSize="9" fontStyle="normal">0</tspan>
      </text>
      <text x="38" y="114" fill="var(--svg-muted)" fontSize="11" fontStyle="italic" textAnchor="end" dominantBaseline="middle">
        v<tspan dy="3" fontSize="8" fontStyle="normal">0y</tspan>
      </text>

      {/* Дальность l */}
      <line x1="48" y1="170" x2="328" y2="170" stroke="var(--svg-muted)" strokeWidth="1.25" markerStart={`url(#${id}-muted)`} markerEnd={`url(#${id}-muted)`} />
      <text x="188" y="168" fill="var(--svg-ink)" fontSize="12.5" fontStyle="italic" textAnchor="middle" dominantBaseline="auto" paintOrder="stroke" stroke="var(--svg-surface)" strokeWidth="4">
        l
      </text>
    </svg>
  )
}

export function CircularMotionDiagram({ lang }: DiagramProps) {
  const id = `circ-${useId().replace(/:/g, '')}`
  const label =
    lang === 'az'
      ? 'Çevrə üzrə bərabərsürətli hərəkət: xətti sürət v və mərkəzəqaçma təcili'
      : 'Равномерное движение по окружности: линейная скорость v и центростремительное ускорение'

  return (
    <svg viewBox="0 0 320 175" className="block h-auto w-full" role="img" aria-label={label}>
      <ArrowDefs prefix={id} />
      <circle cx="150" cy="92" r="62" fill="none" stroke="var(--svg-field)" strokeWidth="1.75" />
      <circle cx="150" cy="92" r="2.8" fill="var(--svg-ink)" />
      <text x="140" y="96" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" textAnchor="end" dominantBaseline="middle">O</text>

      {/* Радиус к нижней-левой точке */}
      <line x1="150" y1="92" x2="106" y2="136" stroke="var(--svg-muted)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="122" y="110" fill="var(--svg-muted)" fontSize="12" fontStyle="italic" textAnchor="end" dominantBaseline="middle">R</text>

      {/* Точка A справа-сверху (212, 92) */}
      <circle cx="212" cy="92" r="4" fill="var(--svg-ink)" />
      {/* v вверх по касательной */}
      <line x1="212" y1="92" x2="212" y2="30" stroke="var(--svg-velocity)" strokeWidth="2" markerEnd={`url(#${id}-velocity)`} />
      <text x="224" y="42" fill="var(--svg-velocity)" fontSize="13" fontStyle="italic" dominantBaseline="middle">v</text>
      {/* a_c к центру */}
      <line x1="212" y1="92" x2="162" y2="92" stroke="var(--svg-force)" strokeWidth="2" markerEnd={`url(#${id}-force)`} />
      <text x="180" y="79" fill="var(--svg-force)" fontSize="12.5" fontStyle="italic" textAnchor="middle" dominantBaseline="middle">
        a<tspan dy="3" fontSize="9" fontStyle="normal">c</tspan>
      </text>
      {/* Прямой угол */}
      <polyline points="202,92 202,82 212,82" fill="none" stroke="var(--svg-muted)" strokeWidth="1.25" />

      {/* Дуга направления omega */}
      <path d="M 122 28 A 70 70 0 0 1 178 28" fill="none" stroke="var(--svg-muted)" strokeWidth="1.25" markerStart={`url(#${id}-muted)`} />
      <text x="150" y="16" fill="var(--svg-muted)" fontSize="12.5" fontStyle="italic" textAnchor="middle" dominantBaseline="middle">ω</text>

      <text x="298" y="88" fill="var(--svg-muted)" fontSize="11.5" textAnchor="end" dominantBaseline="middle">
        v ⊥ a<tspan dy="2.5" fontSize="8.5" fontStyle="normal">c</tspan>
      </text>
      <text x="298" y="106" fill="var(--svg-muted)" fontSize="11.5" textAnchor="end" dominantBaseline="middle">v = ωR</text>
    </svg>
  )
}

export function OscillationPhasesDiagram({ lang }: DiagramProps) {
  const id = `osc-${useId().replace(/:/g, '')}`
  const label =
    lang === 'az'
      ? 'Harmonik rəqslərdə koordinat x(t), sürət v(t) və təcil a(t) qrafikləri'
      : 'Графики координаты x(t), скорости v(t) и ускорения a(t) при гармонических колебаниях'

  const ticks = [
    { x: 38, txt: '0' },
    { x: 118, txt: 'T/4' },
    { x: 198, txt: 'T/2' },
    { x: 278, txt: '3T/4' },
    { x: 358, txt: 'T' },
  ] as const

  return (
    <svg viewBox="0 0 396 168" className="block h-auto w-full" role="img" aria-label={label}>
      <ArrowDefs prefix={id} />
      {/* Сетка и оси */}
      {ticks.slice(1).map((tick) => (
        <line key={tick.txt} x1={tick.x} y1="30" x2={tick.x} y2="132" stroke="var(--svg-muted)" strokeWidth="0.9" strokeOpacity="0.35" strokeDasharray="3 3" />
      ))}
      <line x1="28" y1="82" x2="378" y2="82" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
      <line x1="38" y1="138" x2="38" y2="24" stroke="var(--svg-ink)" strokeWidth="1.5" markerEnd={`url(#${id}-ink)`} />
      <text x="384" y="82" fill="var(--svg-ink)" fontSize="12" fontStyle="italic" dominantBaseline="middle">t</text>

      {ticks.map((tick) => (
        <text key={tick.txt} x={tick.x} y="144" fill="var(--svg-muted)" fontSize="10.5" textAnchor="middle" dominantBaseline="hanging">
          {tick.txt}
        </text>
      ))}

      {/* Кривые */}
      <path d={COS_PATH} fill="none" stroke="var(--svg-field)" strokeWidth="2" strokeLinecap="round" />
      <path d={NEG_SIN_PATH} fill="none" stroke="var(--svg-velocity)" strokeWidth="1.75" strokeDasharray="6 3" strokeLinecap="round" />
      <path d={NEG_COS_PATH} fill="none" stroke="var(--svg-force)" strokeWidth="1.5" strokeDasharray="2 3" strokeLinecap="round" />

      {/* Легенда */}
      <g fontSize="10.5" dominantBaseline="middle">
        <line x1="56" y1="13" x2="76" y2="13" stroke="var(--svg-field)" strokeWidth="2" />
        <text x="82" y="13" fill="var(--svg-field)" fontStyle="italic">
          x = x<tspan dy="2.5" fontSize="8" fontStyle="normal">m</tspan><tspan dy="-2.5" fontStyle="normal"> cos ωt</tspan>
        </text>

        <line x1="168" y1="13" x2="188" y2="13" stroke="var(--svg-velocity)" strokeWidth="1.75" strokeDasharray="6 3" />
        <text x="194" y="13" fill="var(--svg-velocity)" fontStyle="italic">
          v<tspan dy="2.5" fontSize="8" fontStyle="normal">x</tspan><tspan dy="-2.5" fontStyle="normal"> = −v</tspan><tspan dy="2.5" fontSize="8" fontStyle="normal">m</tspan><tspan dy="-2.5" fontStyle="normal"> sin ωt</tspan>
        </text>

        <line x1="286" y1="13" x2="306" y2="13" stroke="var(--svg-force)" strokeWidth="1.5" strokeDasharray="2 3" />
        <text x="312" y="13" fill="var(--svg-force)" fontStyle="italic">
          a<tspan dy="2.5" fontSize="8" fontStyle="normal">x</tspan><tspan dy="-2.5" fontStyle="normal"> = −a</tspan><tspan dy="2.5" fontSize="8" fontStyle="normal">m</tspan><tspan dy="-2.5" fontStyle="normal"> cos ωt</tspan>
        </text>
      </g>
    </svg>
  )
}
