import type { Copy } from '../i18n'
import { education } from '../content/portfolio'

export function Education({ t }: { t: Copy }) {
  return (
    <section className="section editorial" id="education" aria-labelledby="education-title">
      <h2 className="section-title" id="education-title">
        {t.education}
      </h2>
      <article className="editorial-row">
        <div>
          <h3>{education.masters.institution}</h3>
          <p className="meta">
            {education.masters.years} · {t.uk}
          </p>
        </div>
        <div>
          <h4>{t.masters}</h4>
          <p>{t.mastersBody}</p>
        </div>
      </article>
      <article className="editorial-row">
        <div>
          <h3>{education.bachelors.institution}</h3>
          <p className="meta">
            {education.bachelors.years} · {t.peru}
          </p>
        </div>
        <div>
          <h4>{t.bachelors}</h4>
        </div>
      </article>
    </section>
  )
}
