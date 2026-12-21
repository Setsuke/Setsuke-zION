import type { Copy } from './types'

export const en = {
  description:
    'Sergio Alva (Setsuke), Peruvian software engineer. Selected projects, experience and interests.',
  visualisation: 'Data visualisation',
  sound: 'Sound',
  start: 'Start',
  home: 'Home',
  menu: 'Menu',
  sections: 'Sections',
  greeting: 'Welcome',
  introduction: ['So Glad It’s You', 'I am Sergio Alva, also known as Setsuke.'],
  role: 'Software Engineer',
  intro:
    'I’m a Peruvian software engineer interested in full-stack development. I enjoy learning new technologies by building things with them.',
  cv: 'Download CV',
  skip: 'Skip to content',
  theme: 'Dark mode',
  language: 'Language',
  projects: 'Selected projects',
  projectList: 'Choose a project',
  previous: 'Previous project',
  next: 'Next project',
  work: 'Experience',
  zytrustRole: 'Software Development Intern',
  zytrustDate: 'Peru · 1 year, 10 months',
  zytrustBody: [
    'Developed backend features with Java and Spring Boot in a microservices architecture.',
    'Built frontend components for web applications using Angular and TypeScript.',
    'Used GitFlow with feature branches and participated in code reviews.',
    'Tracked development tasks on Kanban boards in Jira and participated in Scrum events.',
    'Wrote technical documentation and used SonarQube to assess code quality and maintainability.',
  ],
  education: 'Education',
  masters: 'MSc Advanced Computer Science',
  uk: 'United Kingdom',
  mastersBody: 'Merit overall, with 78% in my dissertation on visualising gene network evolution.',
  bachelors: 'Bachelor’s Degree in Software Engineering',
  peru: 'Peru',
  about: 'Other Interests',
  music: 'Music',
  multiplayer: 'Multiplayer Games',
  tvFilms: 'TV Shows & Films',
  favouriteFilm: 'Favourite Film',
  favouriteAnime: 'Favourite Anime',
  favouriteSeries: 'Favourite Live-Action Series',
  peakRanks: 'Peak ranks',
  ranks: [
    ['Latin America North (LAN)', 'Master'],
    ['Europe West (EUW)', 'Diamond II'],
  ],
  interests:
    'Outside software, I’m usually listening to music or looking forward to the next concert. ExWHYZ is my favourite group. I’m also exploring electronic music and J-pop production as a hobby.',
  boardGames: 'Board Games',
  catan: 'Catan',
  chess: 'Chess',
  games: 'I enjoy playing board games with friends and I’m always up for trying new ones.',
  languages: 'Languages',
  levels: [
    ['Spanish', 'Native'],
    ['English', 'Upper Intermediate', 'B2'],
    ['Japanese', 'Beginner', 'N5'],
  ],
  japanese:
    'I’d always wanted to learn a third language. Japanese felt like a natural choice because so much of the music I listen to is in Japanese. One day, I’d love to write lyrics in Japanese and turn them into songs of my own.',
  contact: 'Contact',
  credits: 'Designed & developed by Sergio Alva',
  project: {
    portfolio: {
      title: 'Setsuke zION',
      category: 'Personal portfolio',
      description:
        'I built this multilingual portfolio with React and TypeScript. Three.js renders the project selector, the Web Audio API animates the navigation bars, and a Web Worker transforms my portrait into the Setsuke logo.',
    },
    playlist: {
      title: 'Setsuke Playlist',
      category: 'Personal project',
      description:
        'I built this playlist in JavaScript to share my five favourite artists and bands. I picked five songs from each, for a total of 25 tracks.',
    },
    networks: {
      title: 'Gene Network Evolution',
      category: 'MSc dissertation',
      description:
        'An interactive 3D visualisation of how simulated gene networks evolve. I built the simulation in Python and connected it to a Unity viewer to explore how networks change over time.',
    },
    ticketing: {
      title: 'Concert Ticketing Platform',
      category: 'In development',
      description:
        'A ticketing system for live events. I’m building the Spring Boot backend around concert publishing, ticket availability and attendee check-in.',
    },
  },
} satisfies Copy
