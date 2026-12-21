import type { MouseEvent } from 'react'
import { useEffect, useLayoutEffect, useState } from 'react'
import type { Copy } from '../i18n'

export const pages = ['top', 'projects', 'experience', 'education', 'languages', 'about', 'contact'] as const
export type Page = (typeof pages)[number]

export function refocusCurrentPage(event: MouseEvent<HTMLAnchorElement>) {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  if (event.currentTarget.hash !== location.hash) return
  event.preventDefault()
  focusPage()
}

function focusPage() {
  const target = document.getElementById(location.hash.slice(1))
  if (target?.closest('#about') && target.id !== 'about') target.scrollIntoView({ behavior: 'instant' })
  else window.scrollTo({ top: 0, behavior: 'instant' })
  document.getElementById('main')?.focus({ preventScroll: true })
}

function currentPage(): Page {
  const hash = location.hash.slice(1)
  if (['music', 'multiplayer-games', 'tv-shows-films'].includes(hash)) return 'about'
  return pages.find((id) => id === hash) ?? 'top'
}

export function useNavigation(t: Copy) {
  const [page, setPage] = useState(currentPage)
  const labels: Record<Page, string> = {
    top: t.home,
    projects: t.projects,
    experience: t.work,
    education: t.education,
    languages: t.languages,
    about: t.about,
    contact: t.contact,
  }

  useEffect(() => {
    const navigate = () => {
      if (location.hash === '#main') return
      const next = currentPage()
      if (next === page) focusPage()
      else setPage(next)
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [page])

  useLayoutEffect(() => {
    if (location.hash) focusPage()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [page])

  return { page, labels }
}

export type Navigation = ReturnType<typeof useNavigation>
