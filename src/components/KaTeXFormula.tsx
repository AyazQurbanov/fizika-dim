import katex from 'katex'
import { memo, useEffect, useMemo, useRef, useState } from 'react'

interface KaTeXFormulaProps {
  readonly latex: string
  readonly displayMode?: boolean
  readonly className?: string
  readonly center?: boolean
}

function strictHandler(errorCode: string, errorMsg: string): 'ignore' | 'warn' {
  // Подавляем предупреждения о кириллице и букве ə/Ə внутри \text{...}
  if (errorCode === 'unicodeTextInMathMode') return 'ignore'
  if (
    (errorCode === 'unknownSymbol' || errorCode === 'symbolNotInFont') &&
    (errorMsg.includes('ə') || errorMsg.includes('Ə'))
  ) {
    return 'ignore'
  }
  return 'warn'
}

function splitDisplayEquations(latex: string): string[] {
  if (!latex.includes('\\qquad')) return [latex]
  const parts: string[] = []
  let depth = 0
  let start = 0
  let i = 0

  while (i < latex.length) {
    const ch = latex[i]
    if (ch === '\\' && i + 1 < latex.length) {
      if (depth === 0 && latex.startsWith('\\qquad', i)) {
        const nextChar = latex[i + 6]
        if (!nextChar || !/[a-zA-Z]/.test(nextChar)) {
          const piece = latex.slice(start, i).replace(/[,;]\s*$/, '').trim()
          if (piece) parts.push(piece)
          i += 6
          while (i < latex.length && latex[i] === ' ') i += 1
          start = i
          continue
        }
      }
      i += 2
      continue
    }
    if (ch === '{') depth += 1
    else if (ch === '}' && depth > 0) depth -= 1
    i += 1
  }

  const tail = latex.slice(start).trim()
  if (tail) parts.push(tail)
  return parts.length > 0 ? parts : [latex]
}

function renderLatex(tex: string, displayMode: boolean): { ok: true; html: string } | { ok: false; raw: string } {
  try {
    const html = katex.renderToString(tex, {
      displayMode,
      throwOnError: true,
      strict: strictHandler,
      output: 'htmlAndMathml',
    })
    return { ok: true, html }
  } catch {
    return { ok: false, raw: tex }
  }
}

const ScrollableEquation = memo(function ScrollableEquation({
  html,
  center,
}: {
  readonly html: string
  readonly center: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [overflowRight, setOverflowRight] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      setOverflowRight(el.scrollWidth - el.clientWidth - el.scrollLeft > 3)
    }
    update()
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null
    ro?.observe(el)
    el.addEventListener('scroll', update, { passive: true })
    return () => {
      ro?.disconnect()
      el.removeEventListener('scroll', update)
    }
  }, [html])

  return (
    <div
      className="formula-scroll-wrap relative min-w-0 max-w-full"
      data-overflow-right={overflowRight ? 'true' : undefined}
    >
      <div
        ref={ref}
        className={`formula-scroll ${center ? 'formula-scroll-center' : ''}`}
        translate="no"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  )
})

export const KaTeXFormula = memo(function KaTeXFormula({
  latex,
  displayMode = false,
  className = '',
  center = false,
}: KaTeXFormulaProps) {
  const rendered = useMemo(() => {
    if (!displayMode) return [renderLatex(latex, false)]
    return splitDisplayEquations(latex).map((part) => renderLatex(part, true))
  }, [latex, displayMode])

  if (!displayMode) {
    const first = rendered[0]!
    if (!first.ok) {
      return (
        <code
          className={`inline-block rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-negative ${className}`}
          title="LaTeX parse fallback"
        >
          {first.raw}
        </code>
      )
    }
    return (
      <span
        className={className}
        translate="no"
        dangerouslySetInnerHTML={{ __html: first.html }}
      />
    )
  }

  return (
    <div
      className={`flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2 ${
        center ? 'justify-center' : 'justify-start'
      } ${className}`}
    >
      {rendered.map((item, idx) =>
        item.ok ? (
          <ScrollableEquation key={idx} html={item.html} center={center} />
        ) : (
          <code
            key={idx}
            className="inline-block rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-negative"
            title="LaTeX parse fallback"
          >
            {item.raw}
          </code>
        ),
      )}
    </div>
  )
})
