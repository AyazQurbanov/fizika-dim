import { ArrowDown, ArrowUp, Equal, RotateCcw } from 'lucide-react'
import { useId, useMemo, useState } from 'react'
import { UI_TEXT } from '../data/i18n.ts'
import type { Language, ProportionModel } from '../types.ts'
import {
  formatFactorRatio,
  formatLocalizedNumber,
  getFactorSymbol,
  t,
} from '../utils/formulaText.ts'
import { KaTeXFormula } from './KaTeXFormula.tsx'
import { RichText } from './RichText.tsx'

interface ProportionCalculatorProps {
  readonly model: ProportionModel
  readonly lang: Language
}

const PRESETS = [0.5, 2, 3, 4] as const

function parseFactorInput(raw: string): number | null {
  const cleaned = raw.trim().replace(',', '.')
  if (!cleaned) return null
  const num = Number(cleaned)
  if (!Number.isFinite(num) || num <= 0 || num > 10000) return null
  return num
}

function formatExponent(exp: number): string {
  if (exp === 1) return 'n¹'
  if (exp === -1) return 'n⁻¹'
  if (exp === 2) return 'n²'
  if (exp === -2) return 'n⁻²'
  if (exp === 0.5) return '√n'
  if (exp === -0.5) return '1/√n'
  return `n^${exp}`
}

export function ProportionCalculator({ model, lang }: ProportionCalculatorProps) {
  const ui = UI_TEXT[lang]
  const baseId = useId()
  const [values, setValues] = useState<Readonly<Record<string, string>>>({})
  const [pulseKey, setPulseKey] = useState(0)

  const computation = useMemo(() => {
    if (model.kind === 'qualitative') return null
    let ratio = 1
    let hasInvalid = false
    for (const factor of model.factors) {
      const raw = values[factor.id]
      if (raw === undefined || raw === '') continue
      const parsed = parseFactorInput(raw)
      if (parsed === null) {
        hasInvalid = true
        continue
      }
      ratio *= Math.pow(parsed, factor.exponent)
    }
    return { ratio, hasInvalid }
  }, [model, values])

  if (model.kind === 'qualitative') {
    return (
      <div className="mt-3 rounded-lg border border-subtle bg-elevated p-3 text-sm text-secondary">
        <p className="font-medium text-primary">{ui.whatIfQualitativeTitle}</p>
        <p className="mt-1">
          <RichText text={t(model.note, lang)} />
        </p>
      </div>
    )
  }

  const setFactorValue = (factorId: string, next: string) => {
    setValues((prev) => ({ ...prev, [factorId]: next }))
    setPulseKey((k) => k + 1)
  }

  const handleReset = () => {
    setValues({})
    setPulseKey((k) => k + 1)
  }

  const targetSym = lang === 'az' && model.targetSymbolAz ? model.targetSymbolAz : model.targetSymbol
  const ratio = computation?.ratio ?? 1
  const isUnchanged = Math.abs(ratio - 1) < 1e-6
  const isIncrease = ratio > 1 + 1e-6
  const isDecrease = ratio < 1 - 1e-6
  const hasAnyChange = Object.values(values).some((v) => v !== '' && v !== '1')

  const badgeTone = isIncrease
    ? 'border-positive/35 bg-positive-container text-positive-on-container'
    : isDecrease
      ? 'border-negative/35 bg-negative-container text-negative-on-container'
      : 'border-subtle bg-surface text-secondary'

  return (
    <div className="mt-3 rounded-lg border border-subtle bg-elevated p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold text-primary">{ui.whatIfTitle}</p>
        {hasAnyChange ? (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-subtle bg-surface px-3 text-xs font-medium text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{ui.whatIfReset}</span>
          </button>
        ) : null}
      </div>

      {model.constantNote ? (
        <p className="mt-1 text-xs text-muted">
          <RichText text={t(model.constantNote, lang)} />
        </p>
      ) : null}

      <div className="mt-3 space-y-3">
        {model.factors.map((factor) => {
          const inputId = `${baseId}-${factor.id}`
          const raw = values[factor.id] ?? '1'
          const parsed = parseFactorInput(raw)
          const sym = getFactorSymbol(factor, lang)
          const invalid = raw !== '' && parsed === null

          return (
            <div key={factor.id} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <label htmlFor={inputId} className="inline-flex items-center gap-1.5 text-primary">
                  <span className="font-medium">
                    <KaTeXFormula latex={sym} />
                  </span>
                  <span className="text-secondary">{t(factor.name, lang)}</span>
                  <span className="rounded border border-subtle bg-surface px-1.5 py-0.5 font-mono text-xs font-medium text-secondary tabular-nums">
                    {formatExponent(factor.exponent)}
                  </span>
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {PRESETS.map((preset) => {
                  const active = parsed !== null && Math.abs(parsed - preset) < 1e-6
                  const label = `${formatLocalizedNumber(preset, lang, 1)}×`
                  return (
                    <button
                      key={preset}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFactorValue(factor.id, active ? '1' : String(preset))}
                      className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border px-2.5 text-xs font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                        active
                          ? 'border-accent bg-accent-container text-accent-on-container'
                          : 'border-subtle bg-surface text-secondary hover:bg-surface-hover hover:text-primary'
                      }`}
                    >
                      {label}
                    </button>
                  )
                })}
                <input
                  id={inputId}
                  name={inputId}
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  spellCheck={false}
                  value={raw}
                  onChange={(e) => setFactorValue(factor.id, e.target.value)}
                  aria-label={`${t(factor.name, lang)} — ${ui.whatIfCustom}`}
                  aria-invalid={invalid || undefined}
                  placeholder="1"
                  className={`min-h-11 w-20 rounded-lg border bg-surface px-2.5 text-center text-sm text-primary tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                    invalid ? 'border-negative' : 'border-strong'
                  }`}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Итоговое изменение */}
      <div
        key={pulseKey}
        aria-live="polite"
        className={`calc-result-pulse mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-sm ${badgeTone}`}
      >
        <span className="inline-flex items-center gap-1.5 font-medium">
          {isIncrease ? <ArrowUp className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
          {isDecrease ? <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
          {isUnchanged ? <Equal className="h-4 w-4 shrink-0" aria-hidden="true" /> : null}
          <KaTeXFormula latex={targetSym} />
          <span className="text-xs opacity-90">({t(model.targetName, lang)})</span>
        </span>
        <span className="font-semibold tabular-nums">
          {computation?.hasInvalid ? (
            ui.whatIfInvalid
          ) : isUnchanged ? (
            `${ui.whatIfUnchanged} (×1)`
          ) : isIncrease ? (
            `${ui.whatIfIncrease} ×${formatFactorRatio(ratio, lang)}`
          ) : (
            `${ui.whatIfDecrease} ÷${formatFactorRatio(1 / ratio, lang)} (×${formatLocalizedNumber(ratio, lang, 2)})`
          )}
        </span>
      </div>
    </div>
  )
}
