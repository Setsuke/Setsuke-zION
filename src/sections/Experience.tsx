import type { CSSProperties } from 'react'
import type { Copy } from '../i18n'

export function Experience({ t }: { t: Copy }) {
  return (
    <section className="section editorial" id="experience" aria-labelledby="experience-title">
      <h2 className="section-title" id="experience-title">
        {t.work}
      </h2>
      <article className="editorial-row timeline-entry">
        <div className="timeline-track" aria-hidden="true">
          <svg width="14" height="100%">
            <line x1="7" x2="7" y2="100%" stroke="currentColor" pathLength="1" />
            <circle cx="7" cy="0" r="5" fill="currentColor" />
            <circle cx="7" cy="100%" r="5" fill="var(--paper)" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
        <div className="timeline-company">
          <h3>ZyTrust</h3>
          <p className="meta">{t.zytrustDate}</p>
        </div>
        <div>
          <h4>{t.zytrustRole}</h4>
          <ul>
            {t.zytrustBody.map((task, index) => (
              <li key={task} style={{ '--order': index } as CSSProperties}>
                {task}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  )
}
