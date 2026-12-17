import { ArrowRight, Search, X } from 'lucide-react'
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { ALL_FORMULAS } from '../data/formulas/index.ts'
import { UI_TEXT } from '../data/i18n.ts'
import { SECTION_MAP, SUBSECTION_MAP } from '../data/sections.ts'
import type { FormulaItem, Language } from '../types.ts'
import { getFormulaLatex, t } from '../utils/formulaText.ts'
import { buildSearchIndex, searchFormulas } from '../utils/search.ts'
import { KaTeXFormula } from './KaTeXFormula.tsx'

interface SearchModalProps {
  readonly open: boolean
  readonly lang: Language
  readonly onClose: () => void
  readonly onSelectFormula: (formula: FormulaItem) => void
}

const SEARCH_INDEX = buildSearchIndex(ALL_FORMULAS, SUBSECTION_MAP)

export default function SearchModal({
  open,
  lang,
  onClose,
  onSelectFormula,
}: SearchModalProps) {
  const ui = UI_TEXT[lang]
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const deferredQuery = useDeferredValue(query)
  const inputRef = useRef<HTMLInputElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  const results = useMemo(() => searchFormulas(SEARCH_INDEX, deferredQuery, 35), [deferredQuery])
  const clampedIdx = results.length === 0 ? 0 : Math.min(activeIdx, results.length - 1)

  useEffect(() => {
    if (!open) return
    prevFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus()
      inputRef.current?.select()
    })
    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = prevOverflow
      prevFocusRef.current?.focus()
    }
  }, [open])

  if (!open) return null

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (results.length === 0) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIdx((prev) => (prev + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIdx((prev) => (prev - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      const picked = results[clampedIdx]
      if (picked) {
        e.preventDefault()
        onSelectFormula(picked)
        onClose()
      }
    }
  }

  const hasQuery = deferredQuery.trim().length > 0

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center p-3 pt-[8svh] sm:p-6 sm:pt-[10svh]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="search-modal-title"
    >
      <div
        className="fixed inset-0 bg-canvas/80 backdrop-blur-[2px]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div className="animate-modal-in relative z-10 flex max-h-[80svh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-strong bg-surface shadow-2xl">
        <h2 id="search-modal-title" className="sr-only">
          {ui.searchModalTitle}
        </h2>

        {/* Поле ввода */}
        <div className="flex items-center gap-2 border-b border-subtle px-3 py-2">
          <Search className="ml-1 h-5 w-5 shrink-0 text-muted" aria-hidden="true" />
          <label htmlFor="formula-search-input" className="sr-only">
            {ui.searchInputLabel}
          </label>
          <input
            ref={inputRef}
            id="formula-search-input"
            name="formula-search"
            type="search"
            autoComplete="off"
            spellCheck={false}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setActiveIdx(0)
            }}
            onKeyDown={handleKeyDown}
            placeholder={ui.searchPlaceholder}
            className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-primary placeholder:text-muted focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              aria-label={ui.searchClear}
              onClick={() => {
                setQuery('')
                setActiveIdx(0)
                inputRef.current?.focus()
              }}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
          <button
            type="button"
            aria-label={ui.close}
            onClick={onClose}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-elevated px-2.5 text-xs font-medium text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span translate="no">Esc</span>
          </button>
        </div>

        {/* Счётчик результатов */}
        <div
          aria-live="polite"
          className="border-b border-subtle/70 bg-elevated/60 px-4 py-1.5 text-xs text-muted tabular-nums"
        >
          {hasQuery ? ui.searchResultsCount(results.length) : ui.searchModalTitle}
        </div>

        {/* Список */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-3">
          {!hasQuery ? (
            <div className="p-2">
              <p className="text-xs text-secondary">{ui.searchEmptyPrompt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {ui.quickSearches.map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => {
                      setQuery(sample)
                      setActiveIdx(0)
                      inputRef.current?.focus()
                    }}
                    className="inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-subtle bg-elevated px-3 text-sm text-primary transition-colors hover:border-accent hover:bg-accent-container hover:text-accent-on-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {sample}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="px-4 py-10 text-center">
              <p className="text-sm font-semibold text-primary">{ui.searchNoResults}</p>
              <p className="mt-1 text-xs text-muted">{ui.searchNoResultsHint}</p>
            </div>
          ) : (
            <ul className="space-y-2" role="listbox" aria-label={ui.searchModalTitle}>
              {results.map((formula, idx) => {
                const sec = SECTION_MAP.get(formula.section)
                const sub = SUBSECTION_MAP.get(formula.subsection)
                const isSelected = idx === clampedIdx
                return (
                  <li key={formula.id} role="option" aria-selected={isSelected}>
                    <a
                      href={`#${formula.id}`}
                      onMouseEnter={() => setActiveIdx(idx)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                        e.preventDefault()
                        onSelectFormula(formula)
                        onClose()
                      }}
                      className={`flex min-h-11 items-center justify-between gap-3 rounded-lg border px-3 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isSelected
                          ? 'border-accent bg-accent-container/65'
                          : 'border-transparent bg-elevated/60 hover:bg-surface-hover'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-primary">
                          {t(formula.title, lang)}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted">
                          {sec ? t(sec.shortTitle, lang) : ''}
                          {sub ? ` / ${t(sub.title, lang)}` : ''}
                        </p>
                        <div className="formula-scroll mt-1 text-xs text-secondary">
                          <KaTeXFormula latex={getFormulaLatex(formula, lang)} />
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
