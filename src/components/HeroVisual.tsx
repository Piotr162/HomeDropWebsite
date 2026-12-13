import { useRef, type PointerEvent } from 'react'
import { prefersReducedMotion, useLang } from '../contexts'
import { Laptop, Phone } from './ui'

/** The hero's laptop + phone, tilting in 3D after the pointer (desktop only). */
export function HeroVisual() {
  const { t } = useLang()
  const stage = useRef<HTMLDivElement>(null)

  const move = (e: PointerEvent) => {
    const el = stage.current
    if (!el || e.pointerType !== 'mouse' || prefersReducedMotion()) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 10).toFixed(2)}deg`)
    el.style.setProperty('--px', `${(x * 24).toFixed(1)}px`)
    el.style.setProperty('--py', `${(y * 18).toFixed(1)}px`)
  }

  const leave = () => {
    const el = stage.current
    if (!el) return
    for (const p of ['--rx', '--ry', '--px', '--py']) el.style.removeProperty(p)
  }

  return (
    <div className="hero-stage" onPointerMove={move} onPointerLeave={leave}>
      <div ref={stage} className="hero-visual tilt">
        <Laptop name="pc-clipboard" alt={t.hero.pcAlt} />
        <Phone name="phone-live-screen" alt={t.hero.phoneAlt} />
      </div>
    </div>
  )
}
