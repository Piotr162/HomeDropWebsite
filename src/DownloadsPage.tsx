import { Shell } from './components/Shell'
import { CodeBlock, CopyButton } from './components/ui'
import { downloadUrl, formatDate, formatSize } from './content'
import { useLang, useLinks } from './contexts'
import { releases, type Release } from './releases'
import './App.css'
import './DownloadsPage.css'

export default function DownloadsPage() {
  return (
    <Shell page="downloads">
      <Versions />
    </Shell>
  )
}

function Versions() {
  const { t } = useLang()
  const links = useLinks()
  const d = t.downloads
  const allBeta = releases.every((r) => r.stage === 'beta')

  return (
    <div className="wrap versions">
      <header className="versions-head">
        <h1>{d.title}</h1>
        <p>{d.lead}</p>
        {allBeta && (
          <p className="versions-beta">
            <span className="strip-mark" aria-hidden="true" />
            {d.betaNote} <a href={links.section('beta')}>{d.betaLink}</a>
          </p>
        )}
      </header>

      <ol className="release-list">
        {releases.map((r, i) => (
          <li key={r.version}>
            <ReleaseEntry release={r} newest={i === 0} />
          </li>
        ))}
      </ol>

      <section className="verify" aria-labelledby="verify-title">
        <h2 id="verify-title">{d.verifyTitle}</h2>
        <p>{d.verifyText}</p>
        <div className="verify-cmds">
          <div>
            <h3>{d.verifyWindows}</h3>
            <CodeBlock code={`Get-FileHash .\\${releases[0].files[0].file} -Algorithm SHA256`} />
          </div>
          <div>
            <h3>{d.verifyLinux}</h3>
            <CodeBlock code={`sha256sum ${releases[0].files.find((f) => f.platform === 'linux')?.file ?? ''}`} />
          </div>
        </div>
      </section>
    </div>
  )
}

function ReleaseEntry({ release: r, newest }: { release: Release; newest: boolean }) {
  const { t, lang } = useLang()
  const d = t.downloads
  const notes = r.notes[lang]
  const count = notes.sections.reduce((n, s) => n + s.items.length, 0)

  const body = (
    <>
      <ReleaseFiles release={r} />
      <div className="release-notes">
        <h3>{d.notesTitle}</h3>
        <div className="note-groups">
          {notes.sections.map((s) => (
            <section key={s.title} className={`note-group ${s.kind}`}>
              <h4>{s.title}</h4>
              <ul>
                {s.items.map((n) => (
                  <li key={n.title}>
                    <strong>{n.title}</strong>
                    {n.text && <p>{n.text}</p>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  )

  return (
    <article className="release" id={`v${r.version}`} aria-labelledby={`v${r.version}-title`}>
      <header className="release-head">
        <h2 id={`v${r.version}-title`}>
          <a href={`#v${r.version}`}>{r.version}</a>
        </h2>
        <div className="release-meta">
          {newest && <span className="tag tag-new">{d.latest}</span>}
          <span className={`tag ${r.stage === 'beta' ? 'tag-beta' : 'tag-stable'}`}>{d.stage[r.stage]}</span>
          <time dateTime={r.date}>{d.released(formatDate(r.date, lang))}</time>
        </div>
      </header>
      <p className="release-summary">{notes.summary}</p>
      {newest ? (
        body
      ) : (
        <details className="release-older">
          <summary>{d.showOlder(count)}</summary>
          {body}
        </details>
      )}
    </article>
  )
}

function ReleaseFiles({ release: r }: { release: Release }) {
  const { t, lang } = useLang()
  const d = t.downloads
  return (
    <div className="release-files">
      <h3>{d.filesTitle}</h3>
      <table>
        <thead>
          <tr>
            <th scope="col">{d.cols.platform}</th>
            <th scope="col">{d.cols.file}</th>
            <th scope="col">{d.cols.size}</th>
            <th scope="col">{d.cols.sha}</th>
            <th scope="col">
              <span className="sr-only">{d.get}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {r.files.map((f) => (
            <tr key={f.file}>
              <td data-label={d.cols.platform}>{t.download.platforms[f.platform].name}</td>
              <td data-label={d.cols.file}>
                <span className="pkg">{t.download.kinds[f.kind].label}</span>
                <span className="fname">{f.file}</span>
              </td>
              <td data-label={d.cols.size} className="num">
                {formatSize(f.bytes, lang)}
              </td>
              <td data-label={d.cols.sha}>
                <span className="sha" title={f.sha256}>
                  {f.sha256.slice(0, 16)}…
                </span>
                <CopyButton text={f.sha256} label={d.copySha} done={d.shaCopied} className="small" />
              </td>
              <td>
                <a className="btn btn-small" href={downloadUrl(r, f)}>
                  {d.get}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
