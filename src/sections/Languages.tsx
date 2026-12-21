import { useEffect, useState } from 'react'
import type { Copy } from '../i18n'

const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
const frames = 14

function scramble(label: string, frame: number) {
  const resolved = Math.floor((label.length * frame) / frames)
  return (
    label.slice(0, resolved) +
    Array.from(
      { length: label.length - resolved },
      () => alphabet[Math.floor(Math.random() * alphabet.length)],
    ).join('')
  )
}

function DecodedLabel({ label, order }: { label: string; order: number }) {
  const [text, setText] = useState(() => scramble(label, 0))

  useEffect(() => {
    let frame = 0
    function advance() {
      frame++
      setText(scramble(label, frame))
      if (frame < frames) timer = window.setTimeout(advance, 90)
    }
    let timer = window.setTimeout(advance, 180 + order * 220)
    return () => window.clearTimeout(timer)
  }, [label, order])

  if (text === label) return <dt>{label}</dt>
  return (
    <dt className="decoding">
      <span className="decode-source">{label}</span>
      <span className="decode-display" aria-hidden="true">
        {text}
      </span>
    </dt>
  )
}

export function Languages({ t, reduced }: { t: Copy; reduced: boolean }) {
  return (
    <section className="section language-block" id="languages" aria-labelledby="languages-title">
      <h2 className="section-title" id="languages-title">
        {t.languages}
      </h2>
      <dl>
        {t.levels.map(([label, value, code], order) => (
          <div key={label}>
            {reduced ? <dt>{label}</dt> : <DecodedLabel label={label} order={order} />}
            <dd>
              {value}
              {code && <strong>{code}</strong>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
