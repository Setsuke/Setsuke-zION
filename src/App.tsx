import { useEffect, useState } from 'react'
import { copy } from './i18n'
import { Header } from './components/layout/Header'
import { Pager } from './components/layout/Pager'
import { usePortfolioAudio } from './audio/usePortfolioAudio'
import { useNavigation } from './hooks/useNavigation'
import { usePreferences } from './hooks/usePreferences'
import { FoilTransition } from './components/animations/FoilTransition'
import { Projects } from './sections/Projects/Projects'
import { Home } from './sections/Home'
import { Experience } from './sections/Experience'
import { Education } from './sections/Education'
import { Languages } from './sections/Languages'
import { OtherInterests } from './sections/OtherInterests'
import { Contact } from './sections/Contact'
import { StartScreen } from './components/StartScreen'
import { CursorShadow } from './components/animations/CursorShadow'

export default function App() {
  const preferences = usePreferences()
  const { dark, reduced, language } = preferences
  const t = copy[language]
  const navigation = useNavigation(t)
  const { page, labels } = navigation
  const [starting, setStarting] = useState(() => !location.hash && window.scrollY === 0)
  const [intro, setIntro] = useState(false)
  const { soundEnabled, startSound, toggleSound } = usePortfolioAudio(page, intro)

  useEffect(() => {
    if (page !== 'top') setStarting(false)
    if (reduced || page !== 'top') setIntro(false)
  }, [page, reduced])

  if (starting && page === 'top') {
    return (
      <StartScreen
        t={t}
        language={language}
        onLanguageChange={preferences.setLanguage}
        onStart={(audio) => {
          startSound(audio)
          setStarting(false)
          setIntro(!reduced)
        }}
      />
    )
  }

  return (
    <div className={'portfolio view-' + page}>
      <a
        className="skip"
        href="#main"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main')?.focus()
        }}
      >
        {t.skip}
      </a>
      <Header {...navigation} {...preferences} t={t} soundEnabled={soundEnabled} toggleSound={toggleSound} />
      <main key={page} className="shell page" id="main" tabIndex={-1} aria-label={labels[page]}>
        {page === 'top' && <Home t={t} dark={dark} reduced={reduced} intro={intro} />}
        {page === 'experience' && <Experience t={t} />}
        {page === 'education' && <Education t={t} />}
        {page === 'languages' && <Languages t={t} reduced={reduced} />}
        {page === 'about' && <OtherInterests t={t} />}
        {page === 'contact' && <Contact t={t} />}
        {page === 'projects' && <Projects t={t} dark={dark} reduced={reduced} soundEnabled={soundEnabled} />}
      </main>
      <Pager {...navigation} title={t.sections} visualize={soundEnabled && !reduced} />
      {!reduced && !intro && <CursorShadow />}
      {!reduced && <FoilTransition intro={intro} setIntro={setIntro} t={t} page={page} />}
    </div>
  )
}
