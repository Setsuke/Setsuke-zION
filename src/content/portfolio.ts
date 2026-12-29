export const profile = {
  email: 'salvarosales@proton.me',
  github: 'https://github.com/Setsuke',
  linkedin: 'https://www.linkedin.com/in/sergio-alva-rosales/',
  cv: `${import.meta.env.BASE_URL}CV_SergioAlva.pdf`,
}

export const education = {
  masters: { institution: 'The University of Sheffield', years: '2025–2026' },
  bachelors: { institution: 'Universidad Peruana de Ciencias Aplicadas', years: '2017–2023' },
}

export const projects = [
  {
    id: 'networks',
    artwork: 'networks.webp',
    technologies: ['Python', 'Unity', 'visualisation'],
    link: 'https://github.com/Setsuke/gene-network-evolution-visualisation',
  },
  {
    id: 'ticketing',
    artwork: 'ticketing.webp',
    technologies: ['Java', 'Spring Boot'],
    link: 'https://github.com/Setsuke/ExWHYZ-LastLive-Ticketing',
  },
  {
    id: 'portfolio',
    artwork: 'setsuke-orbit.webp',
    technologies: ['React', 'TypeScript', 'Three.js', 'Web Audio API', 'Web Workers'],
    link: 'https://github.com/Setsuke/Setsuke-zION',
  },
  {
    id: 'playlist',
    artwork: 'playlist.svg',
    technologies: ['JavaScript'],
    link: 'https://github.com/Setsuke/setsuke-playlist',
  },
] as const

export function art(name: string) {
  return `${import.meta.env.BASE_URL}art/${name}`
}
