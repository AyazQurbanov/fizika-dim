import type {
  DerivedFormula,
  FormulaItem,
  FormulaVariable,
  Language,
  LocalizedText,
  ProportionFactor,
} from '../types.ts'

export function t(text: LocalizedText, lang: Language): string {
  return lang === 'az' ? text.az : text.ru
}

export function getFormulaLatex(formula: FormulaItem, lang: Language): string {
  return lang === 'az' && formula.latexAz ? formula.latexAz : formula.latex
}

export function getFormulaPlain(formula: FormulaItem, lang: Language): string {
  return lang === 'az' && formula.plainTextAz ? formula.plainTextAz : formula.plainText
}

export function getDerivedLatex(derived: DerivedFormula, lang: Language): string {
  return lang === 'az' && derived.latexAz ? derived.latexAz : derived.latex
}

export function getVarSymbol(variable: FormulaVariable, lang: Language): string {
  return lang === 'az' && variable.symbolAz ? variable.symbolAz : variable.symbol
}

export function getFactorSymbol(factor: ProportionFactor, lang: Language): string {
  return lang === 'az' && factor.symbolAz ? factor.symbolAz : factor.symbol
}

export function formatLocalizedNumber(value: number, lang: Language, maxDigits = 2): string {
  const locale = lang === 'az' ? 'az-Latn-AZ' : 'ru-RU'
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: maxDigits,
    minimumFractionDigits: 0,
  }).format(value)
}

const KNOWN_RADICALS: readonly { readonly value: number; readonly label: string }[] = [
  { value: Math.SQRT2, label: '√2' },
  { value: Math.sqrt(3), label: '√3' },
  { value: Math.sqrt(5), label: '√5' },
  { value: Math.sqrt(6), label: '√6' },
  { value: Math.sqrt(10), label: '√10' },
  { value: 2 * Math.SQRT2, label: '2√2' },
  { value: 2 * Math.sqrt(3), label: '2√3' },
]

export function formatFactorRatio(ratio: number, lang: Language): string {
  for (const item of KNOWN_RADICALS) {
    if (Math.abs(ratio - item.value) < 1e-4) {
      return `${item.label} (≈\u00A0${formatLocalizedNumber(ratio, lang, 2)})`
    }
  }
  const rounded = Math.round(ratio)
  if (Math.abs(ratio - rounded) < 1e-6) {
    return formatLocalizedNumber(rounded, lang, 0)
  }
  return formatLocalizedNumber(ratio, lang, 2)
}
