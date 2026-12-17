export type Language = 'ru' | 'az'

export type Theme = 'dark' | 'light'

export interface LocalizedText {
  readonly ru: string
  readonly az: string
}

export const SECTION_IDS = [
  'mechanics',
  'thermodynamics',
  'electrodynamics',
  'optics',
  'quantum',
] as const

export type SectionId = (typeof SECTION_IDS)[number]

export type AppView =
  | SectionId
  | 'favorites'
  | 'reference'
  | 'flashcards'

export type ReferenceTab = 'constants' | 'si' | 'graphs'

export type FormulaLevel = 'base' | 'profile'

export type QuantityKind = 'scalar' | 'vector'

export type DependenceKind =
  | 'direct'
  | 'inverse'
  | 'quadratic'
  | 'inverse-square'
  | 'sqrt'
  | 'linear-offset'
  | 'combined'
  | 'conservation'

export type DiagramId =
  | 'inclined-plane'
  | 'projectile'
  | 'circular-motion'
  | 'isoprocesses'
  | 'resistors-circuit'
  | 'capacitors-circuit'
  | 'magnetic-force'
  | 'thin-lens'
  | 'oscillation-phases'

export interface FormulaVariable {
  readonly symbol: string
  readonly symbolAz?: string
  readonly name: LocalizedText
  readonly unit: LocalizedText
  readonly kind: QuantityKind
}

export interface DerivedFormula {
  readonly latex: string
  readonly latexAz?: string
  readonly label?: LocalizedText
}

export interface ProportionFactor {
  readonly id: string
  readonly symbol: string
  readonly symbolAz?: string
  readonly name: LocalizedText
  readonly exponent: number
}

export type ProportionModel =
  | {
      readonly kind: 'power'
      readonly targetSymbol: string
      readonly targetSymbolAz?: string
      readonly targetName: LocalizedText
      readonly factors: readonly ProportionFactor[]
      readonly constantNote?: LocalizedText
    }
  | {
      readonly kind: 'qualitative'
      readonly note: LocalizedText
    }

export interface FormulaItem {
  readonly id: string
  readonly section: SectionId
  readonly subsection: string
  readonly title: LocalizedText
  readonly latex: string
  readonly latexAz?: string
  readonly plainText: string
  readonly plainTextAz?: string
  readonly derived: readonly DerivedFormula[]
  readonly variables: readonly FormulaVariable[]
  readonly conditions: LocalizedText
  readonly dependence: {
    readonly kind: DependenceKind
    readonly summary: LocalizedText
  }
  readonly level: FormulaLevel
  readonly tags: readonly string[]
  readonly proportion: ProportionModel
  readonly diagramId?: DiagramId
  readonly siUnitResult?: LocalizedText
}

export interface SubsectionMeta {
  readonly id: string
  readonly section: SectionId
  readonly title: LocalizedText
}

export interface SectionMeta {
  readonly id: SectionId
  readonly title: LocalizedText
  readonly shortTitle: LocalizedText
  readonly subsections: readonly SubsectionMeta[]
}

export interface PhysicalConstant {
  readonly id: string
  readonly symbol: string
  readonly name: LocalizedText
  readonly dimValue: string
  readonly dimUnit: LocalizedText
  readonly exactValue: string
  readonly exactUnit: LocalizedText
  readonly note?: LocalizedText
}

export interface SiPrefix {
  readonly symbol: LocalizedText
  readonly name: LocalizedText
  readonly factorLatex: string
  readonly multiplier: string
  readonly example: LocalizedText
}

export interface UnitConversion {
  readonly id: string
  readonly category: LocalizedText
  readonly fromLatex: string
  readonly fromLatexAz?: string
  readonly toLatex: string
  readonly toLatexAz?: string
  readonly rule: LocalizedText
  readonly reverseRule: LocalizedText
}

export type GraphSketchKind =
  | 'area-vt'
  | 'area-fx'
  | 'area-pv'
  | 'area-it'
  | 'area-at'
  | 'slope-xt'
  | 'slope-vt'
  | 'slope-qt'
  | 'slope-ui'
  | 'slope-phit'

export interface GraphRule {
  readonly id: string
  readonly type: 'area' | 'slope'
  readonly sketch: GraphSketchKind
  readonly axes: string
  readonly xAxis: string
  readonly yAxis: string
  readonly resultSymbol: string
  readonly resultName: LocalizedText
  readonly formulaLatex: string
  readonly formulaLatexAz?: string
  readonly note: LocalizedText
}

export interface PrintConfig {
  readonly scope: 'current' | 'favorites' | 'all'
  readonly columns: 2 | 3
}
