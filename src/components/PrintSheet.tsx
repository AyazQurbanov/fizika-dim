import { useEffect } from 'react'
import { UI_TEXT } from '../data/i18n.ts'
import { SECTION_MAP } from '../data/sections.ts'
import type { FormulaItem, Language, PrintConfig, SectionId } from '../types.ts'
import { getDerivedLatex, getFormulaLatex, t } from '../utils/formulaText.ts'
import { KaTeXFormula } from './KaTeXFormula.tsx'

interface PrintSheetProps {
  readonly lang: Language
  readonly config: PrintConfig
  readonly formulas: readonly FormulaItem[]
  readonly onReady: () => void
}

export default function PrintSheet({ lang, config, formulas, onReady }: PrintSheetProps) {
  const ui = UI_TEXT[lang]

  useEffect(() => {
    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        onReady()
      })
    })
    return () => {
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
    }
  }, [onReady])

  const grouped: { section: SectionId; items: FormulaItem[] }[] = []
  const seen = new Map<SectionId, FormulaItem[]>()
  for (const item of formulas) {
    let list = seen.get(item.section)
    if (!list) {
      list = []
      seen.set(item.section, list)
      grouped.push({ section: item.section, items: list })
    }
    list.push(item)
  }

  return (
    <div className="print-only">
      <header className="mb-3 border-b-2 border-black pb-1.5">
        <h1 className="text-base font-bold">{ui.printHeaderTitle}</h1>
        <p className="text-xs">
          {ui.appSubtitle} ({formulas.length})
        </p>
      </header>

      <div className={config.columns === 3 ? 'print-columns-3' : 'print-columns-2'}>
        {grouped.map(({ section, items }) => {
          const meta = SECTION_MAP.get(section)
          return (
            <div key={section}>
              <h2 className="print-section-heading">
                {meta ? t(meta.title, lang) : section} ({items.length})
              </h2>
              {items.map((formula) => (
                <article key={formula.id} className="print-item">
                  <h3 className="text-[9.5pt] font-bold leading-tight">
                    {t(formula.title, lang)}
                  </h3>
                  <div className="print-main-formula mt-1 text-[10pt]">
                    <KaTeXFormula latex={getFormulaLatex(formula, lang)} displayMode center />
                  </div>
                  {formula.derived.length > 0 ? (
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[8pt]">
                      {formula.derived.slice(0, 3).map((d, idx) => (
                        <span key={`${formula.id}-pd-${idx}`} className="print-derived-chip">
                          <KaTeXFormula latex={getDerivedLatex(d, lang)} />
                        </span>
                      ))}
                    </div>
                  ) : null}
                  {formula.siUnitResult ? (
                    <p className="mt-0.5 text-[7.5pt]">
                      {ui.flashUnitLabel}: {t(formula.siUnitResult, lang)}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}
