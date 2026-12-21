import { motion } from '../../content/motion'
import { useEffect, useRef, useState } from 'react'
import { art } from '../../content/portfolio'
import { inkColour } from './palette'
import type { MorphRequest } from './morph.worker'

type Props = { dark: boolean; reduced: boolean; waiting: boolean }
type Frame = Extract<MorphRequest, { type: 'frame' }>
const timing = motion.home

async function loadImage(name: string) {
  const image = new Image()
  image.src = art(name)
  await image.decode()
  return image
}

function drawLogo(ctx: CanvasRenderingContext2D, alpha: Uint8ClampedArray, dark: boolean) {
  const pixels = ctx.createImageData(ctx.canvas.width, ctx.canvas.height)
  const [r, g, b] = inkColour(dark)
  for (let i = 0; i < alpha.length; i++) {
    pixels.data[4 * i] = r
    pixels.data[4 * i + 1] = g
    pixels.data[4 * i + 2] = b
    pixels.data[4 * i + 3] = alpha[i]!
  }
  ctx.putImageData(pixels, 0, 0)
}

export function SetsukeMorph({ dark, reduced, waiting }: Props) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [finished, setFinished] = useState(false)
  const [failed, setFailed] = useState(false)
  const theme = useRef(dark)
  const [size] = useState(() => (window.matchMedia('(max-width: 650px)').matches ? 320 : 480))
  const target = useRef<Uint8ClampedArray | null>(null)
  const portraitPixels = useRef<ImageData | null>(null)

  useEffect(() => {
    theme.current = dark
    const ctx = canvas.current?.getContext('2d')
    if (ctx && target.current && (finished || reduced)) drawLogo(ctx, target.current, dark)
  }, [dark, finished, reduced])

  useEffect(() => {
    const ctx = canvas.current?.getContext('2d')
    if (!ctx || finished || failed) return
    let active = true
    let worker: Worker | undefined
    let frame = 0
    let timer = 0

    async function play() {
      const [portrait, logo] = await Promise.all([
        reduced || portraitPixels.current ? null : loadImage('sergio-alva.webp'),
        target.current ? null : loadImage('setsuke-orbit.webp'),
      ])
      if (!ctx || !active) return
      if (logo) {
        ctx.drawImage(logo, 0, 0, size, size)
        const print = ctx.getImageData(0, 0, size, size).data
        const ink = new Uint8ClampedArray(size * size)
        for (let i = 0; i < ink.length; i++) ink[i] = 255 * 1.07 - 1.14 * print[4 * i]!
        target.current = ink
      }
      const alpha = target.current
      if (!alpha) return
      if (reduced) {
        drawLogo(ctx, alpha, theme.current)
        return
      }
      if (portrait) {
        ctx.drawImage(portrait, 0, 0, size, size)
        portraitPixels.current = ctx.getImageData(0, 0, size, size)
        ctx.clearRect(0, 0, size, size)
      }
      const photo = portraitPixels.current
      if (!photo || waiting) return
      portraitPixels.current = null

      const engine = new Worker(new URL('./morph.worker.ts', import.meta.url), { type: 'module' })
      worker = engine
      engine.onerror = () => setFinished(true)
      engine.postMessage({ type: 'init', portrait: photo, target: alpha } satisfies MorphRequest, [
        photo.data.buffer,
      ])

      // Reuse one transferable frame so slow devices never queue stale work.
      function run(phase: Frame['phase'], pixels: ImageData) {
        const duration = phase === 'reveal' ? timing.revealDuration : timing.morph
        let start: number | undefined
        function request(buffer: ImageData) {
          frame = requestAnimationFrame((now) => {
            start ??= now
            const progress = Math.min(1, (now - start) / duration)
            engine.postMessage(
              { type: 'frame', phase, pixels: buffer, progress, dark: theme.current } satisfies Frame,
              [buffer.data.buffer],
            )
          })
        }
        engine.onmessage = ({ data }: MessageEvent<Frame>) => {
          if (!active) return
          ctx?.putImageData(data.pixels, 0, 0)
          if (data.progress < 1) request(data.pixels)
          else if (phase === 'reveal') timer = window.setTimeout(() => run('morph', data.pixels), timing.hold)
          else setFinished(true)
        }
        request(pixels)
      }
      const pixels = ctx.createImageData(size, size)
      timer = window.setTimeout(() => run('reveal', pixels), timing.revealDelay)
    }

    play().catch(() => {
      if (!active) return
      if (target.current) setFinished(true)
      else setFailed(true)
    })
    return () => {
      active = false
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      worker?.terminate()
    }
  }, [size, waiting, reduced, finished, failed])

  return (
    <div className="hero-art" aria-hidden="true">
      {failed ? (
        <img src={art('sergio-alva.webp')} alt="" />
      ) : (
        <canvas ref={canvas} width={size} height={size} />
      )}
    </div>
  )
}
