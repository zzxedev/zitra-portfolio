import type { Localized, Photo, Project } from '../types'

function character(id: string, alt: Localized): Photo {
  const path = '/media/images/characters/' + id
  return { kind: 'image', src: path + '.png', preview: path + '.webp', alt }
}

export const projects: Project[] = [
  {
    id: 'abyssal-gaze',
    title: { en: 'Abyssal Gaze', fr: 'Regard abyssal' },
    category: 'modeling',
    description: {
      en: 'Amber eyes stand out against cool turquoise skin. A thin blue light traces the crest, the tip of the ear and the long curve of the neck.',
      fr: 'Les yeux ambrés ressortent sur la peau turquoise. Un fin liseré bleu souligne la crête, la pointe de l’oreille et la courbe du cou.',
    },
    cover: character('abyssal-gaze', {
      en: 'Three-quarter view of a turquoise creature with a raised crest, pointed ears and amber eyes.',
      fr: 'Buste de trois quarts d’une créature turquoise aux oreilles pointues, à la crête saillante et aux yeux ambrés.',
    }),
    tools: [],
  },
  {
    id: 'patrick',
    title: { en: 'Patrick Reimagined', fr: 'Patrick revisité' },
    category: 'modeling',
    description: {
      en: 'A horror take on Patrick Star. The familiar pink silhouette and floral shorts frame a fixed stare, sharp teeth and a pair of curled tentacles.',
      fr: 'Une version horrifique de Patrick l’Étoile de mer. La silhouette rose et le short à fleurs restent familiers. Le regard fixe, les crocs et les tentacules recourbés changent toute l’expression du personnage.',
    },
    cover: character('patrick', {
      en: 'A muscular pink starfish with outstretched arms, curled tentacles and pointed teeth, lit in orange and blue.',
      fr: 'Étoile de mer rose et musclée, bras écartés, aux dents pointues et aux tentacules recourbés, éclairée en orange et bleu.',
    }),
    tools: [],
  },
  {
    id: 'head-study',
    title: { en: 'Head Study', fr: 'Étude de visage' },
    category: 'modeling',
    description: {
      en: 'Two versions of the same bust, side by side. The matte white surface reveals the planes of the face. Skin tones, eyebrows and reflections in the eyes bring the foreground portrait to life.',
      fr: 'Deux versions du même buste se répondent. Le blanc mat fait ressortir les volumes du visage. Au premier plan, les nuances de la peau, les sourcils et les reflets dans les yeux donnent vie au portrait.',
    },
    cover: character('head-study', {
      en: 'A textured human bust in front of a matte white version, both facing left.',
      fr: 'Buste humain texturé devant sa version blanche mate, tous deux tournés vers la gauche.',
    }),
    tools: [],
  },
]
