import { Info } from 'lucide-react'
import { PHYSICAL_CONSTANTS, SI_PREFIXES, UNIT_CONVERSIONS } from '../data/constants.ts'
import { GRAPH_RULES } from '../data/graphs.ts'
import { UI_TEXT } from '../data/i18n.ts'
import type { Language, ReferenceTab } from '../types.ts'
import { t } from '../utils/formulaText.ts'
import { GraphSketch } from './diagrams/GraphSketch.tsx'
import { KaTeXFormula } from './KaTeXFormula.tsx'
import { RichText } from './RichText.tsx'

interface ReferenceTablesProps {
  readonly lang: Language
  readonly activeTab: ReferenceTab
  readonly onChangeTab: (tab: ReferenceTab) => void
}

function formatUnitSuffix(unit: string): string {
  return unit === '—' ? '' : unit
}

export default function ReferenceTables({
  lang,
  activeTab,
  onChangeTab,
}: ReferenceTablesProps) {
  const ui = UI_TEXT[lang]
  const tabs: readonly { readonly id: ReferenceTab; readonly label: string }[] = [
    { id: 'constants', label: ui.refConstants },
    { id: 'si', label: ui.refSi },
    { id: 'graphs', label: ui.refGraphs },
  ]

  const areaGraphs = GRAPH_RULES.filter((g) => g.type === 'area')
  const slopeGraphs = GRAPH_RULES.filter((g) => g.type === 'slope')

  return (
    <section className="min-w-0">
      <h1 className="text-2xl font-semibold tracking-tight text-primary">{ui.reference}</h1>

      <div
        role="tablist"
        aria-label={ui.reference}
        className="no-print mt-4 flex flex-wrap gap-2"
      >
        {tabs.map((tab) => {
          const selected = tab.id === activeTab
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`ref-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`ref-panel-${tab.id}`}
              onClick={() => onChangeTab(tab.id)}
              className={`inline-flex min-h-11 cursor-pointer items-center rounded-lg border px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                selected
                  ? 'border-accent bg-accent-container text-accent-on-container'
                  : 'border-subtle bg-surface text-secondary hover:bg-surface-hover hover:text-primary'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Константы */}
      {activeTab === 'constants' ? (
        <div
          id="ref-panel-constants"
          role="tabpanel"
          aria-labelledby="ref-tab-constants"
          className="mt-5 min-w-0 space-y-4"
        >
          <div className="flex gap-2.5 rounded-xl border border-warning/30 bg-warning-container/80 p-3.5 text-sm text-warning-on-container">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
            <p>{ui.refConstantsLead}</p>
          </div>

          {/* Мобильные карточки (< sm): значения и степени никогда не обрезаются */}
          <div className="space-y-3 sm:hidden">
            {PHYSICAL_CONSTANTS.map((c) => {
              const dimUnit = formatUnitSuffix(t(c.dimUnit, lang))
              const exactUnit = formatUnitSuffix(t(c.exactUnit, lang))
              return (
                <article
                  key={c.id}
                  className="rounded-xl border border-subtle bg-surface p-3.5"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="shrink-0 rounded-md border border-subtle bg-elevated px-2 py-0.5 text-sm font-semibold text-primary">
                      <KaTeXFormula latex={c.symbol} />
                    </span>
                    <h2 className="min-w-0 break-words text-sm font-semibold text-primary">
                      {t(c.name, lang)}
                    </h2>
                  </div>
                  <dl className="mt-3 grid grid-cols-1 gap-2 rounded-lg border border-subtle/80 bg-elevated/60 p-2.5 text-sm">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                      <dt className="text-xs font-medium text-accent">{ui.refDimCol}</dt>
                      <dd className="font-semibold text-primary tabular-nums">
                        <KaTeXFormula latex={c.dimValue} />
                        {dimUnit ? <span className="ml-1 font-normal text-secondary">{dimUnit}</span> : null}
                      </dd>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 border-t border-subtle/60 pt-1.5">
                      <dt className="text-xs text-muted">{ui.refExactCol}</dt>
                      <dd className="text-secondary tabular-nums">
                        <KaTeXFormula latex={c.exactValue} />
                        {exactUnit ? <span className="ml-1 text-muted">{exactUnit}</span> : null}
                      </dd>
                    </div>
                  </dl>
                  {c.note ? (
                    <p className="mt-2 text-xs text-muted">
                      <RichText text={t(c.note, lang)} />
                    </p>
                  ) : null}
                </article>
              )
            })}
          </div>

          {/* Десктопная таблица (sm+) */}
          <div className="hidden overflow-x-auto rounded-xl border border-subtle bg-surface sm:block">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-subtle bg-elevated text-xs font-semibold text-secondary">
                  <th className="px-3.5 py-3">{ui.refSymbolCol}</th>
                  <th className="px-3.5 py-3">{ui.refNameCol}</th>
                  <th className="px-3.5 py-3 text-accent">{ui.refDimCol}</th>
                  <th className="px-3.5 py-3">{ui.refExactCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-subtle/70">
                {PHYSICAL_CONSTANTS.map((c) => {
                  const dimUnit = formatUnitSuffix(t(c.dimUnit, lang))
                  const exactUnit = formatUnitSuffix(t(c.exactUnit, lang))
                  return (
                    <tr key={c.id} className="align-top transition-colors hover:bg-elevated/50">
                      <td className="px-3.5 py-3 font-medium text-primary whitespace-nowrap">
                        <KaTeXFormula latex={c.symbol} />
                      </td>
                      <td className="px-3.5 py-3">
                        <p className="font-medium text-primary">{t(c.name, lang)}</p>
                        {c.note ? (
                          <p className="mt-0.5 text-xs text-muted">
                            <RichText text={t(c.note, lang)} />
                          </p>
                        ) : null}
                      </td>
                      <td className="px-3.5 py-3 font-semibold text-primary whitespace-nowrap tabular-nums">
                        <KaTeXFormula latex={c.dimValue} />
                        {dimUnit ? <span className="ml-1 font-normal text-secondary">{dimUnit}</span> : null}
                      </td>
                      <td className="px-3.5 py-3 text-secondary whitespace-nowrap tabular-nums">
                        <KaTeXFormula latex={c.exactValue} />
                        {exactUnit ? <span className="ml-1 text-muted">{exactUnit}</span> : null}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {/* Приставки и переводы СИ */}
      {activeTab === 'si' ? (
        <div
          id="ref-panel-si"
          role="tabpanel"
          aria-labelledby="ref-tab-si"
          className="mt-5 min-w-0 space-y-8"
        >
          <div>
            <h2 className="text-lg font-semibold text-primary">{ui.refPrefixTitle}</h2>

            {/* Мобильные карточки приставок */}
            <div className="mt-3 grid grid-cols-1 gap-2 sm:hidden">
              {SI_PREFIXES.map((p) => (
                <div
                  key={p.factorLatex}
                  className="flex items-center justify-between gap-3 rounded-lg border border-subtle bg-surface px-3.5 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-primary">
                      <span className="text-accent">{t(p.symbol, lang)}</span>{' '}
                      <span className="font-normal text-secondary">({t(p.name, lang)})</span>
                    </p>
                    <p className="mt-0.5 text-xs text-muted tabular-nums">{t(p.example, lang)}</p>
                  </div>
                  <span className="shrink-0 font-semibold text-primary tabular-nums">
                    <KaTeXFormula latex={p.factorLatex} />
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-3 hidden overflow-x-auto rounded-xl border border-subtle bg-surface sm:block">
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-subtle bg-elevated text-xs font-semibold text-secondary">
                    <th className="px-3.5 py-3">{ui.refSymbolCol}</th>
                    <th className="px-3.5 py-3">{ui.refPrefixCol}</th>
                    <th className="px-3.5 py-3">{ui.refFactorCol}</th>
                    <th className="px-3.5 py-3">{ui.refExampleCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-subtle/70">
                  {SI_PREFIXES.map((p) => (
                    <tr key={p.factorLatex} className="hover:bg-elevated/50">
                      <td className="px-3.5 py-2.5 font-semibold text-accent whitespace-nowrap">
                        {t(p.symbol, lang)}
                      </td>
                      <td className="px-3.5 py-2.5 text-primary">{t(p.name, lang)}</td>
                      <td className="px-3.5 py-2.5 text-primary whitespace-nowrap tabular-nums">
                        <KaTeXFormula latex={p.factorLatex} />
                        <span className="ml-2 text-xs text-muted">({p.multiplier})</span>
                      </td>
                      <td className="px-3.5 py-2.5 text-secondary whitespace-nowrap tabular-nums">
                        {t(p.example, lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-primary">{ui.refConvTitle}</h2>

            {/* Мобильные карточки переводов */}
            <div className="mt-3 space-y-2.5 sm:hidden">
              {UNIT_CONVERSIONS.map((conv) => (
                <article
                  key={conv.id}
                  className="rounded-xl border border-subtle bg-surface p-3.5 text-sm"
                >
                  <p className="text-xs font-semibold text-accent">{t(conv.category, lang)}</p>
                  <div className="formula-scroll mt-1.5 text-primary">
                    <KaTeXFormula latex={lang === 'az' && conv.fromLatexAz ? conv.fromLatexAz : conv.fromLatex} />
                    <span className="mx-1.5 text-secondary">=</span>
                    <KaTeXFormula latex={lang === 'az' && conv.toLatexAz ? conv.toLatexAz : conv.toLatex} />
                  </div>
                  <p className="mt-1.5 text-xs text-secondary">{t(conv.rule, lang)}</p>
                  <p className="mt-0.5 text-xs text-muted tabular-nums">{t(conv.reverseRule, lang)}</p>
                </article>
              ))}
            </div>

            <div className="mt-3 hidden overflow-x-auto rounded-xl border border-subtle bg-surface sm:block">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-subtle bg-elevated text-xs font-semibold text-secondary">
                    <th className="px-3.5 py-3">{ui.refCategoryCol}</th>
                    <th className="px-3.5 py-3">{ui.refToSiCol}</th>
                    <th className="px-3.5 py-3">{ui.refReverseCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-subtle/70">
                  {UNIT_CONVERSIONS.map((conv) => (
                    <tr key={conv.id} className="align-top hover:bg-elevated/50">
                      <td className="px-3.5 py-3 font-medium text-primary whitespace-nowrap">
                        {t(conv.category, lang)}
                      </td>
                      <td className="px-3.5 py-3">
                        <div className="text-primary">
                          <KaTeXFormula latex={lang === 'az' && conv.fromLatexAz ? conv.fromLatexAz : conv.fromLatex} />
                          <span className="mx-1.5 text-secondary">=</span>
                          <KaTeXFormula latex={lang === 'az' && conv.toLatexAz ? conv.toLatexAz : conv.toLatex} />
                        </div>
                        <p className="mt-1 text-xs text-muted">{t(conv.rule, lang)}</p>
                      </td>
                      <td className="px-3.5 py-3 text-xs text-secondary tabular-nums">
                        {t(conv.reverseRule, lang)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : null}

      {/* Шпаргалка по графикам */}
      {activeTab === 'graphs' ? (
        <div
          id="ref-panel-graphs"
          role="tabpanel"
          aria-labelledby="ref-tab-graphs"
          className="mt-5 min-w-0 space-y-8"
        >
          <div>
            <h2 className="text-lg font-semibold text-primary">{ui.refAreaTitle}</h2>
            <p className="mt-1 text-sm text-secondary">{ui.refAreaLead}</p>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {areaGraphs.map((g) => (
                <article
                  key={g.id}
                  className="flex min-w-0 gap-3.5 rounded-xl border border-subtle bg-surface p-4"
                >
                  <div className="w-28 shrink-0 rounded-lg border border-subtle bg-canvas p-1.5">
                    <GraphSketch kind={g.sketch} xAxis={g.xAxis} yAxis={g.yAxis} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="rounded bg-elevated px-2 py-0.5 font-semibold text-primary">
                        <KaTeXFormula latex={g.axes} />
                      </span>
                      <span className="font-semibold text-secondary" aria-hidden="true">→</span>
                      <span className="rounded bg-accent-container px-2 py-0.5 font-semibold text-accent-on-container">
                        <KaTeXFormula latex={g.resultSymbol} />
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-primary">
                      {t(g.resultName, lang)}
                    </h3>
                    <div className="mt-1 text-xs text-primary">
                      <KaTeXFormula latex={lang === 'az' && g.formulaLatexAz ? g.formulaLatexAz : g.formulaLatex} />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                      <RichText text={t(g.note, lang)} />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-primary">{ui.refSlopeTitle}</h2>
            <p className="mt-1 text-sm text-secondary">{ui.refSlopeLead}</p>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {slopeGraphs.map((g) => (
                <article
                  key={g.id}
                  className="flex min-w-0 gap-3.5 rounded-xl border border-subtle bg-surface p-4"
                >
                  <div className="w-28 shrink-0 rounded-lg border border-subtle bg-canvas p-1.5">
                    <GraphSketch kind={g.sketch} xAxis={g.xAxis} yAxis={g.yAxis} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="rounded bg-elevated px-2 py-0.5 font-semibold text-primary">
                        <KaTeXFormula latex={g.axes} />
                      </span>
                      <span className="font-semibold text-secondary" aria-hidden="true">→</span>
                      <span className="rounded bg-positive-container px-2 py-0.5 font-semibold text-positive-on-container">
                        <KaTeXFormula latex={g.resultSymbol} />
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-semibold text-primary">
                      {t(g.resultName, lang)}
                    </h3>
                    <div className="mt-1 text-xs text-primary">
                      <KaTeXFormula latex={g.formulaLatex} />
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                      <RichText text={t(g.note, lang)} />
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
