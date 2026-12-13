// Data shared by every language: version, download files, screenshots.
// The texts are in src/locales/en.ts and src/locales/pl.ts.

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

// ------------------------------------------------------------------ downloads
// The installers live in GitHub Releases (GitHub Pages is meant for small files, and a release
// keeps every version). Publish a release tagged `v${VERSION}` in this repo and attach the
// files below with exactly these names.
export const VERSION = '0.1.0'
export const REPO = 'https://github.com/Piotr162/HomeDropWebsite'

export const downloadUrl = (file: string) => `${REPO}/releases/download/v${VERSION}/${file}`

export const PLATFORMS = ['windows', 'android', 'linux'] as const
export type Platform = (typeof PLATFORMS)[number]

export interface FileInfo {
  file: string
  size: string
  primary?: boolean
}

/** Same order as `files` in each locale's platform texts. */
export const platformFiles: Record<Platform, FileInfo[]> = {
  windows: [
    { file: `HomeDrop-${VERSION}-Setup.exe`, size: '8 MB', primary: true },
    { file: `HomeDrop-${VERSION}-windows-x64.zip`, size: '12 MB' },
  ],
  android: [{ file: `HomeDrop-${VERSION}.apk`, size: '28 MB', primary: true }],
  linux: [
    { file: `homedrop_${VERSION}_amd64.deb`, size: '11 MB', primary: true },
    { file: `homedrop-${VERSION}-linux-x86_64.tar.gz`, size: '14 MB' },
  ],
}

export function detectPlatform(): Platform {
  const ua = navigator.userAgent
  if (/Android/i.test(ua)) return 'android'
  if (/Linux/i.test(ua) && !/Windows/i.test(ua)) return 'linux'
  return 'windows'
}

/** Screenshots shown in the theme switcher, same order as `themes.labels` in the locales. */
export const themeShots = ['pc-queue', 'pc-light-clipboard', 'pc-contrast-queue', 'pc-appearance']
