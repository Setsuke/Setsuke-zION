import { useEffect, useRef, type CSSProperties } from 'react'
import type { Copy } from '../../i18n'

import { motion } from '../../content/motion'
const { duration: introDuration, reflection: glintDuration } = motion.welcome
const glintStart = introDuration - glintDuration

function makeFoil() {
  let seed = 832
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  return Array.from({ length: 180 }, (_, i) => ({
    x: ((i % 15) + random()) / 15,
    y: (Math.floor(i / 15) + random()) / 12,
    angle: random() * Math.PI,
    size: 0.25 + random(),
    width: 0.2 + random() * 0.8,
    hue: random() * 360,
    phase: random(),
    cut: random() * 0.85,
  }))
}
const flakes = makeFoil()

export function FoilTransition({
  t,
  page,
  intro,
  setIntro,
}: {
  t: Copy
  page: string
  intro: boolean
  setIntro: (active: boolean) => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const previousPage = useRef(page)

  useEffect(() => {
    if (!intro) return
    const skip = () => setIntro(false)
    const timeout = window.setTimeout(skip, introDuration)
    const events = ['wheel', 'touchstart', 'click', 'keydown', 'focusin']
    events.forEach((event) => window.addEventListener(event, skip))
    return () => {
      clearTimeout(timeout)
      events.forEach((event) => window.removeEventListener(event, skip))
    }
  }, [intro, setIntro])

  useEffect(() => {
    const changed = previousPage.current !== page
    previousPage.current = page
    if (!intro && !changed) return
    const node = canvas.current
    const ctx = node?.getContext('2d')
    if (!node || !ctx) return
    let frame = 0
    const start = performance.now()
    function paint(time: number) {
      if (!node || !ctx) return
      frame = 0
      const w = innerWidth,
        h = innerHeight
      const progress = intro
        ? (time - start - glintStart) / glintDuration
        : (time - start) / motion.sectionReflection
      if (progress <= 0) {
        frame = requestAnimationFrame(paint)
        return
      }
      const strength = (intro ? 1 : 0.78) * Math.sin(Math.PI * progress)
      if (progress >= 1) {
        ctx.clearRect(0, 0, node.width, node.height)
        return
      }
      const scale = Math.min(devicePixelRatio, 1.5)
      if (node.width !== Math.round(w * scale) || node.height !== Math.round(h * scale)) {
        node.width = Math.round(w * scale)
        node.height = Math.round(h * scale)
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      ctx.clearRect(0, 0, w, h)
      const tilt = progress
      const size = Math.min(54, Math.max(21, w / 28))
      for (const f of flakes) {
        const light = Math.cos((f.phase + tilt * 1.4 + f.x - f.y) * Math.PI * 2)
        if (light < -0.35) continue
        const hue = f.hue + tilt * 400
        ctx.save()
        ctx.translate(f.x * w, f.y * h)
        ctx.rotate(f.angle)
        ctx.scale(size * f.size * f.width, size * f.size)
        ctx.globalAlpha = strength * (0.28 + 0.65 * light)
        const glint = ctx.createLinearGradient(0, -0.5, 0.25, 0.5)
        glint.addColorStop(0, 'transparent')
        glint.addColorStop(0.42, `hsl(${hue} 100% 79%)`)
        glint.addColorStop(0.6, `hsl(${hue + 48} 100% 64%)`)
        glint.addColorStop(1, `hsla(${hue + 90} 95% 74% / .18)`)
        ctx.fillStyle = glint
        ctx.beginPath()
        ctx.moveTo(-0.5, -0.5)
        ctx.lineTo(0.5, -0.5 + f.cut)
        ctx.lineTo(0.23, 0.5)
        ctx.lineTo(-0.4, 0.26)
        ctx.fill()
        ctx.restore()
      }
      frame = requestAnimationFrame(paint)
    }
    const timer = window.setTimeout(
      () => {
        frame = requestAnimationFrame(paint)
      },
      intro ? glintStart : 0,
    )
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      ctx.clearRect(0, 0, node.width, node.height)
    }
  }, [page, intro])

  return (
    <div aria-hidden="true">
      {intro && (
        <div className="welcome" style={{ '--intro-duration': introDuration + 'ms' } as CSSProperties}>
          <div>
            <strong>{t.greeting}</strong>
            <span>{t.introduction[0]}</span>
            <span>{t.introduction[1]}</span>
          </div>
        </div>
      )}
      <canvas ref={canvas} className="foil" />
    </div>
  )
}
