import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ISSUES, REPO, VERSION } from '../content'
import { LANGS, LangContext, LightboxContext, applyLang, initialLang, useLang, useLinks, type Lang, type Page } from '../contexts'
import { LangSwitch, Logo } from './ui'

/** Language, lightbox, the test-version strip, navigation and footer around a page. */
export function Shell({ page, children }: { page: Page; children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => applyLang(lang, page), [lang, page])

  useEffect(() => {
    if (lightbox) dialog.current?.showModal()
    else dialog.current?.close()
  }, [lightbox])

  const state = useMemo(() => ({ lang, page, setLang, t: LANGS[lang] }), [lang, page])

  return (
    <LangContext.Provider value={state}>
      <LightboxContext.Provider value={(src, alt) => setLightbox({ src, alt })}>
        <Strip />
        <Nav />
        <main id="top">{children}</main>
        <Footer />
        <dialog ref={dialog} className="lightbox" onClose={() => setLightbox(null)} onClick={() => setLightbox(null)}>
          {lightbox && <img src={lightbox.src} alt={lightbox.alt} />}
          <button type="button" className="lightbox-close" aria-label={state.t.ui.close}>
            ✕
          </button>
        </dialog>
      </LightboxContext.Provider>
    </LangContext.Provider>
  )
}

function Strip() {
  const { t } = useLang()
  const links = useLinks()
  return (
    <div className="strip">
      <div className="wrap strip-inner">
        <span className="strip-mark" aria-hidden="true" />
        <span>{t.strip.text(VERSION)}</span>
        <a href={links.section('beta')}>{t.strip.link}</a>
      </div>
    </div>
  )
}

function Nav() {
  const { t, page } = useLang()
  const links = useLinks()
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a href={links.home} className="brand" aria-label={t.nav.home}>
          <Logo size={30} />
          <span>HomeDrop</span>
        </a>
        <nav aria-label="Main">
          <a href={links.section('features')}>{t.nav.features}</a>
          <a href={links.section('demo')}>{t.nav.demo}</a>
          <a href={links.section('security')}>{t.nav.security}</a>
          <a href={links.downloads} aria-current={page === 'downloads' ? 'page' : undefined}>
            {t.nav.downloads}
          </a>
        </nav>
        <LangSwitch />
        <a href={links.section('download')} className="btn btn-small">
          {t.nav.download}
        </a>
      </div>
      <div className="scroll-progress" aria-hidden="true" />
    </header>
  )
}

function Footer() {
  const { t } = useLang()
  const links = useLinks()
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <a href={links.home} className="brand" aria-label={t.nav.home}>
          <Logo size={26} />
          <span>HomeDrop</span>
        </a>
        <p>{t.footer.tagline}</p>
        <nav aria-label="Footer" className="footer-links">
          <a href={links.downloads}>{t.nav.downloads}</a>
          <a href={ISSUES}>{t.footer.report}</a>
          <a href={REPO}>GitHub</a>
        </nav>
        <LangSwitch />
      </div>
    </footer>
  )
}
