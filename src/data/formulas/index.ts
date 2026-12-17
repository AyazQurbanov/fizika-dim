import type { FormulaItem, SectionId } from '../../types.ts'
import { ELECTRODYNAMICS_FORMULAS } from './electrodynamics.ts'
import { MECHANICS_FORMULAS } from './mechanics.ts'
import { OPTICS_FORMULAS } from './optics.ts'
import { QUANTUM_FORMULAS } from './quantum.ts'
import { THERMODYNAMICS_FORMULAS } from './thermodynamics.ts'

export const FORMULAS_BY_SECTION: Readonly<Record<SectionId, readonly FormulaItem[]>> = {
  mechanics: MECHANICS_FORMULAS,
  thermodynamics: THERMODYNAMICS_FORMULAS,
  electrodynamics: ELECTRODYNAMICS_FORMULAS,
  optics: OPTICS_FORMULAS,
  quantum: QUANTUM_FORMULAS,
}

export const ALL_FORMULAS: readonly FormulaItem[] = [
  ...MECHANICS_FORMULAS,
  ...THERMODYNAMICS_FORMULAS,
  ...ELECTRODYNAMICS_FORMULAS,
  ...OPTICS_FORMULAS,
  ...QUANTUM_FORMULAS,
]

export const FORMULA_MAP: ReadonlyMap<string, FormulaItem> = new Map(
  ALL_FORMULAS.map((formula) => [formula.id, formula]),
)

export const SECTION_COUNTS: Readonly<Record<SectionId, number>> = {
  mechanics: MECHANICS_FORMULAS.length,
  thermodynamics: THERMODYNAMICS_FORMULAS.length,
  electrodynamics: ELECTRODYNAMICS_FORMULAS.length,
  optics: OPTICS_FORMULAS.length,
  quantum: QUANTUM_FORMULAS.length,
}

export const TOTAL_FORMULA_COUNT = ALL_FORMULAS.length
