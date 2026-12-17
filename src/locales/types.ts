import type { FileKind, Platform } from '../releases'

export interface Item {
  title: string
  text: string
}

/** Which way something crosses the line between the two devices. */
export type Direction = 'to-phone' | 'to-pc' | 'both'

export interface Crossing {
  /** What goes across, e.g. "Files and folders". */
  item: string
  dir: Direction
  text: string
}

export interface Scene {
  id: string
  title: string
  text: string
  points: string[]
  pc: string
  phone: string
  /** The thing drawn on the line between the two screenshots. */
  carry: string
  dir: Direction
  code?: string
}

export interface PlatformText {
  name: string
  requirements: string
  steps: string[]
  code?: string
}

/** Everything the site says. Each language is one object of this shape. */
export interface Content {
  meta: { title: string; description: string; downloadsTitle: string; downloadsDescription: string }
  nav: {
    home: string
    features: string
    demo: string
    security: string
    beta: string
    downloads: string
    download: string
    language: string
  }
  strip: { text: (version: string) => string; link: string }
  hero: {
    /** The headline is "titleA ⇄ titleB"; the arrows are the HomeDrop logo mark. */
    titleA: string
    titleB: string
    lead: string
    downloadFor: Record<Platform, string>
    otherPlatforms: string
    meta: (version: string) => string
    scene: { label: string; cloud: string; direct: string; received: string; replay: string }
    pcAlt: string
    phoneAlt: string
  }
  across: { title: string; lead: string; pc: string; phone: string; dirNames: Record<Direction, string>; items: Crossing[] }
  demo: {
    /** Name of the demo, used as the label of its tabs. */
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
  scenes: { title: string; items: Scene[] }
  how: { title: string; steps: Item[]; qrAlt: string }
  security: { title: string; lead: string; start: string; end: string; checkpoints: Item[]; note: string }
  beta: {
    tag: (version: string) => string
    title: string
    lead: string
    limitsTitle: string
    limits: string[]
    helpTitle: string
    helpText: string
    report: string
    changes: string
  }
  changes: {
    title: (version: string) => string
    date: (date: string) => string
    all: string
    earlier: string
  }
  themes: { title: string; lead: string; labels: string[]; altPrefix: string }
  download: {
    title: (version: string) => string
    lead: string
    install: string
    allVersions: string
    qr: { title: string; text: string }
    kinds: Record<FileKind, { label: string; note: string }>
    platforms: Record<Platform, PlatformText>
  }
  downloads: {
    title: string
    lead: string
    betaNote: string
    betaLink: string
    latest: string
    stage: { beta: string; stable: string }
    released: (date: string) => string
    notesTitle: string
    /** Button that opens the changes and files of an older version. */
    showOlder: (changes: number) => string
    filesTitle: string
    cols: { platform: string; file: string; size: string; sha: string }
    get: string
    copySha: string
    shaCopied: string
    verifyTitle: string
    verifyText: string
    verifyWindows: string
    verifyLinux: string
  }
  faq: { title: string; items: { q: string; a: string }[] }
  footer: { tagline: string; report: string }
  ui: { enlarge: string; close: string; copy: string; copied: string; onPc: string; onPhone: string }
}
