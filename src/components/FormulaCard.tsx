import {
  AlertTriangle,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  Code2,
  Copy,
  SlidersHorizontal,
} from 'lucide-react'
import { memo, useState } from 'react'
import { DEPENDENCE_LABELS, UI_TEXT } from '../data/i18n.ts'
import type { FormulaItem, Language } from '../types.ts'
import {
  getDerivedLatex,
  getFormulaLatex,
  getFormulaPlain,
  getVarSymbol,
  t,
} from '../utils/formulaText.ts'
import { PhysicsDiagram } from './diagrams/PhysicsDiagram.tsx'
import { KaTeXFormula } from './KaTeXFormula.tsx'
import { ProportionCalculator } from './ProportionCalculator.tsx'
import { RichText } from './RichText.tsx'

interface FormulaCardProps {
  readonly formula: FormulaItem
  readonly lang: Language
  readonly isFavorite: boolean
  readonly isLearned: boolean
  readonly isTargeted: boolean
  readonly onToggleFavorite: (id: string) => void
  readonly onToggleLearned: (id: string) => void
  readonly onCopy: (text: string, kind: 'latex' | 'plain') => void
}

export const FormulaCard = memo(function FormulaCard({
  formula,
  lang,
  isFavorite,
  isLearned,
  isTargeted,
  onToggleFavorite,
  onToggleLearned,
  onCopy,
}: FormulaCardProps) {
  const ui = UI_TEXT[lang]
  const [calcOpen, setCalcOpen] = useState(false)
  const [copiedKind, setCopiedKind] = useState<'latex' | 'plain' | null>(null)

  const mainLatex = getFormulaLatex(formula, lang)
  const mainPlain = getFormulaPlain(formula, lang)
  const depLabel = t(DEPENDENCE_LABELS[formula.dependence.kind], lang)

  const handleCopy = (kind: 'latex' | 'plain') => {
    onCopy(kind === 'latex' ? mainLatex : mainPlain, kind)
    setCopiedKind(kind)
    window.setTimeout(() => {
      setCopiedKind((prev) => (prev === kind ? null : prev))
    }, 1400)
  }

  return (
    <article
      id={formula.id}
      className={`formula-card flex min-w-0 scroll-mt-20 flex-col rounded-xl border bg-surface p-4 sm:p-5 ${
        isTargeted
          ? 'formula-card-targeted'
          : isLearned
            ? 'border-positive/40'
            : 'border-subtle'
      }`}
    >
      {/* Заголовок и кнопки действий */}
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="min-w-0 break-words text-base font-semibold leading-snug text-primary">
            {t(formula.title, lang)}
          </h3>
          <span
            className={`mt-1.5 inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-xs font-medium ${
              formula.level === 'profile'
                ? 'border-accent/35 bg-accent-container text-accent-on-container'
                : 'border-subtle bg-elevated text-secondary'
            }`}
          >
            {formula.level === 'profile' ? ui.levelProfile : ui.levelBase}
          </span>
        </div>

        <div className="no-print flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-pressed={isFavorite}
            aria-label={isFavorite ? ui.removeFavorite : ui.addFavorite}
            title={isFavorite ? ui.removeFavorite : ui.addFavorite}
            onClick={() => onToggleFavorite(formula.id)}
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              isFavorite
                ? 'border-warning/45 bg-warning-container text-warning-on-container'
                : 'border-subtle bg-elevated text-secondary hover:bg-surface-hover hover:text-primary'
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={isFavorite ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            aria-pressed={isLearned}
            aria-label={isLearned ? ui.unmarkLearned : ui.markLearned}
            title={isLearned ? ui.unmarkLearned : ui.markLearned}
            onClick={() => onToggleLearned(formula.id)}
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              isLearned
                ? 'border-positive/45 bg-positive-container text-positive-on-container'
                : 'border-subtle bg-elevated text-secondary hover:bg-surface-hover hover:text-primary'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Основная формула */}
      <div className="mt-3 min-w-0 rounded-lg border border-subtle bg-elevated px-3.5 py-2.5 text-primary">
        <KaTeXFormula latex={mainLatex} displayMode />
      </div>

      {/* Схема (если есть) */}
      {formula.diagramId ? (
        <figure className="mt-3 min-w-0 rounded-lg border border-subtle bg-canvas p-3">
          <div className="mx-auto max-w-md">
            <PhysicsDiagram id={formula.diagramId} lang={lang} />
          </div>
        </figure>
      ) : null}

      {/* Выведенные формулы */}
      {formula.derived.length > 0 ? (
        <div className="mt-3 min-w-0">
          <p className="text-xs font-medium text-muted">{ui.derivedLabel}</p>
          <div className="mt-1.5 flex min-w-0 flex-wrap gap-2">
            {formula.derived.map((item, idx) => (
              <div
                key={`${formula.id}-d-${idx}`}
                className="flex min-w-0 max-w-full flex-col justify-center rounded-md border border-subtle bg-elevated px-2.5 py-1.5 text-sm text-primary"
              >
                <div className="formula-scroll">
                  <KaTeXFormula latex={getDerivedLatex(item, lang)} />
                </div>
                {item.label ? (
                  <span className="mt-0.5 text-[11px] leading-tight text-muted">
                    <RichText text={t(item.label, lang)} />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {/* Расшифровка величин */}
      <div className="mt-3 min-w-0">
        <p className="text-xs font-medium text-muted">{ui.variablesLabel}</p>
        <ul className="mt-1.5 divide-y divide-subtle/60 rounded-lg border border-subtle/80 bg-canvas/60 text-xs">
          {formula.variables.map((v, idx) => (
            <li
              key={`${formula.id}-v-${idx}`}
              className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-2.5 py-1.5"
            >
              <span className="flex min-w-0 items-baseline gap-2">
                <span className="shrink-0 font-medium text-primary">
                  <KaTeXFormula latex={getVarSymbol(v, lang)} />
                </span>
                <span className="min-w-0 break-words text-secondary">
                  <RichText text={t(v.name, lang)} />
                </span>
              </span>
              <span className="ml-auto flex shrink-0 items-center gap-1.5 tabular-nums">
                <span className="font-medium text-primary">{t(v.unit, lang)}</span>
                <span
                  title={v.kind === 'vector' ? ui.vectorTitle : ui.scalarTitle}
                  className="rounded border border-subtle bg-elevated px-1.5 py-0.5 text-[11px] text-secondary"
                >
                  {v.kind === 'vector' ? ui.vectorShort : ui.scalarShort}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Характер зависимости */}
      <div className="mt-3 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-xs">
        <span className="shrink-0 rounded-md bg-accent-container px-2 py-0.5 font-medium text-accent-on-container">
          {depLabel}
        </span>
        <span className="min-w-0 break-words text-secondary">
          <RichText text={t(formula.dependence.summary, lang)} />
        </span>
      </div>

      {/* Условия применимости и ловушки ГЭЦ */}
      <div className="mt-3 flex min-w-0 gap-2.5 rounded-lg border border-warning/25 bg-warning-container/80 p-3 text-xs leading-relaxed text-warning-on-container">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
        <div className="min-w-0">
          <p className="font-semibold">{ui.conditionsLabel}</p>
          <p className="mt-0.5 break-words">
            <RichText text={t(formula.conditions, lang)} />
          </p>
        </div>
      </div>

      {/* Панель действий карточки: Что если? и копирование */}
      <div className="no-print mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-subtle/80 pt-3">
        <button
          type="button"
          aria-expanded={calcOpen}
          onClick={() => setCalcOpen((prev) => !prev)}
          className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
            calcOpen
              ? 'border-accent bg-accent-container text-accent-on-container'
              : 'border-subtle bg-elevated text-primary hover:bg-surface-hover'
          }`}
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{ui.whatIf}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform motion-reduce:transition-none ${
              calcOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleCopy('latex')}
            aria-label={ui.copyLatex}
            title={ui.copyLatex}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-subtle bg-elevated px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {copiedKind === 'latex' ? (
              <Check className="h-3.5 w-3.5 text-positive" aria-hidden="true" />
            ) : (
              <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline" translate="no">LaTeX</span>
          </button>

          <button
            type="button"
            onClick={() => handleCopy('plain')}
            aria-label={ui.copyPlain}
            title={ui.copyPlain}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-elevated text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            {copiedKind === 'plain' ? (
              <Check className="h-3.5 w-3.5 text-positive" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {calcOpen ? <ProportionCalculator model={formula.proportion} lang={lang} /> : null}
    </article>
  )
})
