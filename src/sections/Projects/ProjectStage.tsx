import { useEffect, useRef, useState } from 'react'
import { art, projects } from '../../content/portfolio'
import type { mountPolyhedron } from './polyhedronScene'

export function ProjectStage({ index, dark, reduced }: { index: number; dark: boolean; reduced: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const scene = useRef<ReturnType<typeof mountPolyhedron> | null>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading')
  const settings = useRef({ index, dark, reduced })
  useEffect(() => {
    settings.current = { index, dark, reduced }
  }, [index, dark, reduced])

  useEffect(() => {
    const node = host.current
    if (!node) return
    let cancelled = false
    const fallback = (event: Event) => {
      event.preventDefault()
      setStatus('fallback')
    }
    const recovered = () => {
      scene.current?.theme(settings.current.dark)
      scene.current?.select(settings.current.index, false)
      setStatus('ready')
    }
    node.addEventListener('webglcontextlost', fallback, true)
    node.addEventListener('webglcontextrestored', recovered, true)
    void import('./polyhedronScene')
      .then(({ mountPolyhedron }) => {
        if (cancelled) return
        scene.current = mountPolyhedron(node)
        scene.current.theme(settings.current.dark)
        scene.current.select(settings.current.index, false)
        if (!settings.current.reduced) scene.current.enter()
        setStatus('ready')
      })
      .catch(() => {
        scene.current?.dispose()
        scene.current = null
        if (!cancelled) setStatus('fallback')
      })
    return () => {
      cancelled = true
      node.removeEventListener('webglcontextlost', fallback, true)
      node.removeEventListener('webglcontextrestored', recovered, true)
      scene.current?.dispose()
      scene.current = null
    }
  }, [])
  useEffect(() => {
    scene.current?.select(index, !reduced)
  }, [index, reduced])
  useEffect(() => {
    scene.current?.theme(dark)
  }, [dark])
  return (
    <div className="stage" aria-hidden="true">
      {status === 'fallback' && (
        <div className="stage-fallback">
          <img
            src={art((projects[index] ?? projects[0]).artwork)}
            data-project={projects[index]?.id}
            alt=""
            loading="lazy"
          />
        </div>
      )}
      <div className="stage-canvas" data-ready={status === 'ready'} ref={host} />
    </div>
  )
}
