import { useEffect, useRef, useState } from 'react'
import { enableSpectrum, playClip, suspendSpectrum } from './engine'
import { useChangeSound } from './useChangeSound'
import type { Page } from '../hooks/useNavigation'

export function usePortfolioAudio(page: Page, intro: boolean) {
  const [soundEnabled, setSoundEnabled] = useState(false)
  const welcome = useRef<HTMLAudioElement | null>(null)
  useChangeSound(page, soundEnabled, 'navigation')

  useEffect(() => {
    if (!soundEnabled) return
    const audio = welcome.current
    return () => {
      audio?.pause()
      welcome.current = null
    }
  }, [intro, page, soundEnabled])

  useEffect(() => {
    if (soundEnabled) return suspendSpectrum
  }, [soundEnabled])

  function startSound(audio: HTMLAudioElement | null) {
    if (!audio) return
    welcome.current = audio
    enableSpectrum()
    playClip(audio)
    setSoundEnabled(true)
  }

  function toggleSound() {
    if (!soundEnabled) enableSpectrum()
    setSoundEnabled((current) => !current)
  }

  return { soundEnabled, startSound, toggleSound }
}
