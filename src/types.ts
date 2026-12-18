export type Language = 'en' | 'fr'
export type Localized = Record<Language, string>

export type Photo = { kind: 'image'; src: string; preview?: string; alt: Localized }
export type Media =
  | Photo
  | { kind: 'video'; src: string; title: Localized; poster?: string; captions?: Localized }
  | { kind: 'model'; src: string; title: Localized; poster?: Photo }

export const categories = ['development', 'modeling', 'game', 'personal'] as const
export type Category = typeof categories[number]

export interface Project {
  id: string
  title: Localized
  category: Category
  description: Localized
  tools: string[]
  cover?: Photo
  gallery?: Media[]
  link?: string
  demo?: boolean
}

export const milestones = ['work', 'education', 'collaboration'] as const
export type Milestone = typeof milestones[number]
export interface Experience {
  kind: Milestone
  period: Localized
  title: Localized
  description: Localized
}
