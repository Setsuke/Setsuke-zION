import { type CSSProperties, useEffect, useRef } from 'react'
import { watchSpectrum } from '../../audio/engine'
import { refocusCurrentPage, pages, type Navigation } from '../../hooks/useNavigation'

export function Pager({
  page,
  labels,
  title,
  visualize,
}: Navigation & { title: string; visualize: boolean }) {
  const tracks = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (visualize && tracks.current) return watchSpectrum(tracks.current)
  }, [visualize])
  const index = pages.indexOf(page)
  const previous = pages[index - 1]
  const next = pages[index + 1] ?? 'top'
  return (
    <nav className="pager shell" aria-label={title}>
      {previous && (
        <a href={'#' + previous} aria-label={labels[previous]}>
          ←<span>{labels[previous]}</span>
        </a>
      )}
      <div className="pager-progress">
        <span>
          {String(index + 1).padStart(2, '0')} / {String(pages.length).padStart(2, '0')}
        </span>
        <div className="pager-tracks" style={{ '--tracks': pages.length } as CSSProperties} ref={tracks}>
          {pages.map((id, position) => (
            <a
              key={id}
              href={'#' + id}
              aria-label={labels[id]}
              aria-current={id === page ? 'page' : undefined}
              onClick={refocusCurrentPage}
              className={position < index ? 'past' : undefined}
            >
              <span aria-hidden="true">{labels[id]}</span>
            </a>
          ))}
        </div>
      </div>
      <a href={'#' + next} aria-label={labels[next]}>
        <span>{labels[next]}</span>→
      </a>
    </nav>
  )
}
