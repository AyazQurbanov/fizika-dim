import { Fragment, memo } from 'react'

interface RichTextProps {
  readonly text: string
}

// Преобразует ASCII-индексы вида E_k, t_общ, F_тр.п, E_k_max, k_B в семантический <sub>
const SUB_RE =
  /([A-Za-zА-Яа-яЁёəƏçğışöüÇĞİŞÖÜΔλμνρσφωηεΓΦ])_([A-Za-zА-Яа-яЁёəƏçğışöüÇĞİŞÖÜ0-9]+(?:[._][A-Za-zА-Яа-яЁёəƏçğışöüÇĞİŞÖÜ0-9]+)?)/g

export const RichText = memo(function RichText({ text }: RichTextProps) {
  if (!text.includes('_')) return text

  const parts: React.ReactNode[] = []
  let lastIndex = 0

  for (const match of text.matchAll(SUB_RE)) {
    const start = match.index
    if (start > lastIndex) {
      parts.push(text.slice(lastIndex, start))
    }
    const base = match[1]!
    const sub = match[2]!.replace(/_/g, ',\u2009')
    parts.push(
      <Fragment key={start}>
        {base}
        <sub className="text-[0.76em] leading-none">{sub}</sub>
      </Fragment>,
    )
    lastIndex = start + match[0].length
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  return parts
})
