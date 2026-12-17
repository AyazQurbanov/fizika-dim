import {
  Atom,
  Bookmark,
  BookOpen,
  Compass,
  Eye,
  Flame,
  Layers,
  Printer,
  X,
  Zap,
} from 'lucide-react'
import { useEffect, useRef } from 'react'
import { SECTION_COUNTS, TOTAL_FORMULA_COUNT } from '../data/formulas/index.ts'
import { UI_TEXT } from '../data/i18n.ts'
import { SECTIONS } from '../data/sections.ts'
import type { AppView, Language, SectionId } from '../types.ts'
import { t } from '../utils/formulaText.ts'

interface SidebarProps {
  readonly lang: Language
  readonly activeView: AppView
  readonly learnedBySection: Readonly<Record<SectionId, number>>
  readonly totalLearned: number
  readonly favoritesCount: number
  readonly mobileOpen: boolean
  readonly onCloseMobile: () => void
  readonly onNavigate: (view: AppView) => void
  readonly onJumpSubsection: (section: SectionId, subId: string) => void
  readonly onOpenPrint: () => void
}

function SectionIcon({ id }: { readonly id: SectionId }) {
  const cls = 'h-4 w-4 shrink-0'
  switch (id) {
    case 'mechanics':
      return <Compass className={cls} aria-hidden="true" />
    case 'thermodynamics':
      return <Flame className={cls} aria-hidden="true" />
    case 'electrodynamics':
      return <Zap className={cls} aria-hidden="true" />
    case 'optics':
      return <Eye className={cls} aria-hidden="true" />
    case 'quantum':
      return <Atom className={cls} aria-hidden="true" />
  }
}

