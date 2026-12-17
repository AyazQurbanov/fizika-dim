import {
  Check,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
} from 'lucide-react'
import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import { ALL_FORMULAS } from '../data/formulas/index.ts'
import { UI_TEXT } from '../data/i18n.ts'
import { SECTION_MAP, SECTIONS, SUBSECTION_MAP } from '../data/sections.ts'
import type { FormulaItem, Language, SectionId } from '../types.ts'
import { getDerivedLatex, getFormulaLatex, t } from '../utils/formulaText.ts'
import { KaTeXFormula } from './KaTeXFormula.tsx'
import { RichText } from './RichText.tsx'

type DeckChoice = 'all' | 'favorites' | SectionId

interface FlashcardsModeProps {
  readonly lang: Language
  readonly favorites: ReadonlySet<string>
  readonly learned: ReadonlySet<string>
  readonly shortcutsPaused: boolean
  readonly onSetLearned: (id: string, value: boolean) => void
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

function shuffleIds(items: readonly FormulaItem[]): string[] {
  const arr = items.map((item) => item.id)
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = arr[i]!
    arr[i] = arr[j]!
    arr[j] = tmp
  }
  return arr
}

export default function FlashcardsMode({
  lang,
  favorites,
  learned,
  shortcutsPaused,
  onSetLearned,
}: FlashcardsModeProps) {
  const ui = UI_TEXT[lang]
  const selectId = useId()
  const [deck, setDeck] = useState<DeckChoice>('all')
  const [onlyUnlearned, setOnlyUnlearned] = useState(false)
  const [customOrder, setCustomOrder] = useState<readonly string[] | null>(null)
  const [index, setIndex] = useState(0)
  const [flipped, setFlipped] = useState(false)

  const cards = useMemo(() => {
    const filtered = ALL_FORMULAS.filter((item) => {
      if (deck === 'favorites' && !favorites.has(item.id)) return false
      if (deck !== 'all' && deck !== 'favorites' && item.section !== deck) return false
      if (onlyUnlearned && learned.has(item.id)) return false
      return true
    })
    if (!customOrder) return filtered
    const rank = new Map(customOrder.map((id, i) => [id, i]))
    return [...filtered].sort((a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999))
  }, [deck, favorites, learned, onlyUnlearned, customOrder])

  const safeIndex = cards.length === 0 ? 0 : Math.min(index, cards.length - 1)
  const current = cards[safeIndex]

  const goPrev = useCallback(() => {
    if (cards.length <= 1) return
    setFlipped(false)
    setIndex((prev) => (prev - 1 + cards.length) % cards.length)
  }, [cards.length])

  const goNext = useCallback(() => {
    if (cards.length <= 1) return
    setFlipped(false)
    setIndex((prev) => (prev + 1) % cards.length)
  }, [cards.length])

  useEffect(() => {
    if (shortcutsPaused || cards.length === 0) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (isTypingTarget(e.target) || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault()
        setFlipped((prev) => !prev)
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        goNext()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goPrev()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [shortcutsPaused, cards.length, goNext, goPrev])

  const handleDeckChange = (nextDeck: DeckChoice) => {
    setDeck(nextDeck)
    setCustomOrder(null)
    setIndex(0)
    setFlipped(false)
  }

  const handleShuffle = () => {
    setCustomOrder(shuffleIds(cards))
    setIndex(0)
    setFlipped(false)
  }

  const handleAnswer = (known: boolean) => {
    if (!current) return
    onSetLearned(current.id, known)
    setFlipped(false)
    if (!onlyUnlearned || !known) {
      setIndex((prev) => (cards.length > 0 ? (prev + 1) % cards.length : 0))
    }
  }

  const sec = current ? SECTION_MAP.get(current.section) : undefined
  const sub = current ? SUBSECTION_MAP.get(current.subsection) : undefined
  const isKnown = current ? learned.has(current.id) : false

  return (
    <section className="mx-auto max-w-3xl">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-primary">{ui.flashTitle}</h1>
          <p className="mt-1 text-sm text-muted">{ui.flashShortcuts}</p>
        </div>
        {cards.length > 0 ? (
          <p className="text-sm font-semibold text-primary tabular-nums" aria-live="polite">
            {ui.flashCardOf(safeIndex + 1, cards.length)}
          </p>
        ) : null}
      </div>

      {/* Настройки колоды */}
      <div className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-subtle bg-surface p-3">
        <label htmlFor={selectId} className="sr-only">
          {ui.flashDeckLabel}
        </label>
        <select
          id={selectId}
          name="flashcard-deck"
          value={deck}
          onChange={(e) => handleDeckChange(e.target.value as DeckChoice)}
          className="min-h-11 flex-1 rounded-lg border border-strong bg-elevated px-3 text-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:max-w-xs"
        >
          <option value="all">{ui.flashDeckAll}</option>
          <option value="favorites">
            {ui.flashDeckFavorites} ({favorites.size})
          </option>
          {SECTIONS.map((s) => (
            <option key={s.id} value={s.id}>
              {t(s.shortTitle, lang)}
            </option>
          ))}
        </select>

        <button
          type="button"
          aria-pressed={onlyUnlearned}
          onClick={() => {
            setOnlyUnlearned((prev) => !prev)
            setIndex(0)
            setFlipped(false)
          }}
          className={`inline-flex min-h-11 cursor-pointer items-center rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
            onlyUnlearned
              ? 'border-accent bg-accent-container text-accent-on-container'
              : 'border-subtle bg-elevated text-secondary hover:bg-surface-hover hover:text-primary'
          }`}
        >
          {ui.flashDeckUnlearned}
        </button>

        <button
          type="button"
          onClick={handleShuffle}
          disabled={cards.length < 2}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-subtle bg-elevated px-3 text-xs font-medium text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Shuffle className="h-4 w-4" aria-hidden="true" />
          <span>{ui.flashShuffle}</span>
        </button>
      </div>

      {/* Карточка */}
      {!current ? (
        <div className="mt-6 rounded-xl border border-subtle bg-surface px-6 py-14 text-center">
          <p className="text-base font-semibold text-primary">{ui.flashEmptyTitle}</p>
          <p className="mt-1.5 text-sm text-muted">{ui.flashEmptyBody}</p>
        </div>
      ) : (
        <div className="mt-6">
          <div className="flashcard-scene">
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              aria-pressed={flipped}
              aria-label={flipped ? ui.flashHide : ui.flashReveal}
              className="block w-full cursor-pointer rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-canvas"
            >
              <div className="flashcard-inner" data-flipped={flipped ? 'true' : 'false'}>
                {/* Лицевая сторона */}
                <div className="flashcard-face flashcard-front flex flex-col justify-between rounded-2xl border border-strong bg-surface p-6 shadow-lg sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                    <span>
                      {sec ? t(sec.shortTitle, lang) : ''}
                      {sub ? ` / ${t(sub.title, lang)}` : ''}
                    </span>
                    <span className="rounded-md border border-subtle bg-elevated px-2 py-0.5 text-secondary">
                      {current.level === 'profile' ? ui.levelProfile : ui.levelBase}
                    </span>
                  </div>

                  <div className="my-auto py-8 text-center">
                    <h2 className="text-xl font-semibold text-primary sm:text-2xl">
                      {t(current.title, lang)}
                    </h2>
                    <p className="mt-4 text-xs text-muted">{ui.flashFlipHint}</p>
                  </div>

                  <div className="flex items-center justify-center">
                    <span className="inline-flex min-h-11 items-center rounded-lg border border-subtle bg-elevated px-4 text-xs font-medium text-accent">
                      {ui.flashReveal}
                    </span>
                  </div>
                </div>

                {/* Оборотная сторона */}
                <div
                  className={`flashcard-face flashcard-back flex flex-col justify-between overflow-y-auto rounded-2xl border-2 bg-surface p-6 shadow-lg sm:p-8 ${
                    isKnown ? 'border-positive/70' : 'border-accent'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-primary">{t(current.title, lang)}</p>
                    {current.siUnitResult ? (
                      <span className="rounded-md border border-subtle bg-elevated px-2.5 py-1 text-xs font-medium text-secondary">
                        {ui.flashUnitLabel}: <strong className="text-primary">{t(current.siUnitResult, lang)}</strong>
                      </span>
                    ) : null}
                  </div>

                  <div className="my-4 min-w-0 rounded-xl border border-subtle bg-elevated px-4 py-5 text-primary">
                    <KaTeXFormula latex={getFormulaLatex(current, lang)} displayMode center />
                  </div>

                  {current.derived.length > 0 ? (
                    <div className="flex flex-wrap justify-center gap-2 text-xs text-secondary">
                      {current.derived.slice(0, 3).map((d, idx) => (
                        <span
                          key={`${current.id}-fd-${idx}`}
                          className="rounded-md border border-subtle bg-canvas px-2 py-1"
                        >
                          <KaTeXFormula latex={getDerivedLatex(d, lang)} />
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <p className="mt-4 text-xs leading-relaxed text-secondary">
                    <RichText text={t(current.conditions, lang)} />
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Кнопки управления */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={goPrev}
              disabled={cards.length < 2}
              aria-label={ui.flashPrev}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-surface text-primary transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex flex-1 flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleAnswer(false)}
                className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-warning/45 bg-warning-container px-4 text-sm font-semibold text-warning-on-container transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:max-w-[190px]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{ui.flashRepeat}</span>
              </button>

              <button
                type="button"
                onClick={() => handleAnswer(true)}
                className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-positive/50 bg-positive-container px-4 text-sm font-semibold text-positive-on-container transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:max-w-[190px]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>{ui.flashKnow}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={cards.length < 2}
              aria-label={ui.flashNext}
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-surface text-primary transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
