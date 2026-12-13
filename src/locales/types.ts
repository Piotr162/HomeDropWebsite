import type { Platform } from '../content'

export interface Item {
  title: string
  text: string
}

export interface Feature extends Item {
  icon: string
}

export interface Showcase {
  id: string
  eyebrow: string
  title: string
  text: string
  points: string[]
  pc: string
  phone: string
  code?: string
}

export interface PlatformText {
  name: string
  requirements: string
  /** Same order as platformFiles in content.ts. */
  files: { label: string; note: string }[]
  steps: string[]
  code?: string
}

/** Everything the page says. Each language is one object of this shape. */
export interface Content {
  meta: { title: string; description: string }
  nav: { features: string; demo: string; how: string; security: string; faq: string; download: string; language: string }
  hero: {
    pill: (version: string) => string
    titleA: string
    titleB: string
    lead: string
    downloadFor: Record<Platform, string>
    otherPlatforms: string
    badges: string[]
    pcAlt: string
    phoneAlt: string
  }
  features: { eyebrow: string; title: string; items: Feature[] }
  demo: {
    eyebrow: string
    title: string
    lead: string
    tabs: { clipboard: string; file: string; alert: string }
    pcName: string
    phoneName: string
    connected: string
    clipboard: {
      label: string
      initial: string
      send: string
      from: string
      copy: string
      copied: string
      empty: string
      hint: string
    }
    file: {
      title: string
      file: string
      size: string
      send: string
      drop: string
      sending: string
      receiving: string
      reconnecting: string
      resumed: string
      done: string
      again: string
      hint: string
    }
    alert: {
      terminal: string
      run: string
      lines: string[]
      notifTitle: string
      notifText: string
      app: string
      now: string
      away: string
      again: string
      empty: string
    }
  }
  showcases: Showcase[]
  how: {
    eyebrow: string
    title: string
    steps: Item[]
    qrAlt: string
    diagram: { label: string; phone: string; phoneSub: string; link: string; pc: string; pcSub: string }
  }
  security: { eyebrow: string; title: string; items: Item[] }
  themes: { eyebrow: string; title: string; lead: string; labels: string[]; altPrefix: string }
  download: {
    eyebrow: (version: string) => string
    title: string
    lead: string
    install: string
    allReleases: string
    qr: { title: string; text: string }
    platforms: Record<Platform, PlatformText>
  }
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] }
  footer: { tagline: string }
  ui: { enlarge: string; close: string; copy: string; copied: string; onPc: string; onPhone: string }
}
