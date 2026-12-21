import { useEffect, useRef, useState, type ReactNode } from 'react'
import { languages, type Copy } from '../../i18n'
import { refocusCurrentPage, pages, type Navigation } from '../../hooks/useNavigation'
import type { usePreferences } from '../../hooks/usePreferences'

function TopBar({ home, menu, children }: { home: boolean; menu: string; children: ReactNode }) {
  const [mode, setMode] = useState<'closed' | 'hover' | 'open'>('closed')
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const visible = mode !== 'closed'

  useEffect(() => {
    if (!visible) return
    function outside(event: Event) {
      if (!root.current?.contains(event.target as Node)) setMode('closed')
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      toggle.current?.focus()
      setMode('closed')
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      document.removeEventListener('keydown', escape)
    }
  }, [visible])

  if (home) return <>{children}</>
  return (
    <div
      className="floating-bar"
      ref={root}
      onPointerLeave={() => {
        if (mode === 'hover') setMode('closed')
      }}
    >
      <div
        className="menu-edge"
        aria-hidden="true"
        onPointerEnter={(event) => {
          if (!visible && event.pointerType === 'mouse') setMode('hover')
        }}
      />
      <button
        className="menu-toggle"
        ref={toggle}
        type="button"
        aria-label={menu}
        aria-controls="menu-panel"
        aria-expanded={visible}
        onClick={() => setMode(visible ? 'closed' : 'open')}
      >
        <span aria-hidden="true">{visible ? '×' : '☰'}</span>
      </button>
      <div
        className="menu-panel"
        id="menu-panel"
        hidden={!visible}
        onFocusCapture={() => setMode('open')}
        onClick={(event) => {
          if ((event.target as Element).closest('a')) setMode('closed')
        }}
      >
        {visible && children}
      </div>
    </div>
  )
}

type Props = Navigation &
  Omit<ReturnType<typeof usePreferences>, 'reduced'> & {
    t: Copy
    soundEnabled: boolean
    toggleSound: () => void
  }

export function Header({
  t,
  page,
  labels,
  language,
  setLanguage,
  dark,
  toggleTheme,
  soundEnabled,
  toggleSound,
}: Props) {
  return (
    <TopBar key={`header-${page}`} home={page === 'top'} menu={t.menu}>
      <header className="shell site-header" id="top">
        <a className="wordmark" href="#top" onClick={refocusCurrentPage}>
          Setsuke<span aria-hidden="true">.</span>
        </a>
        <nav className="navigation">
          {pages.slice(1).map((id) => (
            <a
              key={id}
              href={'#' + id}
              onClick={refocusCurrentPage}
              aria-current={page === id ? 'page' : undefined}
            >
              {labels[id]}
            </a>
          ))}
        </nav>
        <div className="settings">
          <select
            aria-label={t.language}
            value={language}
            onChange={(event) => setLanguage(event.target.value as keyof typeof languages)}
          >
            {Object.entries(languages).map(([code, name]) => (
              <option lang={code} value={code} key={code}>
                {name}
              </option>
            ))}
          </select>
          <button
            className="sound-toggle"
            type="button"
            aria-label={t.sound}
            aria-pressed={soundEnabled}
            title={t.sound}
            onClick={toggleSound}
          >
            <svg
              aria-hidden="true"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M11 4 6 9H2v6h4l5 5Z" fill="currentColor" />
              {soundEnabled ? (
                <path d="M15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14" />
              ) : (
                <path d="m16 9 6 6m0-6-6 6" />
              )}
            </svg>
          </button>
          <button
            className="theme-toggle"
            type="button"
            aria-label={t.theme}
            aria-pressed={dark}
            title={t.theme}
            onClick={(event) => toggleTheme(event.currentTarget)}
          >
            <span aria-hidden="true" />
          </button>
        </div>
      </header>
    </TopBar>
  )
}
