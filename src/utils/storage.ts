import type { Language, Theme } from '../types.ts'

const PREFIX = 'dim-physics:v1:'

export const STORAGE_KEYS = {
  theme: `${PREFIX}theme`,
  lang: `${PREFIX}lang`,
  favorites: `${PREFIX}favorites`,
  learned: `${PREFIX}learned`,
} as const

function safeGetItem(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // Хранилище может быть недоступно (приватный режим или переполнение квоты)
  }
}

export function loadTheme(): Theme {
  const raw = safeGetItem(STORAGE_KEYS.theme)
  return raw === 'light' ? 'light' : 'dark'
}

export function saveTheme(theme: Theme): void {
  safeSetItem(STORAGE_KEYS.theme, theme)
}

export function loadLanguage(): Language {
  const raw = safeGetItem(STORAGE_KEYS.lang)
  return raw === 'az' ? 'az' : 'ru'
}

export function saveLanguage(lang: Language): void {
  safeSetItem(STORAGE_KEYS.lang, lang)
}

export function loadIdSet(key: string): Set<string> {
  const raw = safeGetItem(key)
  if (!raw) return new Set()
  try {
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return new Set()
    return new Set(parsed.filter((item): item is string => typeof item === 'string'))
  } catch {
    return new Set()
  }
}

export function saveIdSet(key: string, ids: ReadonlySet<string>): void {
  safeSetItem(key, JSON.stringify(Array.from(ids)))
}
