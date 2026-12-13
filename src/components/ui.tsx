import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { encode } from 'uqr'
import { shot } from '../content'
import { LANGS, prefersReducedMotion, useLang, useLightbox, type Lang } from '../contexts'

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

/** Fades and slides its content in the first time it scrolls into view. */
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(() => prefersReducedMotion() || !('IntersectionObserver' in window))

  useEffect(() => {
    if (shown || !ref.current) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(ref.current)
    return () => io.disconnect()
  }, [shown])

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'in' : ''} ${className}`}
      style={{ '--delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}

/** A command with a Copy button. */
export function CodeBlock({ code }: { code: string }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 1800)
    return () => clearTimeout(id)
  }, [copied])

  const copy = async () => {
    // Copy only the commands, not the "# …" comments.
    const text = code
      .split('\n')
      .filter((l) => !l.trimStart().startsWith('#'))
      .map((l) => l.replace(/\s+#.*$/, ''))
      .join('\n')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      // Clipboard not allowed: the text can still be selected by hand.
    }
  }

  return (
    <div className="code-wrap">
      <pre className="code">{code}</pre>
      <button type="button" className={`copy-btn ${copied ? 'done' : ''}`} onClick={copy}>
        {copied ? t.ui.copied : t.ui.copy}
      </button>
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
      <span className="lang-thumb" data-lang={lang} aria-hidden="true" />
    </div>
  )
}

/** Moves a soft light under the pointer on every `.card` inside. */
export function SpotlightGrid({ className, children }: { className: string; children: ReactNode }) {
  return (
    <div
      className={className}
      onPointerMove={(e) => {
        const card = (e.target as HTMLElement).closest<HTMLElement>('.card')
        if (!card) return
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${e.clientX - r.left}px`)
        card.style.setProperty('--my', `${e.clientY - r.top}px`)
      }}
    >
      {children}
    </div>
  )
}

/** A QR code drawn as one SVG path, with a scanning line passing over it. */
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
    <div className="qr">
      <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={label} shapeRendering="crispEdges">
        <rect width={size} height={size} fill="#fff" />
        <path d={path} fill="#0d0f13" />
      </svg>
      <span className="qr-scan" aria-hidden="true" />
    </div>
  )
}
