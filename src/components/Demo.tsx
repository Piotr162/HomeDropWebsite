import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { useLang } from '../contexts'
import { Logo } from './ui'
import './Demo.css'

// A small, self-contained simulation of HomeDrop: a PC window and a phone side by side,
// joined by an "encrypted link" that packets fly along. Nothing is sent anywhere.

type Mode = 'clipboard' | 'file' | 'alert'
type LinkState = 'idle' | 'busy' | 'broken'

/** setTimeout that is cancelled when the component goes away. */
function useLater() {
  const ids = useRef<number[]>([])
  useEffect(() => {
    const list = ids.current
    return () => list.forEach(clearTimeout)
  }, [])
  return useCallback((fn: () => void, ms: number) => {
    ids.current.push(window.setTimeout(fn, ms))
  }, [])
}

function Frame({
  pc,
  phone,
  packet,
  link = 'idle',
  lockScreen = false,
}: {
  pc: ReactNode
  phone: ReactNode
  packet: number
  link?: LinkState
  lockScreen?: boolean
}) {
  const { t } = useLang()
  return (
    <div className="demo">
      <div className="demo-pc">
        <div className="demo-pc-bar">
          <span className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="demo-pc-title">
            <Logo size={16} /> HomeDrop · {t.demo.pcName}
          </span>
          <span className={`demo-status ${link === 'broken' ? 'off' : ''}`}>{t.demo.phoneName}</span>
        </div>
        <div className="demo-pc-body">{pc}</div>
      </div>

      <div className={`demo-link ${link}`} aria-hidden="true">
        <span className="demo-line" />
        <span className="demo-lock">{link === 'broken' ? '✕' : '🔒'}</span>
        {packet > 0 && <span key={packet} className="demo-packet" />}
      </div>

      <div className="demo-phone">
        <div className="demo-phone-screen">
          <div className="demo-statusbar" aria-hidden="true">
            <span>9:41</span>
            <span>{link === 'broken' ? '⚠' : '📶'} 🔋</span>
          </div>
          {lockScreen ? (
            phone
          ) : (
            <>
              <div className="demo-app-head">
                <Logo size={20} />
                <strong>HomeDrop</strong>
                <span className={`demo-status ${link === 'broken' ? 'off' : ''}`}>{t.demo.pcName}</span>
              </div>
              <div className="demo-phone-body">{phone}</div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// ------------------------------------------------------------------ clipboard
function ClipboardDemo() {
  const { t } = useLang()
  const c = t.demo.clipboard
  const later = useLater()
  const [text, setText] = useState(c.initial)
  const [items, setItems] = useState<{ id: number; text: string }[]>([])
  const [packet, setPacket] = useState(0)
  const [copied, setCopied] = useState<number | null>(null)
  const nextId = useRef(1)

  const send = () => {
    const value = text.trim()
    if (!value) return
    const id = nextId.current++
    setPacket((p) => p + 1)
    setText('')
    later(() => setItems((list) => [{ id, text: value }, ...list].slice(0, 3)), 650)
  }

  const copy = async (id: number, value: string) => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Not allowed here: still show the feedback, it is a demo.
    }
    setCopied(id)
    later(() => setCopied((cur) => (cur === id ? null : cur)), 1500)
  }

  return (
    <Frame
      packet={packet}
      pc={
        <div className="demo-form">
          <label htmlFor="demo-text">{c.label}</label>
          <textarea
            id="demo-text"
            value={text}
            rows={3}
            maxLength={140}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                send()
              }
            }}
          />
          <div className="demo-actions">
            <span className="demo-hint">{c.hint}</span>
            <button type="button" className="demo-btn" onClick={send} disabled={!text.trim()}>
              {c.send}
            </button>
          </div>
        </div>
      }
      phone={
        items.length === 0 ? (
          <p className="demo-empty">{c.empty}</p>
        ) : (
          <ul className="demo-list" aria-live="polite">
            {items.map((it) => (
              <li key={it.id} className="demo-item pop">
                <span className="demo-meta">↓ {c.from}</span>
                <p>{it.text}</p>
                <button type="button" className="demo-btn small" onClick={() => copy(it.id, it.text)}>
                  {copied === it.id ? `${c.copied} ✓` : c.copy}
                </button>
              </li>
            ))}
          </ul>
        )
      }
    />
  )
}

// ------------------------------------------------------------------ file transfer
const FILE_MB = 248