export function Sidebar({
  lang,
  activeView,
  learnedBySection,
  totalLearned,
  favoritesCount,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onJumpSubsection,
  onOpenPrint,
}: SidebarProps) {
  const ui = UI_TEXT[lang]
  const closeBtnRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!mobileOpen) return
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    return () => {
      document.body.style.overflow = prevOverflow
      previousFocusRef.current?.focus()
    }
  }, [mobileOpen])

  const totalPct = TOTAL_FORMULA_COUNT > 0 ? Math.round((totalLearned / TOTAL_FORMULA_COUNT) * 100) : 0

  const navBody = (
    <div className="flex h-full flex-col gap-5 overflow-y-auto overscroll-contain p-4">
      {/* Общий прогресс */}
      <div className="rounded-xl border border-subtle bg-elevated p-3">
        <div className="flex items-baseline justify-between gap-2 text-xs">
          <span className="font-medium text-secondary">{ui.totalProgress}</span>
          <span className="font-semibold text-primary tabular-nums">{totalPct}%</span>
        </div>
        <div
          className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface"
          role="progressbar"
          aria-valuenow={totalLearned}
          aria-valuemin={0}
          aria-valuemax={TOTAL_FORMULA_COUNT}
          aria-label={ui.totalProgress}
        >
          <div
            className="h-full rounded-full bg-positive transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${totalPct}%` }}
          />
        </div>
        <p className="mt-1.5 text-xs text-muted tabular-nums">
          {ui.learnedOf(totalLearned, TOTAL_FORMULA_COUNT)}
        </p>
      </div>

      {/* Разделы физики */}
      <div>
        <p className="px-2 text-xs font-medium text-muted">{ui.sectionsGroupLabel}</p>
        <ul className="mt-2 space-y-2">
          {SECTIONS.map((sec) => {
            const count = SECTION_COUNTS[sec.id]
            const learned = learnedBySection[sec.id]
            const pct = count > 0 ? Math.round((learned / count) * 100) : 0
            const isActive = activeView === sec.id

            return (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                    e.preventDefault()
                    onNavigate(sec.id)
                    onCloseMobile()
                  }}
                  className={`flex min-h-11 flex-col justify-center rounded-lg px-2.5 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                    isActive
                      ? 'bg-accent-container font-semibold text-accent-on-container'
                      : 'text-secondary hover:bg-surface-hover hover:text-primary'
                  }`}
                >
                  <span className="flex items-center justify-between gap-2">
                    <span className="flex min-w-0 items-center gap-2.5">
                      <SectionIcon id={sec.id} />
                      <span className="truncate">{t(sec.shortTitle, lang)}</span>
                    </span>
                    <span className="shrink-0 text-xs opacity-80 tabular-nums">
                      {learned}/{count}
                    </span>
                  </span>
                  <span className="mt-1.5 block h-1 w-full overflow-hidden rounded-full bg-subtle">
                    <span
                      className={`block h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none ${
                        isActive ? 'bg-accent' : 'bg-positive/80'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </span>
                </a>

                {isActive ? (
                  <ul className="mt-2 ml-4 space-y-2 border-l border-subtle pl-2.5">
                    {sec.subsections.map((sub) => (
                      <li key={sub.id}>
                        <a
                          href={`#sub-${sub.id}`}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                            e.preventDefault()
                            onJumpSubsection(sec.id, sub.id)
                            onCloseMobile()
                          }}
                          className="flex min-h-11 items-center rounded-md px-2 text-xs text-muted transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                        >
                          <span className="line-clamp-2">{t(sub.title, lang)}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            )
          })}
        </ul>
      </div>

      {/* Подготовка и инструменты */}
      <div>
        <p className="px-2 text-xs font-medium text-muted">{ui.toolsGroupLabel}</p>
        <ul className="mt-2 space-y-2">
          <li>
            <a
              href="#favorites"
              aria-current={activeView === 'favorites' ? 'page' : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                e.preventDefault()
                onNavigate('favorites')
                onCloseMobile()
              }}
              className={`flex min-h-11 items-center justify-between gap-2 rounded-lg px-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                activeView === 'favorites'
                  ? 'bg-accent-container font-semibold text-accent-on-container'
                  : 'text-secondary hover:bg-surface-hover hover:text-primary'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{ui.favorites}</span>
              </span>
              <span className="rounded-md bg-surface px-1.5 py-0.5 text-xs tabular-nums">
                {favoritesCount}
              </span>
            </a>
          </li>

          <li>
            <a
              href="#reference"
              aria-current={activeView === 'reference' ? 'page' : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                e.preventDefault()
                onNavigate('reference')
                onCloseMobile()
              }}
              className={`flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                activeView === 'reference'
                  ? 'bg-accent-container font-semibold text-accent-on-container'
                  : 'text-secondary hover:bg-surface-hover hover:text-primary'
              }`}
            >
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{ui.reference}</span>
            </a>
          </li>

          <li>
            <a
              href="#flashcards"
              aria-current={activeView === 'flashcards' ? 'page' : undefined}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                e.preventDefault()
                onNavigate('flashcards')
                onCloseMobile()
              }}
              className={`flex min-h-11 items-center gap-2.5 rounded-lg px-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
                activeView === 'flashcards'
                  ? 'bg-accent-container font-semibold text-accent-on-container'
                  : 'text-secondary hover:bg-surface-hover hover:text-primary'
              }`}
            >
              <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{ui.flashcards}</span>
            </a>
          </li>
        </ul>
      </div>

      {/* Печать */}
      <div className="mt-auto border-t border-subtle pt-3">
        <button
          type="button"
          onClick={() => {
            onCloseMobile()
            onOpenPrint()
          }}
          className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-strong bg-elevated px-3 text-sm font-medium text-primary transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{ui.printSheet}</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Десктопный сайдбар */}
      <aside
        aria-label={ui.navigation}
        className="no-print sticky top-14 hidden h-[calc(100svh-3.5rem)] w-[272px] shrink-0 border-r border-subtle bg-surface lg:block"
      >
        <nav className="h-full" aria-label={ui.navigation}>
          {navBody}
        </nav>
      </aside>

      {/* Мобильный drawer */}
      {mobileOpen ? (
        <div
          id="mobile-nav-drawer"
          className="no-print fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-nav-title"
        >
          <div
            className="fixed inset-0 bg-canvas/75 backdrop-blur-[2px]"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <div className="animate-drawer-in relative z-10 flex h-full w-[min(86vw,310px)] flex-col border-r border-subtle bg-surface shadow-xl">
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-subtle px-4">
              <span id="mobile-nav-title" className="text-sm font-semibold text-primary">
                {ui.navigation}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                aria-label={ui.closeMenu}
                onClick={onCloseMobile}
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-elevated text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="min-h-0 flex-1" aria-label={ui.navigation}>
              {navBody}
            </nav>
          </div>
        </div>
      ) : null}
    </>
  )
}
