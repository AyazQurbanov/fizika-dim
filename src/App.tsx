import {
  Bookmark,
  Check,
  Layers,
  Menu,
  Moon,
  Printer,
  Search,
  Sun,
} from 'lucide-react'
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { FormulaCard } from './components/FormulaCard.tsx'
import { Sidebar } from './components/Sidebar.tsx'
import {
  ALL_FORMULAS,
  FORMULA_MAP,
  FORMULAS_BY_SECTION,
} from './data/formulas/index.ts'
import { UI_TEXT } from './data/i18n.ts'
import { SECTION_MAP, SUBSECTION_MAP } from './data/sections.ts'
import type {
  AppView,
  FormulaItem,
  FormulaLevel,
  Language,
  PrintConfig,
  ReferenceTab,
  SectionId,
  Theme,
} from './types.ts'
import { SECTION_IDS } from './types.ts'
import { t } from './utils/formulaText.ts'
import {
  loadIdSet,
  loadLanguage,
  loadTheme,
  saveIdSet,
  saveLanguage,
  saveTheme,
  STORAGE_KEYS,
} from './utils/storage.ts'

const loadSearchModal = () => import('./components/SearchModal.tsx')
const loadFlashcardsMode = () => import('./components/FlashcardsMode.tsx')
const loadReferenceTables = () => import('./components/ReferenceTables.tsx')
const loadPrintModal = () => import('./components/PrintModal.tsx')
const loadPrintSheet = () => import('./components/PrintSheet.tsx')

const SearchModal = lazy(loadSearchModal)
const FlashcardsMode = lazy(loadFlashcardsMode)
const ReferenceTables = lazy(loadReferenceTables)
const PrintModal = lazy(loadPrintModal)
const PrintSheet = lazy(loadPrintSheet)

const SECTION_SET: ReadonlySet<string> = new Set(SECTION_IDS)

function isSectionId(value: string): value is SectionId {
  return SECTION_SET.has(value)
}

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable
}

interface ParsedRoute {
  readonly view: AppView
  readonly refTab?: ReferenceTab
  readonly targetFormulaId?: string
  readonly targetSubId?: string
}

