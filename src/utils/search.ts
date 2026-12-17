import type { FormulaItem, SubsectionMeta } from '../types.ts'

const DIACRITIC_MAP: Readonly<Record<string, string>> = {
  ə: 'e',
  Ə: 'e',
  ğ: 'g',
  Ğ: 'g',
  ı: 'i',
  İ: 'i',
  I: 'i',
  ö: 'o',
  Ö: 'o',
  ş: 's',
  Ş: 's',
  ü: 'u',
  Ü: 'u',
  ç: 'c',
  Ç: 'c',
  ё: 'е',
  Ё: 'е',
}

const NORMALIZE_RE = /[əƏğĞıİIöÖşŞüÜçÇёЁ]/g
const LATEX_CMD_RE = /\\(text|mathrm|mathcal|vec|frac|sqrt|Delta|cdot|times|left|right|sin|cos|tan|tg|alpha|beta|gamma|lambda|mu|nu|omega|pi|rho|sigma|varphi|phi|varepsilon|eta|Gamma|Phi)\b/g
const STRIP_PUNCT_RE = /[{}\\^_(),.;:[\]|=+/*-]+/g
const SPACE_RE = /\s+/g

export function normalizeQuery(input: string): string {
  return input
    .replace(NORMALIZE_RE, (ch) => DIACRITIC_MAP[ch] ?? ch)
    .toLowerCase()
    .replace(LATEX_CMD_RE, ' $1 ')
    .replace(STRIP_PUNCT_RE, ' ')
    .replace(SPACE_RE, ' ')
    .trim()
}

export interface IndexedFormula {
  readonly formula: FormulaItem
  readonly titleRu: string
  readonly titleAz: string
  readonly tags: string
  readonly plain: string
  readonly compactPlain: string
  readonly subsection: string
  readonly allText: string
}

export function buildSearchIndex(
  formulas: readonly FormulaItem[],
  subsectionMap: ReadonlyMap<string, SubsectionMeta>,
): IndexedFormula[] {
  return formulas.map((formula) => {
    const titleRu = normalizeQuery(formula.title.ru)
    const titleAz = normalizeQuery(formula.title.az)
    const tags = normalizeQuery(formula.tags.join(' '))
    const plain = normalizeQuery(
      `${formula.plainText} ${formula.plainTextAz ?? ''} ${formula.derived.map((d) => d.latex).join(' ')}`,
    )
    const compactPlain = plain.replace(SPACE_RE, '')
    const sub = subsectionMap.get(formula.subsection)
    const subsection = sub ? normalizeQuery(`${sub.title.ru} ${sub.title.az}`) : ''
    const vars = normalizeQuery(
      formula.variables.map((v) => `${v.symbol} ${v.name.ru} ${v.name.az}`).join(' '),
    )
    return {
      formula,
      titleRu,
      titleAz,
      tags,
      plain,
      compactPlain,
      subsection,
      allText: `${titleRu} ${titleAz} ${tags} ${plain} ${subsection} ${vars}`,
    }
  })
}

function isSubsequence(needle: string, haystack: string): boolean {
  if (needle.length < 3 || needle.length > haystack.length) return false
  let i = 0
  for (let j = 0; j < haystack.length && i < needle.length; j += 1) {
    if (haystack[j] === needle[i]) i += 1
  }
  return i === needle.length
}

export function searchFormulas(
  index: readonly IndexedFormula[],
  rawQuery: string,
  limit = 40,
): FormulaItem[] {
  const normalized = normalizeQuery(rawQuery)
  if (!normalized) return []
  const tokens = normalized.split(' ').filter(Boolean)
  const compactQuery = tokens.join('')

  const scored: { formula: FormulaItem; score: number }[] = []

  for (const entry of index) {
    let score = 0
    let matchedAll = true

    if (entry.titleRu === normalized || entry.titleAz === normalized) {
      score += 120
    } else if (entry.titleRu.includes(normalized) || entry.titleAz.includes(normalized)) {
      score += 80
    } else if (entry.compactPlain.includes(compactQuery) && compactQuery.length >= 2) {
      score += 65
    }

    for (const token of tokens) {
      if (entry.titleRu.includes(token) || entry.titleAz.includes(token)) {
        score += 32
      } else if (entry.tags.includes(token)) {
        score += 24
      } else if (entry.plain.includes(token) || (token.length >= 2 && entry.compactPlain.includes(token))) {
        score += 20
      } else if (entry.subsection.includes(token)) {
        score += 14
      } else if (entry.allText.includes(token)) {
        score += 8
      } else if (
        token.length >= 4 &&
        (isSubsequence(token, entry.titleRu) || isSubsequence(token, entry.titleAz))
      ) {
        score += 4
      } else {
        matchedAll = false
        break
      }
    }

    if (matchedAll && score > 0) {
      scored.push({ formula: entry.formula, score })
    }
  }

  scored.sort((a, b) => b.score - a.score)
  return scored.slice(0, limit).map((item) => item.formula)
}
