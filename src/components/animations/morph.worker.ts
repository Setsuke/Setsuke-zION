import { inkColour } from './palette'
import { inkFlow } from './inkFlow'

export type MorphRequest =
  | { type: 'init'; portrait: ImageData; target: Uint8ClampedArray }
  | { type: 'frame'; phase: 'reveal' | 'morph'; progress: number; dark: boolean; pixels: ImageData }

let paint: ReturnType<typeof inkFlow>
let portrait: ImageData
let threshold: Uint8Array

self.onmessage = ({ data }: MessageEvent<MorphRequest>) => {
  if (data.type === 'init') {
    portrait = data.portrait
    if (portrait.width !== portrait.height || portrait.width ** 2 !== data.target.length) {
      throw new RangeError('Portrait and logo dimensions must match')
    }
    const source = new Uint8ClampedArray(data.target.length)
    threshold = new Uint8Array(source.length)
    const size = portrait.width
    for (let i = 0; i < source.length; i++) {
      const red = portrait.data[4 * i]!
      source[i] = 255 - red
      const diagonal = ((i % size) + Math.floor(i / size)) / (2 * size)
      threshold[i] = 255 * (0.55 * Math.random() + (0.3 * red) / 255 + 0.15 * diagonal)
    }
    paint = inkFlow(source, data.target, portrait.width)
    return
  }

  const { progress, dark, pixels } = data
  const rgba = pixels.data
  if (data.phase === 'reveal') {
    if (progress === 0) rgba.set(portrait.data)
    for (let i = 0; i < threshold.length; i++) {
      rgba[4 * i + 3] = (280 * progress - threshold[i]!) * 11
    }
    self.postMessage(data, { transfer: [rgba.buffer] })
    return
  }
  paint(progress, rgba)
  const [r, g, b] = inkColour(dark)
  const size = portrait.width
  if (progress >= 0.45) {
    for (let i = 0; i < rgba.length; i += 4) {
      rgba[i] = r
      rgba[i + 1] = g
      rgba[i + 2] = b
    }
  } else {
    for (let x = 0; x < size; x++) {
      const t = Math.max(0, Math.min(1, (progress - (0.15 * x) / size) / 0.3))
      const mix = t * t * (3 - 2 * t)
      for (let i = x * 4; i < rgba.length; i += size * 4) {
        rgba[i] = portrait.data[i]! * (1 - mix) + r * mix
        rgba[i + 1] = portrait.data[i + 1]! * (1 - mix) + g * mix
        rgba[i + 2] = portrait.data[i + 2]! * (1 - mix) + b * mix
        rgba[i + 3] = 255 * (1 - mix) + rgba[i + 3]! * mix
      }
    }
  }
  self.postMessage(data, { transfer: [rgba.buffer] })
}
