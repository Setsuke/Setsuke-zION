import { motion } from '../../content/motion'
import { useEffect, useRef, useState } from 'react'
import { projects } from '../../content/portfolio'
import type { Copy } from '../../i18n'
import { ProjectStage } from './ProjectStage'
import { useChangeSound } from '../../audio/useChangeSound'

type ProjectsProps = {
  t: Copy
  dark: boolean
  reduced: boolean
  soundEnabled: boolean
}

export function Projects({ t, dark, reduced, soundEnabled }: ProjectsProps) {
  const [selected, setSelected] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const [foreground, setForeground] = useState(!document.hidden)
  const viewport = useRef<HTMLDivElement>(null)
  useChangeSound(selected, soundEnabled, 'project')

  useEffect(() => {
    const node = viewport.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView((entry?.intersectionRatio ?? 0) >= 0.35),
      { threshold: 0.35 },
    )
    observer.observe(node)
    const update = () => setForeground(!document.hidden)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  const autoplay = !reduced && !paused
  useEffect(() => {
    if (!autoplay || hovered || focused || !inView || !foreground) return
    const timer = window.setTimeout(
      () => setSelected((value) => (value + 1) % projects.length),
      motion.projects.autoplay,
    )
    return () => window.clearTimeout(timer)
  }, [autoplay, selected, hovered, focused, inView, foreground])

  function choose(index: number) {
    setSelected((index + projects.length) % projects.length)
    setPaused(true)
  }

  return (
    <section className="projects section" id="projects" aria-labelledby="projects-title">
      <h2 className="section-title" id="projects-title">
        {t.projects}
      </h2>
      <div
        className="project-grid"
        ref={viewport}
        onPointerEnter={(event) => {
          if (event.pointerType === 'mouse') setHovered(true)
        }}
        onPointerLeave={() => setHovered(false)}
        onFocusCapture={() => setFocused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false)
        }}
      >
        <div className="stage-space">
          <ProjectStage index={selected} dark={dark} reduced={reduced} />
        </div>
        <div className="project-copy">
          <div aria-live={autoplay ? 'off' : 'polite'} aria-atomic="true" className="project-details">
            {projects.map((project, index) => {
              const text = t.project[project.id]
              return (
                <div
                  className="project-detail"
                  key={project.id}
                  aria-hidden={index !== selected}
                  inert={index !== selected}
                >
                  <p className="meta project-status">{text.category}</p>
                  <h3>{text.title}</h3>
                  <p>{text.description}</p>
                  <ul className="project-tech">
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech === 'visualisation' ? t.visualisation : tech}</li>
                    ))}
                  </ul>
                  <a href={project.link} aria-label={`GitHub — ${text.title}`}>
                    GitHub ↗
                  </a>
                </div>
              )
            })}
          </div>
          <div className="project-controls">
            <button type="button" aria-label={t.previous} onClick={() => choose(selected - 1)}>
              ←
            </button>
            <button type="button" aria-label={t.next} onClick={() => choose(selected + 1)}>
              →
            </button>
          </div>
        </div>
      </div>
      <div className="project-index" role="group" aria-label={t.projectList}>
        {projects.map((item, index) => (
          <button type="button" key={item.id} onClick={() => choose(index)} aria-pressed={selected === index}>
            <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            {t.project[item.id].title}
          </button>
        ))}
      </div>
    </section>
  )
}
