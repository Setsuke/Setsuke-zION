import type { projects } from '../content/portfolio'

type ProjectCopy = { title: string; category: string; description: string }
export type Copy = {
  description: string
  visualisation: string
  sound: string
  start: string
  home: string
  menu: string
  sections: string
  greeting: string
  introduction: [string, string]
  role: string
  intro: string
  cv: string
  skip: string
  theme: string
  language: string
  projects: string
  projectList: string
  previous: string
  next: string
  work: string
  zytrustRole: string
  zytrustDate: string
  zytrustBody: string[]
  education: string
  masters: string
  uk: string
  mastersBody: string
  bachelors: string
  peru: string
  peakRanks: string
  ranks: [string, string][]
  boardGames: string
  catan: string
  chess: string
  favouriteFilm: string
  multiplayer: string
  tvFilms: string
  favouriteAnime: string
  favouriteSeries: string
  about: string
  music: string
  interests: string
  games: string
  languages: string
  levels: [string, string, string?][]
  japanese: string
  contact: string
  credits: string
  project: Record<(typeof projects)[number]['id'], ProjectCopy>
}
