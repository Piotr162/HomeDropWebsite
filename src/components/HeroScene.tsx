import { useState } from 'react'
import { useLang } from '../contexts'
import { Laptop, Phone } from './ui'

/**
 * The hero's picture of what HomeDrop is: a photo goes from the PC straight to the phone
 * along one direct line, while the usual detour through a cloud server stays unused.
 * Plays once on load; the ↻ button plays it again.
 */
export function HeroScene() {
  const { t } = useLang()
  const s = t.hero.scene
  const [run, setRun] = useState(0)

  return (
    <figure className="scene">
      <figcaption className="sr-only">{s.label}</figcaption>

      <div className="scene-pc">
        <Laptop name="pc-queue-files" alt={t.hero.pcAlt} />
      </div>

      <div className="scene-link" key={run}>
        <svg className="scene-detour" viewBox="0 0 200 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 118 C 20 20, 70 8, 100 8 C 130 8, 180 20, 198 118" />
        </svg>
        <svg className="scene-cloud" viewBox="0 0 48 32" aria-hidden="true">
          <path d="M13 28h22a9 9 0 0 0 1.5-17.9A12 12 0 0 0 13.4 9 9.5 9.5 0 0 0 13 28z" />
          <path className="cross" d="M17 9l14 14M31 9L17 23" />
        </svg>
        <span className="scene-cloud-label">{s.cloud}</span>

        <span className="scene-line" aria-hidden="true" />
        <span className="scene-chip" aria-hidden="true">
          <span className="scene-chip-thumb" />
          <span className="scene-chip-name">beach-sunset.jpg</span>
        </span>
        <span className="scene-direct-label">{s.direct}</span>

        <button type="button" className="scene-replay" onClick={() => setRun((r) => r + 1)} aria-label={s.replay} title={s.replay}>
          ↻
        </button>
      </div>

      <div className="scene-phone">
        <Phone name="phone-remote-photo" alt={t.hero.phoneAlt} />
        <span key={run} className="scene-received" aria-hidden="true">
          {s.received}
        </span>
      </div>
    </figure>
  )
}
