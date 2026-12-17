import { useState } from 'react'
import { Demo } from './components/Demo'
import { HeroScene } from './components/HeroScene'
import { Shell } from './components/Shell'
import { CodeBlock, DirArrow, Laptop, Phone, QrCode } from './components/ui'
import {
  ISSUES,
  PLATFORMS,
  VERSION,
  detectPlatform,
  downloadUrl,
  filesFor,
  formatDate,
  formatSize,
  primaryFile,
  themeShots,
  type Platform,
} from './content'
import { useLang, useLinks } from './contexts'
import type { Scene } from './locales/types'
import { latest, releases } from './releases'
import './App.css'

export default function App() {
  return (
    <Shell page="home">
      <Hero />
      <Across />
      <DemoSection />
      <Scenes />
      <How />
      <Security />
      <Beta />
      <Changes />
      <Themes />
      <Download />
      <Faq />
    </Shell>
  )
}

function Hero() {
  const { t, lang } = useLang()
  const [platform] = useState<Platform>(detectPlatform)
  const file = primaryFile(platform)

  return (
    <section className="hero">
      <div className="wrap">
        <h1 className="hero-title">
          <span>{t.hero.titleA}</span>{' '}
          <svg className="swap" viewBox="0 0 24 24" aria-hidden="true">
            <path className="swap-top" d="M4 8h15M15 4l4 4-4 4" />
            <path className="swap-bottom" d="M20 16H5M9 12l-4 4 4 4" />
          </svg>
          <span className="sr-only"> ⇄ </span> <span>{t.hero.titleB}</span>
        </h1>
        <div className="hero-row">
          <p className="hero-lead">{t.hero.lead}</p>
          <div className="hero-actions">
            <div className="cta">
              <a href={downloadUrl(latest, file)} className="btn">
                {t.hero.downloadFor[platform]}
                <small>
                  {t.download.kinds[file.kind].label}, {formatSize(file.bytes, lang)}
                </small>
              </a>
              <a href="#download" className="btn btn-ghost">
                {t.hero.otherPlatforms}
              </a>
            </div>
            <p className="hero-meta">{t.hero.meta(VERSION)}</p>
          </div>
        </div>
        <HeroScene />
      </div>
    </section>
  )
}