function FileDemo() {
  const { t } = useLang()
  const f = t.demo.file
  const later = useLater()
  const [phase, setPhase] = useState<'idle' | 'sending' | 'dropped' | 'done'>('idle')
  const [progress, setProgress] = useState(0)
  const [resumed, setResumed] = useState(false)
  const done = useRef(0)

  useEffect(() => {
    if (phase !== 'sending') return
    const id = setInterval(() => {
      done.current = Math.min(100, done.current + 0.9)
      setProgress(done.current)
      if (done.current >= 100) setPhase('done')
    }, 50)
    return () => clearInterval(id)
  }, [phase])

  const send = () => {
    done.current = 0
    setProgress(0)
    setResumed(false)
    setPhase('sending')
  }

  const drop = () => {
    setPhase('dropped')
    later(() => {
      setResumed(true)
      setPhase('sending')
    }, 1800)
  }

  const mb = Math.round((progress / 100) * FILE_MB)
  const status = (receiving: boolean) => {
    if (phase === 'dropped') return f.reconnecting
    if (phase === 'done') return receiving ? f.done : '✓'
    if (resumed) return f.resumed
    return receiving ? f.receiving : f.sending
  }

  const bar = (
    <div className={`demo-progress ${phase}`} role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${progress}%` }} />
    </div>
  )

  return (
    <Frame
      packet={0}
      link={phase === 'sending' ? 'busy' : phase === 'dropped' ? 'broken' : 'idle'}
      pc={
        <div className="demo-form">
          <label>{f.title}</label>
          <div className="demo-file">
            <span className="demo-file-icon" aria-hidden="true">
              🗜️
            </span>
            <span>
              <strong>{f.file}</strong>
              <small>
                {phase === 'idle' ? f.size : `${mb} / ${FILE_MB} MB`}
                {phase !== 'idle' && ` · ${status(false)}`}
              </small>
            </span>
          </div>
          {phase !== 'idle' && bar}
          <div className="demo-actions">
            <span className="demo-hint">{f.hint}</span>
            {phase === 'idle' && (
              <button type="button" className="demo-btn" onClick={send}>
                {f.send}
              </button>
            )}
            {(phase === 'sending' || phase === 'dropped') && (
              <button type="button" className="demo-btn danger" onClick={drop} disabled={phase === 'dropped'}>
                📡 {f.drop}
              </button>
            )}
            {phase === 'done' && (
              <button type="button" className="demo-btn ghost" onClick={send}>
                ↻ {f.again}
              </button>
            )}
          </div>
        </div>
      }
      phone={
        phase === 'idle' ? (
          <p className="demo-empty">📥</p>
        ) : (
          <div className={`demo-item ${phase === 'done' ? 'ok' : ''}`}>
            <span className="demo-meta">↓ {t.demo.pcName}</span>
            <p>
              <strong>{f.file}</strong>
            </p>
            {bar}
            <span className={`demo-meta ${phase === 'dropped' ? 'warn' : phase === 'done' ? 'good' : ''}`} aria-live="polite">
              {status(true)}
            </span>
          </div>
        )
      }
    />
  )
}

// ------------------------------------------------------------------ alert
function AlertDemo() {
  const { t, lang } = useLang()
  const a = t.demo.alert
  const later = useLater()
  const [lines, setLines] = useState(0)
  const [phase, setPhase] = useState<'idle' | 'running' | 'sent'>('idle')
  const [packet, setPacket] = useState(0)

  const run = () => {
    setLines(0)
    setPhase('running')
    const step = 550
    a.lines.forEach((_, i) => later(() => setLines(i + 1), step * (i + 1)))
    const end = step * a.lines.length
    later(() => setPacket((p) => p + 1), end + 350)
    later(() => setPhase('sent'), end + 1000)
  }

  const [date] = useState(() => new Date().toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long' }))

  return (
    <Frame
      packet={packet}
      lockScreen
      pc={
        <div className="demo-form">
          <label>{a.terminal}</label>
          <div className="demo-term" aria-live="polite">
            {a.lines.slice(0, lines).map((l, i) => (
              <div key={i} className={l.startsWith('✓') ? 'good' : l.startsWith('$') ? 'cmd' : ''}>
                {l}
              </div>
            ))}
            {phase !== 'sent' && <span className="caret" aria-hidden="true" />}
          </div>
          <div className="demo-actions">
            <span className="demo-hint">{phase === 'sent' ? `💤 ${a.away}` : ''}</span>
            <button
              type="button"
              className={`demo-btn ${phase === 'sent' ? 'ghost' : ''}`}
              onClick={run}
              disabled={phase === 'running'}
            >
              {phase === 'sent' ? `↻ ${a.again}` : `▶ ${a.run}`}
            </button>
          </div>
        </div>
      }
      phone={
        <div className="demo-lockscreen">
          <div className="demo-clock">9:41</div>
          <div className="demo-date">{date}</div>
          {phase === 'sent' ? (
            <div className="demo-notif" role="status">
              <div className="demo-notif-head">
                <Logo size={16} />
                <span>{a.app}</span>
                <span>· {a.now}</span>
              </div>
              <strong>{a.notifTitle}</strong>
              <p>{a.notifText}</p>
            </div>
          ) : (
            <p className="demo-empty light">{a.empty}</p>
          )}
        </div>
      }
    />
  )
}

// ------------------------------------------------------------------ section
export function Demo() {
  const { t } = useLang()
  const [mode, setMode] = useState<Mode>('clipboard')
  const modes: Mode[] = ['clipboard', 'file', 'alert']

  return (
    <div className="demo-wrap">
      <div className="tabs" role="tablist" aria-label={t.demo.eyebrow}>
        {modes.map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            className={mode === m ? 'active' : ''}
            onClick={() => setMode(m)}
          >
            {t.demo.tabs[m]}
          </button>
        ))}
      </div>
      <div role="tabpanel">
        {mode === 'clipboard' && <ClipboardDemo />}
        {mode === 'file' && <FileDemo />}
        {mode === 'alert' && <AlertDemo />}
      </div>
    </div>
  )
}
