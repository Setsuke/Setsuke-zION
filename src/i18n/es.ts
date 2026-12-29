import type { Copy } from './types'

export const es = {
  description:
    'Portfolio de Sergio Alva (Setsuke), ingeniero de software peruano. Proyectos, experiencia e intereses.',
  visualisation: 'Visualización de datos',
  sound: 'Sonido',
  start: 'Empezar',
  home: 'Inicio',
  menu: 'Menú',
  sections: 'Secciones',
  greeting: 'Bienvenido',
  introduction: ['Qué alegría que seas tú', 'Soy Sergio Alva, también conocido como Setsuke.'],
  role: 'Ingeniero de software',
  intro:
    'Soy ingeniero de software peruano y me interesa el desarrollo full stack. Disfruto aprender nuevas tecnologías poniéndolas en práctica en mis proyectos.',
  cv: 'Descargar CV (inglés)',
  skip: 'Ir al contenido',
  theme: 'Modo oscuro',
  language: 'Idioma',
  projects: 'Proyectos destacados',
  projectList: 'Elige un proyecto',
  previous: 'Proyecto anterior',
  next: 'Siguiente proyecto',
  work: 'Experiencia',
  zytrustRole: 'Practicante de desarrollo de software',
  zytrustDate: 'Perú · 1 año y 10 meses',
  zytrustBody: [
    'Desarrollé funcionalidades de backend con Java y Spring Boot en una arquitectura de microservicios.',
    'Implementé componentes de frontend para aplicaciones web con Angular y TypeScript.',
    'Trabajé con ramas de funcionalidad en GitFlow y participé en revisiones de código.',
    'Hice seguimiento de las tareas de desarrollo en tableros Kanban de Jira y participé en eventos de Scrum.',
    'Redacté documentación técnica y utilicé SonarQube para evaluar la calidad y la mantenibilidad del código.',
  ],
  education: 'Educación',
  masters: 'MSc en Ciencias de la Computación Avanzadas',
  uk: 'Reino Unido',
  mastersBody:
    'Obtuve la calificación global de Merit y un 78 % en mi tesis sobre visualización de la evolución de redes génicas.',
  bachelors: 'Bachiller en Ingeniería de Software',
  peru: 'Perú',
  about: 'Otros intereses',
  music: 'Música',
  multiplayer: 'Juegos multijugador',
  tvFilms: 'Series y películas',
  favouriteFilm: 'Película favorita',
  favouriteAnime: 'Anime favorito',
  favouriteSeries: 'Serie de acción real favorita',
  peakRanks: 'Rangos máximos',
  ranks: [
    ['Latinoamérica Norte (LAN)', 'Maestro'],
    ['Europa Oeste (EUW)', 'Diamante II'],
  ],
  interests:
    'Fuera del software, suelo estar escuchando música o esperando el próximo concierto. ExWHYZ es mi grupo favorito. También estoy explorando la producción de música electrónica y J-pop como afición.',
  boardGames: 'Juegos de mesa',
  catan: 'Catan',
  chess: 'Ajedrez',
  games: 'Disfruto de los juegos de mesa con amigos y siempre estoy abierto a probar otros nuevos.',
  languages: 'Idiomas',
  levels: [
    ['Español', 'Nativo'],
    ['Inglés', 'Intermedio alto', 'B2'],
    ['Japonés', 'Principiante', 'N5'],
  ],
  japanese:
    'Siempre quise aprender un tercer idioma. Elegí japonés porque gran parte de la música que escucho está en ese idioma. Algún día me gustaría escribir letras en japonés y convertirlas en canciones propias.',
  contact: 'Contacto',
  credits: 'Diseño y desarrollo de Sergio Alva',
  project: {
    portfolio: {
      title: 'Setsuke zION',
      category: 'Portfolio personal',
      description:
        'Creé este portfolio multilingüe con React y TypeScript. Usé Three.js para el selector de proyectos, la Web Audio API para animar las barras de navegación y un Web Worker para transformar mi retrato en el logo de Setsuke.',
    },
    playlist: {
      title: 'Setsuke Playlist',
      category: 'Proyecto personal',
      description:
        'Creé esta playlist en JavaScript para compartir mis cinco artistas y bandas favoritos. Elegí cinco canciones de cada uno, 25 en total.',
    },
    networks: {
      title: 'Evolución de redes génicas',
      category: 'Tesis de maestría',
      description:
        'Una visualización 3D interactiva de la evolución de redes génicas simuladas. Construí la simulación en Python y la conecté a un visor en Unity para explorar cómo cambian las redes con el tiempo.',
    },
    ticketing: {
      title: 'Plataforma de entradas para conciertos',
      category: 'En desarrollo',
      description:
        'Un sistema de entradas para eventos en vivo. Estoy desarrollando el backend en Spring Boot para publicar conciertos, gestionar la disponibilidad y validar las entradas al llegar.',
    },
  },
} satisfies Copy
