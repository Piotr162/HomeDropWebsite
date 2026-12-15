import { useEffect, useMemo, useState } from 'react'
import { encode } from 'uqr'
import { shot } from '../content'
import { LANGS, useLang, useLightbox, type Lang } from '../contexts'
import type { Direction } from '../locales/types'

export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 1024 1024" aria-hidden="true">
      <defs>
        <linearGradient id="logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3d7bff" />
          <stop offset="1" stopColor="#1f4fc4" />
        </linearGradient>
      </defs>
      <rect width="1024" height="1024" rx="230" fill="url(#logo-bg)" />
      <g
        transform="translate(215 215) scale(24.75)"
        fill="none"
        stroke="#fff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 8h15M15 4l4 4-4 4" />
        <path d="M20 16H5M9 12l-4 4 4 4" />
      </g>
    </svg>
  )
}

/** Which way something crosses between the PC (left) and the phone (right). */
export function DirArrow({ dir }: { dir: Direction }) {
  return (
    <svg className={`dir-arrow ${dir}`} viewBox="0 0 24 24" aria-hidden="true">
      {dir === 'both' ? (
        <>
          <path d="M4 8h15M15 4l4 4-4 4" />
          <path d="M20 16H5M9 12l-4 4 4 4" />
        </>
      ) : dir === 'to-phone' ? (
        <path d="M3 12h17M15 7l5 5-5 5" />
      ) : (
        <path d="M21 12H4M9 7l-5 5 5 5" />
      )}
    </svg>
  )
}

/** Screenshot that opens full size when clicked. */
export function Shot({ name, alt }: { name: string; alt: string }) {
  const open = useLightbox()
  const { t } = useLang()
  const src = shot(name)
  return (
    <button type="button" className="shot" onClick={() => open(src, alt)} aria-label={`${t.ui.enlarge}: ${alt}`}>
      <img src={src} alt={alt} loading="lazy" />
    </button>
  )
}

export function Laptop({ name, alt }: { name: string; alt: string }) {
  return (
    <div className="laptop">
      <div className="laptop-bar" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Shot name={name} alt={alt} />
    </div>
  )
}

export function Phone({ name, alt }: { name: string; alt: string }) {
  return (
    <div className="phone">
      <Shot name={name} alt={alt} />
    </div>
  )
}

/** A button that copies `text` and says so for a moment. */
export function CopyButton({ text, label, done, className = '' }: { text: string; label: string; done: string; className?: string }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(id)
  }, [copied])

  return (
    <button
      type="button"
      className={`copy-btn ${copied ? 'done' : ''} ${className}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text)
          setCopied(true)
        } catch {
          // Clipboard not allowed: the text can still be selected by hand.
        }
      }}
    >
      {copied ? done : label}
    </button>
  )
}

/** A command with a Copy button. The "# …" comments are shown but not copied. */
export function CodeBlock({ code }: { code: string }) {
  const { t } = useLang()
  const commands = code
    .split('\n')
    .filter((l) => !l.trimStart().startsWith('#'))
    .map((l) => l.replace(/\s+#.*$/, ''))
    .join('\n')
  return (
    <div className="code-wrap">
      <pre className="code">{code}</pre>
      <CopyButton text={commands} label={t.ui.copy} done={t.ui.copied} />
    </div>
  )
}

export function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div className="lang-switch" role="group" aria-label={t.nav.language}>
      {(Object.keys(LANGS) as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          className={lang === l ? 'active' : ''}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

/** A QR code drawn as one SVG path. */
export function QrCode({ text, label }: { text: string; label: string }) {
  const { size, path } = useMemo(() => {
    const qr = encode(text, { ecc: 'M', border: 2 })
    let d = ''
    qr.data.forEach((row, y) =>
      row.forEach((on, x) => {
        if (on) d += `M${x} ${y}h1v1h-1z`
      }),
    )
    return { size: qr.size, path: d }
  }, [text])

  return (
    <svg className="qr" viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect width={size} height={size} fill="#fff" />
      <path d={path} fill="#0b1430" />
    </svg>
  )
}