function parseHash(rawHash: string): ParsedRoute {
  const hash = rawHash.replace(/^#/, '').trim()
  if (!hash) return { view: 'mechanics' }
  if (isSectionId(hash)) return { view: hash }
  if (hash === 'favorites') return { view: 'favorites' }
  if (hash === 'flashcards') return { view: 'flashcards' }
  if (hash === 'reference' || hash === 'reference-constants') {
    return { view: 'reference', refTab: 'constants' }
  }
  if (hash === 'reference-si') return { view: 'reference', refTab: 'si' }
  if (hash === 'reference-graphs') return { view: 'reference', refTab: 'graphs' }

  if (hash.startsWith('sub-')) {
    const subId = hash.slice(4)
    const sub = SUBSECTION_MAP.get(subId)
    if (sub) return { view: sub.section, targetSubId: subId }
  }

  const formula = FORMULA_MAP.get(hash)
  if (formula) return { view: formula.section, targetFormulaId: formula.id }

  return { view: 'mechanics' }
}

function setUrlHash(hash: string): void {
  const target = hash.startsWith('#') ? hash : `#${hash}`
  if (window.location.hash !== target) {
    window.history.pushState(null, '', target)
  }
}

export default function App() {
  const initialRoute = useMemo(() => parseHash(window.location.hash), [])

  const [theme, setTheme] = useState<Theme>(() => loadTheme())
  const [lang, setLang] = useState<Language>(() => loadLanguage())
  const [favorites, setFavorites] = useState<Set<string>>(() => loadIdSet(STORAGE_KEYS.favorites))
  const [learned, setLearned] = useState<Set<string>>(() => loadIdSet(STORAGE_KEYS.learned))

  const [activeView, setActiveView] = useState<AppView>(initialRoute.view)
  const [lastSection, setLastSection] = useState<SectionId>(
    isSectionId(initialRoute.view) ? initialRoute.view : 'mechanics',
  )
  const [refTab, setRefTab] = useState<ReferenceTab>(initialRoute.refTab ?? 'constants')

  const [levelFilter, setLevelFilter] = useState<'all' | FormulaLevel>('all')
  const [onlyUnlearned, setOnlyUnlearned] = useState(false)

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [printModalOpen, setPrintModalOpen] = useState(false)
  const [printConfig, setPrintConfig] = useState<PrintConfig | null>(null)

  const [targetedId, setTargetedId] = useState<string | null>(initialRoute.targetFormulaId ?? null)
  const [toast, setToast] = useState<string | null>(null)
  const toastTimerRef = useRef<number | null>(null)
  const printTriggeredRef = useRef(false)

  const ui = UI_TEXT[lang]

  const showToast = useCallback((message: string) => {
    setToast(message)
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null)
      toastTimerRef.current = null
    }, 2000)
  }, [])

  // Синхронизация темы с DOM и localStorage
  useEffect(() => {
    const isDark = theme === 'dark'
    document.documentElement.classList.toggle('dark', isDark)
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light'
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', isDark ? '#111316' : '#F4F6F8')
    saveTheme(theme)
  }, [theme])

  // Синхронизация языка с <html lang>, <title> и localStorage
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = UI_TEXT[lang].appTitle
    saveLanguage(lang)
  }, [lang])

  // Прокрутка к элементу по id
  const scrollToElement = useCallback((elementId: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(elementId)
      if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' })
    })
  }, [])

  // Начальный якорь при загрузке страницы
  useEffect(() => {
    if (initialRoute.targetFormulaId) {
      scrollToElement(initialRoute.targetFormulaId)
    } else if (initialRoute.targetSubId) {
      scrollToElement(`sub-${initialRoute.targetSubId}`)
    }
  }, [initialRoute, scrollToElement])

  // Синхронизация с кнопками Назад/Вперёд и ручным изменением хэша
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash(window.location.hash)
      setActiveView(parsed.view)
      if (isSectionId(parsed.view)) setLastSection(parsed.view)
      if (parsed.refTab) setRefTab(parsed.refTab)
      if (parsed.targetFormulaId) {
        setLevelFilter('all')
        setOnlyUnlearned(false)
        setTargetedId(parsed.targetFormulaId)
        scrollToElement(parsed.targetFormulaId)
      } else if (parsed.targetSubId) {
        setTargetedId(null)
        scrollToElement(`sub-${parsed.targetSubId}`)
      } else {
        setTargetedId(null)
        window.scrollTo({ top: 0, behavior: 'auto' })
      }
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [scrollToElement])

  // Глобальные горячие клавиши (/, Ctrl+K / Cmd+K, Esc)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPrintModalOpen(false)
        setMobileMenuOpen(false)
        setSearchOpen((prev) => !prev)
        return
      }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (isTypingTarget(e.target) || searchOpen || printModalOpen) return
        e.preventDefault()
        setMobileMenuOpen(false)
        setSearchOpen(true)
        return
      }
      if (e.key === 'Escape') {
        if (searchOpen) {
          setSearchOpen(false)
        } else if (printModalOpen) {
          setPrintModalOpen(false)
        } else if (mobileMenuOpen) {
          setMobileMenuOpen(false)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [searchOpen, printModalOpen, mobileMenuOpen])

  // Жизненный цикл печати шпаргалки
  useEffect(() => {
    if (!printConfig) {
      document.body.classList.remove('is-print-sheet-active')
      printTriggeredRef.current = false
      return
    }
    document.body.classList.add('is-print-sheet-active')
    const cleanup = () => {
      setPrintConfig(null)
      document.body.classList.remove('is-print-sheet-active')
      printTriggeredRef.current = false
    }
    window.addEventListener('afterprint', cleanup)
    return () => {
      window.removeEventListener('afterprint', cleanup)
      document.body.classList.remove('is-print-sheet-active')
    }
  }, [printConfig])

  const handlePrintReady = useCallback(() => {
    if (printTriggeredRef.current) return
    printTriggeredRef.current = true
    window.print()
  }, [])

  const handleNavigate = useCallback((view: AppView) => {
    setActiveView(view)
    setTargetedId(null)
    if (isSectionId(view)) {
      setLastSection(view)
      setUrlHash(view)
    } else if (view === 'reference') {
      setUrlHash('reference')
    } else {
      setUrlHash(view)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const handleJumpSubsection = useCallback(
    (section: SectionId, subId: string) => {
      setActiveView(section)
      setLastSection(section)
      setLevelFilter('all')
      setOnlyUnlearned(false)
      setTargetedId(null)
      setUrlHash(`sub-${subId}`)
      scrollToElement(`sub-${subId}`)
    },
    [scrollToElement],
  )

  const handleSelectFormula = useCallback(
    (formula: FormulaItem) => {
      setActiveView(formula.section)
      setLastSection(formula.section)
      setLevelFilter('all')
      setOnlyUnlearned(false)
      setTargetedId(formula.id)
      setUrlHash(formula.id)
      scrollToElement(formula.id)
    },
    [scrollToElement],
  )

  const handleChangeRefTab = useCallback((tab: ReferenceTab) => {
    setRefTab(tab)
    setUrlHash(`reference-${tab}`)
  }, [])

  const handleToggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      saveIdSet(STORAGE_KEYS.favorites, next)
      return next
    })
  }, [])

  const handleToggleLearned = useCallback((id: string) => {
    setLearned((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      saveIdSet(STORAGE_KEYS.learned, next)
      return next
    })
  }, [])

  const handleSetLearned = useCallback((id: string, value: boolean) => {
    setLearned((prev) => {
      const has = prev.has(id)
      if (has === value) return prev
      const next = new Set(prev)
      if (value) next.add(id)
      else next.delete(id)
      saveIdSet(STORAGE_KEYS.learned, next)
      return next
    })
  }, [])

  const handleCopy = useCallback(
    (text: string, kind: 'latex' | 'plain') => {
      const okMsg = kind === 'latex' ? UI_TEXT[lang].copiedLatex : UI_TEXT[lang].copiedPlain
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(okMsg))
          .catch(() => showToast(UI_TEXT[lang].copyFailed))
        return
      }
      try {
        const area = document.createElement('textarea')
        area.value = text
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        document.body.removeChild(area)
        showToast(okMsg)
      } catch {
        showToast(UI_TEXT[lang].copyFailed)
      }
    },
    [lang, showToast],
  )

  // Подсчёт выученных по разделам
  const { learnedBySection, totalLearned } = useMemo(() => {
    const counts: Record<SectionId, number> = {
      mechanics: 0,
      thermodynamics: 0,
      electrodynamics: 0,
      optics: 0,
      quantum: 0,
    }
    let total = 0
    for (const id of learned) {
      const item = FORMULA_MAP.get(id)
      if (item) {
        counts[item.section] += 1
        total += 1
      }
    }
    return { learnedBySection: counts, totalLearned: total }
  }, [learned])

  // Действительное число избранных (исключая устаревшие ID)
  const favoriteFormulas = useMemo(
    () => ALL_FORMULAS.filter((f) => favorites.has(f.id)),
    [favorites],
  )

  // Формулы для печати
  const printFormulas = useMemo(() => {
    if (!printConfig) return []
    if (printConfig.scope === 'all') return ALL_FORMULAS
    if (printConfig.scope === 'favorites') return favoriteFormulas
    return FORMULAS_BY_SECTION[lastSection]
  }, [printConfig, favoriteFormulas, lastSection])

  // Группировка активного раздела по подразделам
  const activeSectionMeta = isSectionId(activeView) ? SECTION_MAP.get(activeView) : undefined
  const activeSectionGroups = useMemo(() => {
    if (!activeSectionMeta) return []
    const items = FORMULAS_BY_SECTION[activeSectionMeta.id].filter((f) => {
      if (levelFilter !== 'all' && f.level !== levelFilter) return false
      if (onlyUnlearned && learned.has(f.id)) return false
      return true
    })
    return activeSectionMeta.subsections
      .map((sub) => ({
        sub,
        formulas: items.filter((f) => f.subsection === sub.id),
      }))
      .filter((group) => group.formulas.length > 0)
  }, [activeSectionMeta, levelFilter, onlyUnlearned, learned])

  const lastSectionMeta = SECTION_MAP.get(lastSection)!

  const suspenseFallback = (
    <div className="rounded-xl border border-subtle bg-surface px-6 py-12 text-center text-sm text-muted">
      {ui.loading}
    </div>
  )

  return (
    <>
      <div className="screen-only flex min-h-svh flex-col bg-canvas text-primary">
        {/* Skip link */}
        <a
          href="#main-content"
          className="no-print sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-accent-on"
        >
          {ui.skipToContent}
        </a>

        {/* Компактная шапка */}
        <header className="no-print sticky top-0 z-40 border-b border-subtle bg-surface/95 backdrop-blur-sm">
          <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-4 lg:px-6">
            {/* Левая часть: меню + бренд */}
            <div className="flex min-w-0 items-center gap-2">
              <button
                type="button"
                aria-label={ui.openMenu}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-elevated text-primary transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>

              <a
                href="#mechanics"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                  e.preventDefault()
                  handleNavigate('mechanics')
                }}
                className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <svg
                  viewBox="0 0 32 32"
                  className="block h-7 w-7 shrink-0"
                  aria-hidden="true"
                >
                  <rect width="32" height="32" rx="7" fill="var(--bg-surface-elevated)" stroke="var(--border-subtle)" strokeWidth="1.5" />
                  <ellipse cx="16" cy="16" rx="10" ry="4.2" transform="rotate(-32 16 16)" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
                  <ellipse cx="16" cy="16" rx="10" ry="4.2" transform="rotate(32 16 16)" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeOpacity="0.65" />
                  <circle cx="16" cy="16" r="2.2" fill="var(--text-primary)" />
                </svg>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold leading-tight text-primary">
                    {ui.brandShort}
                  </span>
                  <span className="hidden truncate text-[11px] leading-tight text-muted sm:block">
                    {ui.appSubtitle}
                  </span>
                </span>
              </a>
            </div>

            {/* Центр: кнопка поиска */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              onMouseEnter={() => { void loadSearchModal() }}
              onFocus={() => { void loadSearchModal() }}
              aria-label={ui.searchButton}
              className="hidden min-h-11 w-full max-w-md cursor-pointer items-center justify-between gap-2 rounded-lg border border-strong/75 bg-elevated px-3 text-sm text-muted transition-colors hover:border-accent hover:text-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:flex"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{ui.searchPlaceholder}</span>
              </span>
              <span className="hidden shrink-0 items-center gap-1 md:flex" translate="no">
                <kbd className="rounded border border-subtle bg-surface px-1.5 py-0.5 font-mono text-[11px] text-secondary">
                  Ctrl&nbsp;K
                </kbd>
                <kbd className="rounded border border-subtle bg-surface px-1.5 py-0.5 font-mono text-[11px] text-secondary">
                  /
                </kbd>
              </span>
            </button>

            {/* Правая часть: действия */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={ui.searchButton}
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-elevated text-primary transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:hidden"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#flashcards"
                aria-label={ui.flashcards}
                aria-current={activeView === 'flashcards' ? 'page' : undefined}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                  e.preventDefault()
                  handleNavigate('flashcards')
                }}
                className={`hidden min-h-11 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:inline-flex ${
                  activeView === 'flashcards'
                    ? 'border-accent bg-accent-container text-accent-on-container'
                    : 'border-subtle bg-elevated text-secondary hover:bg-surface-hover hover:text-primary'
                }`}
              >
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span className="hidden xl:inline">{ui.flashcards}</span>
              </a>

              <button
                type="button"
                onClick={() => setPrintModalOpen(true)}
                onMouseEnter={() => { void loadPrintModal(); void loadPrintSheet() }}
                onFocus={() => { void loadPrintModal(); void loadPrintSheet() }}
                aria-label={ui.printSheet}
                title={ui.printSheet}
                className="hidden min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-elevated text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:inline-flex"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
              </button>

              {/* Мобильный переключатель языка */}
              <button
                type="button"
                onClick={() => setLang((prev) => (prev === 'ru' ? 'az' : 'ru'))}
                aria-label={`${ui.langLabel}: ${lang.toUpperCase()}`}
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-elevated text-xs font-semibold text-primary transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:hidden"
                translate="no"
              >
                {lang === 'ru' ? 'AZ' : 'RU'}
              </button>

              {/* Десктопный переключатель языка (ровно 44px в высоту, как соседние кнопки) */}
              <div
                role="group"
                aria-label={ui.langLabel}
                className="hidden items-center gap-2 sm:flex"
                translate="no"
              >
                {(['ru', 'az'] as const).map((code) => {
                  const active = lang === code
                  return (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setLang(code)}
                      className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        active
                          ? 'border-accent bg-accent-container text-accent-on-container'
                          : 'border-subtle bg-elevated text-secondary hover:bg-surface-hover hover:text-primary'
                      }`}
                    >
                      {code.toUpperCase()}
                    </button>
                  )
                })}
              </div>

              {/* Переключатель темы */}
              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
                aria-label={theme === 'dark' ? ui.themeToLight : ui.themeToDark}
                aria-pressed={theme === 'dark'}
                title={theme === 'dark' ? ui.themeToLight : ui.themeToDark}
                className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-lg border border-subtle bg-elevated text-primary transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Moon className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Основная сетка: сайдбар + контент */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-1">
          <Sidebar
            lang={lang}
            activeView={activeView}
            learnedBySection={learnedBySection}
            totalLearned={totalLearned}
            favoritesCount={favoriteFormulas.length}
            mobileOpen={mobileMenuOpen}
            onCloseMobile={() => setMobileMenuOpen(false)}
            onNavigate={handleNavigate}
            onJumpSubsection={handleJumpSubsection}
            onOpenPrint={() => setPrintModalOpen(true)}
          />

          <main
            id="main-content"
            className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8"
          >
            <div className="mx-auto max-w-6xl min-w-0">
              {/* Раздел физики */}
              {activeSectionMeta ? (
                <div>
                  <div className="flex flex-wrap items-end justify-between gap-3 border-b border-subtle pb-4">
                    <div className="min-w-0">
                      <h1 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                        {t(activeSectionMeta.title, lang)}
                      </h1>
                      <p className="mt-1 text-sm text-muted tabular-nums">
                        {ui.learnedOf(
                          learnedBySection[activeSectionMeta.id],
                          FORMULAS_BY_SECTION[activeSectionMeta.id].length,
                        )}
                      </p>
                    </div>

                    {/* Фильтры */}
                    <div className="no-print flex flex-wrap items-center gap-2">
                      {(
                        [
                          { id: 'all', label: ui.filterAll },
                          { id: 'base', label: ui.filterBase },
                          { id: 'profile', label: ui.filterProfile },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={levelFilter === opt.id}
                          onClick={() => setLevelFilter(opt.id)}
                          className={`inline-flex min-h-11 cursor-pointer items-center rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                            levelFilter === opt.id
                              ? 'border-accent bg-accent-container text-accent-on-container'
                              : 'border-subtle bg-surface text-secondary hover:bg-surface-hover hover:text-primary'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}

                      <button
                        type="button"
                        aria-pressed={onlyUnlearned}
                        onClick={() => setOnlyUnlearned((prev) => !prev)}
                        className={`inline-flex min-h-11 cursor-pointer items-center rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          onlyUnlearned
                            ? 'border-accent bg-accent-container text-accent-on-container'
                            : 'border-subtle bg-surface text-secondary hover:bg-surface-hover hover:text-primary'
                        }`}
                      >
                        {ui.filterUnlearned}
                      </button>
                    </div>
                  </div>

                  {/* Быстрые ссылки на подразделы (мобильные/планшет: компактная одна строка со скроллом) */}
                  <nav
                    aria-label={ui.subsectionsLabel}
                    className="no-print sub-strip mt-3 flex flex-nowrap gap-2 overflow-x-auto pb-1 pr-6 lg:hidden"
                  >
                    {activeSectionMeta.subsections.map((sub) => (
                      <a
                        key={sub.id}
                        href={`#sub-${sub.id}`}
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                          e.preventDefault()
                          handleJumpSubsection(activeSectionMeta.id, sub.id)
                        }}
                        className="inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-lg border border-subtle bg-surface px-3 text-xs font-medium text-secondary transition-colors hover:bg-surface-hover hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {t(sub.title, lang)}
                      </a>
                    ))}
                  </nav>

                  {activeSectionGroups.length === 0 ? (
                    <div className="mt-8 rounded-xl border border-subtle bg-surface px-6 py-12 text-center">
                      <p className="text-base font-semibold text-primary">{ui.filterEmptyTitle}</p>
                      <p className="mt-1 text-sm text-muted">{ui.filterEmptyBody}</p>
                      <button
                        type="button"
                        onClick={() => {
                          setLevelFilter('all')
                          setOnlyUnlearned(false)
                        }}
                        className="mt-4 inline-flex min-h-11 cursor-pointer items-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {ui.resetFilters}
                      </button>
                    </div>
                  ) : (
                    <div className="mt-6 space-y-10">
                      {activeSectionGroups.map(({ sub, formulas }) => (
                        <section key={sub.id} aria-labelledby={`sub-${sub.id}`} className="min-w-0">
                          <div className="flex items-baseline justify-between gap-4">
                            <h2
                              id={`sub-${sub.id}`}
                              className="scroll-mt-20 text-lg font-semibold text-primary sm:text-xl"
                            >
                              {t(sub.title, lang)}
                            </h2>
                            <span className="shrink-0 text-xs text-muted tabular-nums">
                              {ui.formulasCount(formulas.length)}
                            </span>
                          </div>
                          <div className="print-fallback-grid mt-3 grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
                            {formulas.map((formula) => (
                              <FormulaCard
                                key={formula.id}
                                formula={formula}
                                lang={lang}
                                isFavorite={favorites.has(formula.id)}
                                isLearned={learned.has(formula.id)}
                                isTargeted={targetedId === formula.id}
                                onToggleFavorite={handleToggleFavorite}
                                onToggleLearned={handleToggleLearned}
                                onCopy={handleCopy}
                              />
                            ))}
                          </div>
                        </section>
                      ))}
                    </div>
                  )}
                </div>
              ) : null}

              {/* Избранное */}
              {activeView === 'favorites' ? (
                <section className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-subtle pb-4">
                    <h1 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                      {ui.favorites}
                    </h1>
                    <span className="text-sm text-muted tabular-nums">
                      {ui.formulasCount(favoriteFormulas.length)}
                    </span>
                  </div>

                  {favoriteFormulas.length === 0 ? (
                    <div className="mt-8 rounded-xl border border-subtle bg-surface px-6 py-14 text-center">
                      <Bookmark className="mx-auto h-8 w-8 text-muted" aria-hidden="true" />
                      <p className="mt-3 text-base font-semibold text-primary">
                        {ui.favoritesEmptyTitle}
                      </p>
                      <p className="mx-auto mt-1 max-w-md text-sm text-muted">
                        {ui.favoritesEmptyBody}
                      </p>
                      <a
                        href="#mechanics"
                        onClick={(e) => {
                          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
                          e.preventDefault()
                          handleNavigate('mechanics')
                        }}
                        className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-accent px-4 text-sm font-semibold text-accent-on transition-colors hover:bg-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        {ui.goToMechanics}
                      </a>
                    </div>
                  ) : (
                    <div className="print-fallback-grid mt-6 grid grid-cols-1 items-start gap-4 xl:grid-cols-2">
                      {favoriteFormulas.map((formula) => (
                        <FormulaCard
                          key={formula.id}
                          formula={formula}
                          lang={lang}
                          isFavorite={favorites.has(formula.id)}
                          isLearned={learned.has(formula.id)}
                          isTargeted={targetedId === formula.id}
                          onToggleFavorite={handleToggleFavorite}
                          onToggleLearned={handleToggleLearned}
                          onCopy={handleCopy}
                        />
                      ))}
                    </div>
                  )}
                </section>
              ) : null}

              {/* Справочные таблицы */}
              {activeView === 'reference' ? (
                <Suspense fallback={suspenseFallback}>
                  <ReferenceTables
                    lang={lang}
                    activeTab={refTab}
                    onChangeTab={handleChangeRefTab}
                  />
                </Suspense>
              ) : null}

              {/* Тренажёр карточек */}
              {activeView === 'flashcards' ? (
                <Suspense fallback={suspenseFallback}>
                  <FlashcardsMode
                    lang={lang}
                    favorites={favorites}
                    learned={learned}
                    shortcutsPaused={searchOpen || printModalOpen || mobileMenuOpen}
                    onSetLearned={handleSetLearned}
                  />
                </Suspense>
              ) : null}
            </div>
          </main>
        </div>

        {/* Ленивые модальные окна */}
        {searchOpen ? (
          <Suspense fallback={null}>
            <SearchModal
              open={searchOpen}
              lang={lang}
              onClose={() => setSearchOpen(false)}
              onSelectFormula={handleSelectFormula}
            />
          </Suspense>
        ) : null}

        {printModalOpen ? (
          <Suspense fallback={null}>
            <PrintModal
              open={printModalOpen}
              lang={lang}
              currentSectionTitle={t(lastSectionMeta.shortTitle, lang)}
              currentSectionCount={FORMULAS_BY_SECTION[lastSection].length}
              favoritesCount={favoriteFormulas.length}
              onClose={() => setPrintModalOpen(false)}
              onConfirmPrint={(cfg) => {
                setPrintModalOpen(false)
                setPrintConfig(cfg)
              }}
            />
          </Suspense>
        ) : null}

        {/* Тост уведомления о копировании */}
        <div
          aria-live="polite"
          aria-atomic="true"
          className="no-print pointer-events-none fixed right-4 bottom-4 z-50"
        >
          {toast ? (
            <div className="animate-modal-in inline-flex items-center gap-2 rounded-lg border border-strong bg-elevated px-3.5 py-2.5 text-sm font-medium text-primary shadow-lg">
              <Check className="h-4 w-4 text-positive" aria-hidden="true" />
              <span>{toast}</span>
            </div>
          ) : null}
        </div>
      </div>

      {/* Управляемый режим печати шпаргалки */}
      {printConfig ? (
        <Suspense fallback={null}>
          <PrintSheet
            lang={lang}
            config={printConfig}
            formulas={printFormulas}
            onReady={handlePrintReady}
          />
        </Suspense>
      ) : null}
    </>
  )
}
