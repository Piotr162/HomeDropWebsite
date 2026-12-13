import { useEffect, useMemo, useRef, useState } from 'react'
import { Demo } from './components/Demo'
import { HeroVisual } from './components/HeroVisual'
import { CodeBlock, LangSwitch, Laptop, Logo, Phone, QrCode, Reveal, SpotlightGrid } from './components/ui'
import { PLATFORMS, REPO, VERSION, detectPlatform, downloadUrl, platformFiles, themeShots, type Platform } from './content'
import { LANGS, LangContext, LightboxContext, applyLang, initialLang, useLang, type Lang } from './contexts'
import './App.css'

export default function App() {
  const [lang, setLang] = useState<Lang>(initialLang)
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => applyLang(lang), [lang])

  useEffect(() => {
    if (lightbox) dialog.current?.showModal()
    else dialog.current?.close()
  }, [lightbox])

  const langState = useMemo(() => ({ lang, setLang, t: LANGS[lang] }), [lang])
  const t = langState.t

  return (
    <LangContext.Provider value={langState}>
      <LightboxContext.Provider value={(src, alt) => setLightbox({ src, alt })}>
        <Nav />
        <main id="top">
          <Hero />
          <Features />
          <section id="demo" className="section alt">
            <div className="wrap">
              <Reveal className="section-head">
                <p className="eyebrow">{t.demo.eyebrow}</p>
                <h2>{t.demo.title}</h2>
                <p className="lead">{t.demo.lead}</p>
              </Reveal>
              <Reveal>
                {/* key: a new language starts the simulation fresh, with texts in that language */}
                <Demo key={lang} />
              </Reveal>
            </div>
          </section>
          <Showcases />
          <How />
          <Security />
          <Themes />
          <Download />
          <Faq />
        </main>
        <Footer />

        <dialog ref={dialog} className="lightbox" onClose={() => setLightbox(null)} onClick={() => setLightbox(null)}>
          {lightbox && <img src={lightbox.src} alt={lightbox.alt} />}
          <button type="button" className="lightbox-close" aria-label={t.ui.close}>
            ✕
          </button>
        </dialog>
      </LightboxContext.Provider>
    </LangContext.Provider>
  )
}

function Nav() {
  const { t } = useLang()
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href="#top" className="brand">
          <Logo size={32} />
          <span>HomeDrop</span>
        </a>
        <nav aria-label="Main">
          <a href="#features">{t.nav.features}</a>
          <a href="#demo">{t.nav.demo}</a>
          <a href="#how">{t.nav.how}</a>
          <a href="#security">{t.nav.security}</a>
          <a href="#faq">{t.nav.faq}</a>
        </nav>
        <LangSwitch />
        <a href="#download" className="btn btn-small">
          {t.nav.download}
        </a>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  )
}

function Hero() {
  const { t } = useLang()
  const [platform] = useState<Platform>(detectPlatform)
  const primary = platformFiles[platform].findIndex((f) => f.primary)
  const file = platformFiles[platform][primary]
  const label = t.download.platforms[platform].files[primary].label

  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-text">
          <p className="pill">
            <span className="dot" /> {t.hero.pill(VERSION)}
          </p>
          <h1>
            {t.hero.titleA} <br />
            <span className="grad">{t.hero.titleB}</span>
          </h1>
          <p className="lead">{t.hero.lead}</p>
          <div className="cta">
            <a href={downloadUrl(file.file)} className="btn">
              {t.hero.downloadFor[platform]}
              <small>
                {label} · {file.size}
              </small>
            </a>
            <a href="#download" className="btn btn-ghost">
              {t.hero.otherPlatforms}
            </a>
          </div>
          <ul className="badges">
            {t.hero.badges.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
        <HeroVisual />
      </div>
    </section>
  )
}

function Features() {
  const { t } = useLang()
  return (
    <section id="features" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{t.features.eyebrow}</p>
          <h2>{t.features.title}</h2>
        </Reveal>
        <SpotlightGrid className="grid">
          {t.features.items.map((f, i) => (
            <Reveal key={i} delay={(i % 4) * 70}>
              <article className="card">
                <div className="card-icon" aria-hidden="true">
                  {f.icon}
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            </Reveal>
          ))}
        </SpotlightGrid>
      </div>
    </section>
  )
}

