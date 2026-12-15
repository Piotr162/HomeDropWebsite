// Data shared by every language. Versions and download files are in src/releases.ts;
// the texts are in src/locales/en.ts and src/locales/pl.ts.
import { latest, type Platform, type Release, type ReleaseFile } from './releases'

export type { Platform } from './releases'

const shots = import.meta.glob<string>('./assets/screens/*/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** Screenshot URL by its file name without extension, e.g. shot('pc-clipboard'). */
export function shot(name: string): string {
  const folder = name.startsWith('phone-') ? 'phone' : 'pc'
  const url = shots[`./assets/screens/${folder}/${name}.png`]
  if (!url) throw new Error(`Unknown screenshot: ${name}`)
  return url
}

export const VERSION = latest.version
export const REPO = 'https://github.com/Piotr162/HomeDropWebsite'
export const ISSUES = `${REPO}/issues/new`

/** Installers live in GitHub Releases, one release per version, tagged v<version>. */
export const downloadUrl = (release: Release, f: ReleaseFile) =>
  `${REPO}/releases/download/v${release.version}/${f.file}`

export const PLATFORMS: Platform[] = ['windows', 'android', 'linux']

export const filesFor = (platform: Platform, release: Release = latest) =>
  release.files.filter((f) => f.platform === platform)

export const primaryFile = (platform: Platform, release: Release = latest) => {
  const files = filesFor(platform, release)
  return files.find((f) => f.primary) ?? files[0]
}

/** 8324191 → "8.3 MB" (or "8,3 MB" in Polish). */
export const formatSize = (bytes: number, lang: string) =>
  `${new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(bytes / 1_000_000)} MB`

export const formatDate = (iso: string, lang: string) =>
  new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${iso}T12:00:00`))

export function detectPlatform(): Platform {
  const ua = navigator.userAgent
  if (/Android/i.test(ua)) return 'android'
  if (/Linux/i.test(ua) && !/Windows/i.test(ua)) return 'linux'
  return 'windows'
}

/** Screenshots shown in the theme switcher, same order as `themes.labels` in the locales. */
export const themeShots = ['pc-queue', 'pc-light-clipboard', 'pc-contrast-queue', 'pc-appearance']
