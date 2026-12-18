import type { Media } from '../types'

interface Profile {
  name: string
  email: string
  github: string
  discord: string
  portrait?: Media
  showcase?: Media
}

export const profile: Profile = {
  name: 'Zitra',
  email: 'support@ro-assets.com',
  github: 'zzxedev',
  discord: 'zitradev',
}
