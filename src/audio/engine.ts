let context: AudioContext | undefined
let analyser: AnalyserNode | undefined
const sources = new WeakMap<HTMLAudioElement, MediaElementAudioSourceNode>()
const playing = new Set<HTMLAudioElement>()
const listeners = new Set<() => void>()

// Unlock Web Audio in the user's Start or sound-button gesture.
export function enableSpectrum() {
  try {
    if (!context) {
      context = new AudioContext()
      analyser = context.createAnalyser()
      analyser.fftSize = 2048
      analyser.smoothingTimeConstant = 0.62
      analyser.connect(context.destination)
    }
    if (context.state === 'suspended') {
      void context.resume().catch(() => {})
    }
  } catch {
    // Native audio playback remains available without an analyser.
  }
}

export function suspendSpectrum() {
  if (context?.state === 'running') void context.suspend().catch(() => {})
}

export function playClip(audio: HTMLAudioElement) {
  if (context?.state === 'running' && analyser) {
    const source = sources.get(audio) ?? context.createMediaElementSource(audio)
    if (!sources.has(audio)) {
      sources.set(audio, source)
      audio.addEventListener('playing', () => {
        playing.add(audio)
        listeners.forEach((update) => update())
      })
      const stop = () => {
        if (!audio.paused && !audio.error) return
        playing.delete(audio)
        source.disconnect()
      }
      audio.addEventListener('pause', stop)
      audio.addEventListener('ended', stop)
      audio.addEventListener('error', stop)
    }
    source.connect(analyser)
  }
  void audio.play().catch(() => {
    // Navigation should still work when playback is blocked.
  })
}

export function watchSpectrum(tracks: HTMLElement) {
  const bars = Array.from(tracks.querySelectorAll('a'))
  if (!bars.length) return () => {}
  // Logarithmic frequency bands follow the number of navigation segments.
  const ranges = bars.map((_, index) => ({
    low: 40 * 400 ** (index / bars.length),
    high: 40 * 400 ** ((index + 1) / bars.length),
  }))
  let frame = 0
  let bins = new Uint8Array(0)
  function draw() {
    frame = 0
    if (!analyser || !playing.size) {
      bars.forEach((bar) => bar.style.removeProperty('--level'))
      return
    }
    if (bins.length !== analyser.frequencyBinCount) bins = new Uint8Array(analyser.frequencyBinCount)
    analyser.getByteFrequencyData(bins)
    const hz = analyser.context.sampleRate / analyser.fftSize
    bars.forEach((bar, i) => {
      const range = ranges[i]
      if (!range) return
      let peak = 0
      for (let j = Math.ceil(range.low / hz); j < Math.min(bins.length, range.high / hz); j++) {
        peak = Math.max(peak, bins[j] ?? 0)
      }
      bar.style.setProperty('--level', ((peak / 255) * 13).toFixed(1) + 'px')
    })
    frame = requestAnimationFrame(draw)
  }
  const start = () => {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  listeners.add(start)
  if (playing.size) start()
  return () => {
    listeners.delete(start)
    cancelAnimationFrame(frame)
    bars.forEach((bar) => bar.style.removeProperty('--level'))
  }
}
