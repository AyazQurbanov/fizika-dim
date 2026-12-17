import { Printer, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { TOTAL_FORMULA_COUNT } from '../data/formulas/index.ts'
import { UI_TEXT } from '../data/i18n.ts'
import type { Language, PrintConfig } from '../types.ts'

interface PrintModalProps {
  readonly open: boolean
  readonly lang: Language
  readonly currentSectionTitle: string
  readonly currentSectionCount: number
  readonly favoritesCount: number
  readonly onClose: () => void
  readonly onConfirmPrint: (config: PrintConfig) => void
}

export default function PrintModal({
  open,
  lang,
  currentSectionTitle,
  currentSectionCount,
  favoritesCount,
  onClose,
  onConfirmPrint,
}: PrintModalProps) {
  const ui = UI_TEXT[lang]
  const [scope, setScope] = useState<PrintConfig['scope']>('current')
  const [columns, setColumns] = useState<PrintConfig['columns']>(2)
  const confirmRef = useRef<HTMLButtonElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!open) return
    prevFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    confirmRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      prevFocusRef.current?.focus()
    }
  }, [open])

  if (!open) return null

  const scopeOptions: readonly {
    readonly id: PrintConfig['scope']
    readonly label: string
    readonly count: number
    readonly disabled?: boolean
  }[] = [
    {
      id: 'current',
      label: `${ui.printScopeCurrent} (${currentSectionTitle})`,
      count: currentSectionCount,
    },
    {
      id: 'favorites',
      label: ui.printScopeFavorites,
      count: favoritesCount,
      disabled: favoritesCount === 0,
    },
    {
      id: 'all',
      label: ui.printScopeAll,
      count: TOTAL_FORMULA_COUNT,
    },
  ]

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="print-modal-title"
    >
      <div
        className="fixed inset-0 bg-canvas/80 backdrop-blur-[2px]"
        aria-hidden="true"
        onClick={onClose}
      />
      <div className="animate-modal-in relative z-10 w-full max-w-md rounded-xl border border-strong bg-surface p-5 shadow-2xl">
        <div className="flex items-center justify-between gap-2">
          <h2 id="print-modal-title" className="text-lg font-semibold text-primary">
            {ui.printModalTitle}
          </h2>
          <button
            type="button"
            aria-label={ui.close}
            onClick={onClose}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <fieldset className="mt-4">
          <legend className="text-xs font-semibold text-secondary">{ui.printScopeLabel}</legend>
          <div className="mt-2 space-y-2">
            {scopeOptions.map((opt) => (
              <label
                key={opt.id}
                className={`flex min-h-11 items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${
                  opt.disabled
                    ? 'cursor-not-allowed border-subtle bg-canvas opacity-50'
                    : scope === opt.id
                      ? 'cursor-pointer border-accent bg-accent-container text-accent-on-container'
                      : 'cursor-pointer border-subtle bg-elevated text-primary hover:bg-surface-hover'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <input
                    type="radio"
                    name="print-scope"
                    value={opt.id}
                    checked={scope === opt.id}
                    disabled={opt.disabled}
                    onChange={() => setScope(opt.id)}
                    className="h-4 w-4 accent-accent"
                  />
                  <span>{opt.label}</span>
                </span>
                <span className="text-xs opacity-80 tabular-nums">{opt.count}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="text-xs font-semibold text-secondary">{ui.printColumnsLabel}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {([2, 3] as const).map((cols) => (
              <label
                key={cols}
                className={`flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-sm font-medium transition-colors ${
                  columns === cols
                    ? 'border-accent bg-accent-container text-accent-on-container'
                    : 'border-subtle bg-elevated text-primary hover:bg-surface-hover'
                }`}
              >
                <input
                  type="radio"
                  name="print-columns"
                  value={cols}
                  checked={columns === cols}
                  onChange={() => setColumns(cols)}
                  className="h-4 w-4 accent-accent"
                />
                <span>{cols === 2 ? ui.printCols2 : ui.printCols3}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-subtle bg-elevated px-4 text-sm font-medium text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {ui.cancel}
          </button>
          <button
            ref={confirmRef}
            type="button"
            onClick={() => onConfirmPrint({ scope, columns })}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg bg-accent px-4 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{ui.printAction}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
