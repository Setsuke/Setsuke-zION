import { useEffect, useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { copy, languages, type Language } from '../i18n'

function readPreference(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* Continue when storage is unavailable. */
  }
}

function initialLanguage(): Language {
  const saved = readPreference('setsuke-language')
  return saved && Object.hasOwn(languages, saved) ? (saved as Language) : 'en'
}

export function usePreferences() {
  const [language, setLanguage] = useState(initialLanguage)
  const [dark, setDark] = useState(() => readPreference('setsuke-theme') === 'dark')
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useLayoutEffect(() => {
    document.documentElement.lang = language
    document.title = 'Sergio Alva / Setsuke — ' + copy[language].role
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy[language].description)
    savePreference('setsuke-language', language)
  }, [language])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#101013' : '#e8e8e6')
    savePreference('setsuke-theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  function toggleTheme(button: HTMLButtonElement) {
    const toggle = () => setDark((current) => !current)
    if (reduced || !document.startViewTransition) {
      toggle()
      return
    }

    const { left, top, width, height } = button.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const style = document.documentElement.style
    style.setProperty('--theme-origin', `${x}px ${y}px`)
    style.setProperty('--theme-radius', `${Math.ceil(radius)}px`)
    document.startViewTransition(() => flushSync(toggle))
  }

  return { language, setLanguage, dark, toggleTheme, reduced }
}
