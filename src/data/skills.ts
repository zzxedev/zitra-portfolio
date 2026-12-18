import type { Localized } from '../types'

export const skillGroups = ['modeling', 'games', 'development', 'materials', 'rendering', 'animation'] as const
export const skills: Record<typeof skillGroups[number], Localized[]> = {
  modeling: [],
  games: [],
  development: [],
  materials: [],
  rendering: [],
  animation: [],
}
