import { createContext, useContext } from 'react'
import { en } from './locales/en'
import { pl } from './locales/pl'
import type { Content } from './locales/types'

// ------------------------------------------------------------------ language
export const LANGS = { en, pl } satisfies Record<string, Content>
export type Lang = keyof typeof LANGS

const STORAGE_KEY = 'homedrop-lang'

const isLang = (v: unknown): v is Lang => v === 'en' || v === 'pl'

/** ?lang=pl in the address wins (a shareable link), then the last choice, then the browser. */
export function initialLang(): Lang {
  const fromUrl = new URLSearchParams(location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (isLang(saved)) return saved
  } catch {
    // Storage blocked (private mode): fall through.
  }
  return navigator.languages.some((l) => l.toLowerCase().startsWith('pl')) ? 'pl' : 'en'
}

export type Page = 'home' | 'downloads'

/** Remembers the choice and keeps the address, <html lang> and <title> in step. */
export function applyLang(lang: Lang, page: Page) {
  try {
    localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // ignore
  }
  const url = new URL(location.href)
  url.searchParams.set('lang', lang)
  history.replaceState(null, '', url)
  document.documentElement.lang = lang
  const meta = LANGS[lang].meta
  document.title = page === 'home' ? meta.title : meta.downloadsTitle
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', page === 'home' ? meta.description : meta.downloadsDescription)
}

export interface LangState {
  lang: Lang
  page: Page
  setLang: (lang: Lang) => void
  t: Content
}

export const LangContext = createContext<LangState | null>(null)

export function useLang(): LangState {
  const value = useContext(LangContext)
  if (!value) throw new Error('useLang outside LangContext')
  return value
}

/** Links between the two pages: the home page is at ./, the versions page at ./downloads/. */
export function useLinks() {
  const { page } = useLang()
  const toHome = page === 'home' ? '' : '../'
  return {
    home: toHome || './',
    section: (id: string) => `${toHome}#${id}`,
    downloads: page === 'home' ? 'downloads/' : './',
  }
}

// ------------------------------------------------------------------ lightbox
export const LightboxContext = createContext<(src: string, alt: string) => void>(() => {})

export const useLightbox = () => useContext(LightboxContext)

// ------------------------------------------------------------------ motion
export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
