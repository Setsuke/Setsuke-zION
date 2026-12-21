const sounds = {
  welcome: { file: 'welcome.mp3', volume: 0.45 },
  navigation: { file: 'dontcryxyzsound.mp3', volume: 0.05 },
  project: { file: 'zionxyzsound.mp3', volume: 0.1 },
} as const
export type Sound = keyof typeof sounds

export function createClip(sound: Sound) {
  const { file, volume } = sounds[sound]
  const audio = new Audio(import.meta.env.BASE_URL + 'audio/' + file)
  audio.volume = volume
  return audio
}
