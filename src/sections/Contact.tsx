import type { Copy } from '../i18n'
import { art, profile } from '../content/portfolio'

export function Contact({ t }: { t: Copy }) {
  return (
    <footer id="contact" className="footer" aria-labelledby="contact-title">
      <h2 className="section-title" id="contact-title">
        {t.contact}
      </h2>
      <div className="contact-center">
        <img className="contact-watermark" src={art('setsuke-orbit.webp')} alt="" />
        {profile.email && (
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        )}
        <div className="footer-links">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <img src={art('github.webp')} alt="GitHub — Setsuke" width="48" height="48" loading="lazy" />
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <img
                src={art('linkedin.webp')}
                alt="LinkedIn — Sergio Alva"
                width="48"
                height="48"
                loading="lazy"
              />
            </a>
          )}
        </div>
      </div>
      <div className="contact-credits meta">
        <span>{t.credits}</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  )
}