/** What travels between the devices, and which way: the page's overview of features. */
function Across() {
  const { t } = useLang()
  const a = t.across
  return (
    <section id="features" className="section">
      <div className="wrap">
        <header className="sec-head">
          <h2>{a.title}</h2>
          <p>{a.lead}</p>
        </header>
        <ul className="across">
          {a.items.map((c) => (
            <li key={c.item}>
              <h3>{c.item}</h3>
              <span className={`across-dir ${c.dir}`} title={a.dirNames[c.dir]}>
                <span aria-hidden="true">{a.pc}</span>
                <DirArrow dir={c.dir} />
                <span aria-hidden="true">{a.phone}</span>
                <span className="sr-only">{a.dirNames[c.dir]}</span>
              </span>
              <p>{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function DemoSection() {
  const { t, lang } = useLang()
  return (
    <section id="demo" className="section section-deep">
      <div className="wrap">
        <header className="sec-head">
          <h2>{t.demo.title}</h2>
          <p>{t.demo.lead}</p>
        </header>
        {/* key: a new language starts the simulation fresh, with texts in that language */}
        <Demo key={lang} />
      </div>
    </section>
  )
}

/** A PC and a phone joined by the line, with what crosses it; hovering sends it across. */
function Pair({ s }: { s: Scene }) {
  const { t } = useLang()
  return (
    <div className={`pair ${s.dir}`}>
      <Laptop name={s.pc} alt={`${s.title} ${t.ui.onPc}`} />
      <div className="pair-link" aria-hidden="true">
        <span className="pair-line" />
        <span className="pair-carry">
          <DirArrow dir={s.dir} />
          {s.carry}
        </span>
      </div>
      <Phone name={s.phone} alt={`${s.title} ${t.ui.onPhone}`} />
    </div>
  )
}

function Scenes() {
  const { t } = useLang()
  return (
    <section className="section scenes" aria-labelledby="scenes-title">
      <div className="wrap">
        <h2 id="scenes-title" className="sr-only">
          {t.scenes.title}
        </h2>
        {t.scenes.items.map((s) => (
          <article key={s.id} id={s.id} className="scene-block">
            <div className="scene-text">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="lines">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {s.code && <CodeBlock code={s.code} />}
            </div>
            <Pair s={s} />
          </article>
        ))}
      </div>
    </section>
  )
}

function How() {
  const { t } = useLang()
  return (
    <section id="how" className="section">
      <div className="wrap how">
        <div>
          <header className="sec-head">
            <h2>{t.how.title}</h2>
          </header>
          <ol className="steps">
            {t.how.steps.map((s, i) => (
              <li key={i}>
                <span className="step-no" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <Laptop name="pc-devices-pair-qr" alt={t.how.qrAlt} />
      </div>
    </section>
  )
}

/** The checks a transfer passes, drawn as checkpoints on the line from the PC to the phone. */
function Security() {
  const { t } = useLang()
  const s = t.security
  return (
    <section id="security" className="section section-deep">
      <div className="wrap">
        <header className="sec-head">
          <h2>{s.title}</h2>
          <p>{s.lead}</p>
        </header>
        <div className="track">
          <span className="track-end">{s.start}</span>
          <ol className="checkpoints">
            {s.checkpoints.map((c) => (
              <li key={c.title}>
                <span className="node" aria-hidden="true" />
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
          <span className="track-end">{s.end}</span>
        </div>
        <p className="track-note">{s.note}</p>
      </div>
    </section>
  )
}

function Beta() {
  const { t } = useLang()
  const links = useLinks()
  const b = t.beta
  return (
    <section id="beta" className="section beta">
      <div className="wrap beta-inner">
        <div>
          <p className="beta-tag">{b.tag(VERSION)}</p>
          <h2>{b.title}</h2>
          <p className="beta-lead">{b.lead}</p>
        </div>
        <div className="beta-side">
          <h3>{b.limitsTitle}</h3>
          <ul className="lines amber">
            {b.limits.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <h3>{b.helpTitle}</h3>
          <p>{b.helpText}</p>
          <div className="cta">
            <a href={ISSUES} className="btn btn-amber">
              {b.report}
            </a>
            <a href={links.downloads} className="btn btn-ghost">
              {b.changes}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/** What's new in the newest version: its highlighted changes, grouped as in the changelog. */
function Changes() {
  const { t, lang } = useLang()
  const links = useLinks()
  const c = t.changes
  const notes = latest.notes[lang]
  const sections = notes.sections
    .map((s) => ({ ...s, items: s.items.filter((i) => i.highlight) }))
    .filter((s) => s.items.length > 0)
  const earlier = releases.slice(1)

  return (
    <section id="changes" className="section section-deep">
      <div className="wrap changes">
        <header className="changes-head">
          <h2>{c.title(latest.version)}</h2>
          <p className="changes-date">
            <time dateTime={latest.date}>{c.date(formatDate(latest.date, lang))}</time>
          </p>
          <p className="changes-summary">{notes.summary}</p>
          <p className="changes-all">
            <a href={`${links.downloads}#v${latest.version}`}>{c.all}</a>
          </p>
          {earlier.length > 0 && (
            <p className="changes-earlier">
              {c.earlier}:{' '}
              {earlier.map((r, i) => (
                <span key={r.version}>
                  {i > 0 && ', '}
                  <a href={`${links.downloads}#v${r.version}`}>{r.version}</a>
                </span>
              ))}
            </p>
          )}
        </header>
        <div className="changes-list">
          {sections.map((s) => (
            <div key={s.title} className={`change-group ${s.kind}`}>
              <h3>{s.title}</h3>
              <ul>
                {s.items.map((i) => (
                  <li key={i.title}>
                    <strong>{i.title}</strong>
                    {i.text && <p>{i.text}</p>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Themes() {
  const { t } = useLang()
  const [index, setIndex] = useState(0)
  return (
    <section id="themes" className="section">
      <div className="wrap themes">
        <header className="sec-head">
          <h2>{t.themes.title}</h2>
          <p>{t.themes.lead}</p>
          <div className="tabs" role="tablist" aria-label={t.themes.title}>
            {t.themes.labels.map((label, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={index === i}
                className={index === i ? 'active' : ''}
                onClick={() => setIndex(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </header>
        {/* key: the new picture fades in after a click */}
        <div key={index} className="fade-in">
          <Laptop name={themeShots[index]} alt={t.themes.altPrefix + t.themes.labels[index]} />
        </div>
      </div>
    </section>
  )
}

function Download() {
  const { t, lang } = useLang()
  const links = useLinks()
  const [platform, setPlatform] = useState<Platform>(detectPlatform)
  const text = t.download.platforms[platform]
  const apk = primaryFile('android')

  return (
    <section id="download" className="section section-deep">
      <div className="wrap">
        <header className="sec-head">
          <h2>{t.download.title(VERSION)}</h2>
          <p>{t.download.lead}</p>
        </header>
        <div className="tabs" role="tablist" aria-label={t.nav.download}>
          {PLATFORMS.map((p) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={platform === p}
              className={platform === p ? 'active' : ''}
              onClick={() => setPlatform(p)}
            >
              {t.download.platforms[p].name}
            </button>
          ))}
        </div>
        <div key={platform} className="download fade-in">
          <div className="files">
            {filesFor(platform).map((f) => (
              <a key={f.file} href={downloadUrl(latest, f)} className={`file ${f.primary ? 'primary' : ''}`}>
                <span className="file-text">
                  <strong>{t.download.kinds[f.kind].label}</strong>
                  <span>{t.download.kinds[f.kind].note}</span>
                </span>
                <span className="file-size">{formatSize(f.bytes, lang)}</span>
              </a>
            ))}
            <p className="req">{text.requirements}</p>
            {platform === 'android' && (
              <div className="qr-card">
                <QrCode text={downloadUrl(latest, apk)} label={t.download.qr.title} />
                <div>
                  <h3>{t.download.qr.title}</h3>
                  <p>{t.download.qr.text}</p>
                </div>
              </div>
            )}
          </div>
          <div className="install">
            <h3>{t.download.install}</h3>
            <ol>
              {text.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            {text.code && <CodeBlock code={text.code} />}
          </div>
        </div>
        <p className="all-versions">
          <a href={links.downloads}>{t.download.allVersions}</a>
        </p>
      </div>
    </section>
  )
}

function Faq() {
  const { t } = useLang()
  return (
    <section id="faq" className="section">
      <div className="wrap faq-wrap">
        <header className="sec-head">
          <h2>{t.faq.title}</h2>
        </header>
        <div>
          {t.faq.items.map((f, i) => (
            <details key={i} className="faq">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
