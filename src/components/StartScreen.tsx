import { createClip } from '../audio/sounds'
import { useRef, useState } from 'react'
import { languages, type Copy, type Language } from '../i18n'

type StartScreenProps = {
  t: Copy
  language: Language
  onLanguageChange: (language: Language) => void
  onStart: (audio: HTMLAudioElement | null) => void
}

const codes = Object.keys(languages) as Language[]

export function StartScreen({ t, language, onLanguageChange, onStart }: StartScreenProps) {
  const clip = useRef<HTMLAudioElement | null>(null)
  const [sound, setSound] = useState(false)
  return (
    <main className="start-screen">
      <div className="start-controls">
        <div className="start-languages" role="group" aria-label={t.language}>
          {codes.map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-label={languages[code]}
              title={languages[code]}
              aria-pressed={language === code}
              onClick={() => onLanguageChange(code)}
            >
              {code === 'ja' ? 'JP' : code.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="sound-switch"
          role="switch"
          aria-checked={sound}
          aria-label={t.sound}
          onClick={() => {
            if (!sound && !clip.current) {
              clip.current = createClip('welcome')
            }
            setSound(!sound)
          }}
        >
          {t.sound}
          <span className="sound-track" aria-hidden="true" />
          <span aria-hidden="true">{sound ? 'ON' : 'OFF'}</span>
        </button>
        <button
          type="button"
          className="start-button"
          autoFocus
          onClick={(event) => {
            event.stopPropagation()
            onStart(sound ? clip.current : null)
          }}
        >
          <span aria-hidden="true">▶</span> {t.start}
        </button>
      </div>
    </main>
  )
}