function Showcases() {
  const { t } = useLang()
  return (
    <>
      {t.showcases.map((s, i) => (
        <section key={s.id} id={s.id} className={`section showcase ${i % 2 ? 'flip' : ''}`}>
          <div className="wrap showcase-inner">
            <Reveal className="showcase-text">
              <p className="eyebrow">{s.eyebrow}</p>
              <h2>{s.title}</h2>
              <p className="lead">{s.text}</p>
              <ul className="checks">
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {s.code && <CodeBlock code={s.code} />}
            </Reveal>
            <Reveal className="showcase-visual" delay={120}>
              <Laptop name={s.pc} alt={`${s.eyebrow} ${t.ui.onPc}`} />
              <Phone name={s.phone} alt={`${s.eyebrow} ${t.ui.onPhone}`} />
            </Reveal>
          </div>
        </section>
      ))}
    </>
  )
}

function How() {
  const { t } = useLang()
  const d = t.how.diagram
  return (
    <section id="how" className="section alt">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{t.how.eyebrow}</p>
          <h2>{t.how.title}</h2>
        </Reveal>
        <div className="how">
          <ol className="steps">
            {t.how.steps.map((s, i) => (
              <li key={i}>
                <Reveal className="step" delay={i * 120}>
                  <span className="step-no">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal delay={150}>
            <Laptop name="pc-devices-pair-qr" alt={t.how.qrAlt} />
          </Reveal>
        </div>
        <Reveal>
          <div className="diagram" role="img" aria-label={`${d.phone} ⇄ ${d.pc}: ${d.link}`}>
            <div className="node">
              <strong>{d.phone}</strong>
              <span>{d.phoneSub}</span>
            </div>
            <div className="link">
              <i className="packet right" />
              <i className="packet left" />
              <span>{d.link}</span>
            </div>
            <div className="node">
              <strong>{d.pc}</strong>
              <span>{d.pcSub}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Security() {
  const { t } = useLang()
  return (
    <section id="security" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{t.security.eyebrow}</p>
          <h2>{t.security.title}</h2>
        </Reveal>
        <SpotlightGrid className="grid grid-3">
          {t.security.items.map((s, i) => (
            <Reveal key={i} delay={(i % 3) * 80}>
              <article className="card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            </Reveal>
          ))}
        </SpotlightGrid>
      </div>
    </section>
  )
}

function Themes() {
  const { t } = useLang()
  const [index, setIndex] = useState(0)
  return (
    <section id="themes" className="section alt">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{t.themes.eyebrow}</p>
          <h2>{t.themes.title}</h2>
          <p className="lead">{t.themes.lead}</p>
        </Reveal>
        <div className="tabs" role="tablist" aria-label={t.themes.eyebrow}>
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
        <Reveal className="theme-view">
          {/* key: the new picture fades in */}
          <div key={index} className="fade-in">
            <Laptop name={themeShots[index]} alt={t.themes.altPrefix + t.themes.labels[index]} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Download() {
  const { t } = useLang()
  const [platform, setPlatform] = useState<Platform>(detectPlatform)
  const text = t.download.platforms[platform]

  return (
    <section id="download" className="section">
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{t.download.eyebrow(VERSION)}</p>
          <h2>{t.download.title}</h2>
          <p className="lead">{t.download.lead}</p>
        </Reveal>
        <div className="tabs" role="tablist" aria-label={t.download.title}>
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
            {platformFiles[platform].map((f, i) => (
              <a key={f.file} href={downloadUrl(f.file)} className={`file ${f.primary ? 'primary' : ''}`}>
                <span className="file-icon" aria-hidden="true">
                  ⬇
                </span>
                <span className="file-text">
                  <strong>{text.files[i].label}</strong>
                  <span>
                    {text.files[i].note} · {f.size}
                  </span>
                </span>
              </a>
            ))}
            <p className="req">{text.requirements}</p>
            {platform === 'android' && (
              <div className="qr-card">
                <QrCode text={downloadUrl(platformFiles.android[0].file)} label={t.download.qr.title} />
                <div>
                  <h3>📱 {t.download.qr.title}</h3>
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
        <p className="all-releases">
          <a href={`${REPO}/releases`}>{t.download.allReleases}</a>
        </p>
      </div>
    </section>
  )
}

function Faq() {
  const { t } = useLang()
  return (
    <section id="faq" className="section alt">
      <div className="wrap narrow">
        <Reveal className="section-head">
          <p className="eyebrow">{t.faq.eyebrow}</p>
          <h2>{t.faq.title}</h2>
        </Reveal>
        {t.faq.items.map((f, i) => (
          <details key={i} className="faq">
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <a href="#top" className="brand">
          <Logo size={28} />
          <span>HomeDrop</span>
        </a>
        <p>{t.footer.tagline}</p>
        <LangSwitch />
        <a href={REPO}>GitHub</a>
      </div>
    </footer>
  )
}
