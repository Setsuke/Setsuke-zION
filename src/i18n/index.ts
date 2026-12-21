import { en } from './en'
import { es } from './es'
import { ja } from './ja'
import type { Copy } from './types'

export type { Copy }
export const languages = { en: 'English', es: 'Español', ja: '日本語' } as const
export type Language = keyof typeof languages
export const copy: Record<Language, Copy> = { en, es, ja }
