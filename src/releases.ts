// Every published version of HomeDrop, newest first. The downloads page lists all of them,
// and the home page offers the first one.
//
// To publish a new version:
//   1. Create a GitHub release tagged `v<version>` in this repo and attach the files.
//   2. Copy the newest entry below, paste it ABOVE it and change version, date, stage,
//      files (name, bytes, sha256) and notes (both languages).
//      Sizes and hashes:  PowerShell: Get-FileHash <file>; (Get-Item <file>).Length
//                         Linux:      sha256sum <file>; stat -c %s <file>
//   3. Commit and push: GitHub Pages rebuilds the site by itself.

export type Platform = 'windows' | 'android' | 'linux'

/** The kind of package; its name and description are in the locales (download.kinds). */
export type FileKind = 'exe' | 'zip' | 'apk' | 'deb' | 'tar'

export interface ReleaseFile {
  platform: Platform
  kind: FileKind
  /** Exact file name in the GitHub release. */
  file: string
  bytes: number
  sha256: string
  /** The one offered first for its platform. */
  primary?: boolean
}

export interface ReleaseNotes {
  summary: string
  added?: string[]
  changed?: string[]
  fixed?: string[]
}

export interface Release {
  version: string
  /** Publication date, YYYY-MM-DD. */
  date: string
  /** 'beta' = test version. */
  stage: 'beta' | 'stable'
  files: ReleaseFile[]
  notes: { en: ReleaseNotes; pl: ReleaseNotes }
}

export const releases: Release[] = [
  {
    version: '0.1.0',
    date: '2026-12-13',
    stage: 'beta',
    files: [
      {
        platform: 'windows',
        kind: 'exe',
        file: 'HomeDrop-0.1.0-Setup.exe',
        bytes: 8324191,
        sha256: '44738ec157d9fc4bebc769ca5e547f3e1f3f890a3526a6d4be370f30186a02fa',
        primary: true,
      },
      {
        platform: 'windows',
        kind: 'zip',
        file: 'HomeDrop-0.1.0-windows-x64.zip',
        bytes: 11707784,
        sha256: '3e0e53b4544ec6a620a09f298b7b94fe8330b92eff48622c6039f45fb1af6365',
      },
      {
        platform: 'android',
        kind: 'apk',
        file: 'HomeDrop-0.1.0.apk',
        bytes: 29334231,
        sha256: '599e5efb1cb551c3299694ee25db69111a1fb45b272697cc8658169b7aebff2b',
        primary: true,
      },
      {
        platform: 'linux',
        kind: 'deb',
        file: 'homedrop_0.1.0_amd64.deb',
        bytes: 10711410,
        sha256: '1f5c90a0d7a201516e2ae8e578e349f61559a78ae79fa6571af28e73848df35f',
        primary: true,
      },
      {
        platform: 'linux',
        kind: 'tar',
        file: 'homedrop-0.1.0-linux-x86_64.tar.gz',
        bytes: 14574089,
        sha256: '10044d74b8d563afe167d5b8470ea462a3c18857ed8bf0028917f4e514f6c411',
      },
    ],
    notes: {
      en: {
        summary: 'The first public test version.',
        added: [
          'Pairing a phone and a PC with a QR code',
          'Sending files and folders, checked with BLAKE3 and resumed after a Wi-Fi drop',
          'Clipboard with saved texts, tags and search',
          'Live chat and documents edited on both devices at once',
          'Screen sharing with sound, remote control, screenshots and Wake-on-LAN',
          'Shared folders with permissions for each device',
          'Alerts on the phone, including "Claude finished" for Claude Code',
          'Connecting outside home through Tailscale',
          'English and Polish, five colour themes, support for large text and screen readers',
        ],
      },
      pl: {
        summary: 'Pierwsza publiczna wersja testowa.',
        added: [
          'Parowanie telefonu i komputera kodem QR',
          'Wysyłanie plików i folderów, sprawdzanych przez BLAKE3 i wznawianych po zerwaniu Wi-Fi',
          'Schowek z zapisanymi tekstami, tagami i wyszukiwaniem',
          'Czat na żywo i dokumenty edytowane na obu urządzeniach naraz',
          'Udostępnianie ekranu z dźwiękiem, zdalne sterowanie, zrzuty ekranu i Wake-on-LAN',
          'Wspólne foldery z uprawnieniami dla każdego urządzenia',
          'Alerty na telefonie, w tym „Claude skończył” dla Claude Code',
          'Łączenie poza domem przez Tailscale',
          'Język polski i angielski, pięć motywów kolorów, obsługa dużego tekstu i czytników ekranu',
        ],
      },
    },
  },
]

export const latest = releases[0]
