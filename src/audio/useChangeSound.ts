import { createClip, type Sound } from './sounds'
import { useEffect, useRef } from 'react'
import { playClip } from './engine'

export function useChangeSound(value: string | number, enabled: boolean, sound: Sound) {
  const previous = useRef(value)
  const clip = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (!enabled) return
    const audio = createClip(sound)
    clip.current = audio
    return () => {
      audio.pause()
      clip.current = null
    }
  }, [enabled, sound])

  useEffect(() => {
    if (previous.current === value) return
    previous.current = value
    const audio = clip.current
    if (!audio) return
    audio.currentTime = 0
    playClip(audio)
  }, [value])
}
