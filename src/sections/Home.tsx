import type { CSSProperties } from 'react'
import { motion } from '../content/motion'
import type { Copy } from '../i18n'
import { SetsukeMorph } from '../components/animations/SetsukeMorph'
import { profile } from '../content/portfolio'

export function Home({
  t,
  dark,
  reduced,
  intro,
}: {
  t: Copy
  dark: boolean
  reduced: boolean
  intro: boolean
}) {
  return (
    <section
      className={intro ? 'hero hero-waiting' : 'hero'}
      style={{ '--entry-time': motion.home.entrance + 'ms' } as CSSProperties}
      aria-labelledby="hero-title"
    >
      <div className="hero-copy">
        <div className="hero-name">
          <h1 id="hero-title">
            Sergio
            <br />
            Alva
          </h1>
        </div>
        <p className="hero-role">{t.role}</p>
        <p className="hero-description">{t.intro}</p>
        {profile.cv && (
          <div className="hero-links">
            <a href={profile.cv} download>
              {t.cv}
            </a>
          </div>
        )}
      </div>
      <SetsukeMorph dark={dark} reduced={reduced} waiting={intro} />
    </section>
  )
}
