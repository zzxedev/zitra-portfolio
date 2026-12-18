export const sections = ['home', 'about', 'projects', 'contact'] as const
export type Section = typeof sections[number]

const en = {
  nav: { home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact' },
  mainNav: 'Main navigation', skip: 'Skip to content',
  language: 'Language', openMenu: 'Open menu', closeMenu: 'Close menu',
  role: ['Developer', '3D Artist'],
  statement: ['From lines', 'of code to', '3D worlds.'],
  intro: 'I build interactive experiences and create 3D assets for games and the web.',
  view: 'View projects', reach: 'Get in touch', scroll: 'Scroll to explore',
  download: 'Download 3D model',
  about: 'About me',
  bio: [
    'I’m Zitra, a developer and 3D artist. I love the moment a model becomes something you can play with.',
    'A wheel is a good example. First there’s the shape, the tread and the way the light hits the rim. Then there’s how it turns, grips the road and responds to a player. I’m interested in both sides.',
  ],
  skills: 'Expertise',
  groups: {
    modeling: '3D Modeling', games: 'Game Development', development: 'Programming',
    materials: 'Texturing & Materials', rendering: 'Rendering', animation: 'Animation',
  },
  projects: 'Selected works', filter: 'Filter projects', all: 'All projects',
  previous: 'Previous project', next: 'Next project',
  categories: { development: 'Development', modeling: '3D Modeling', game: 'Game Assets', personal: 'Personal Projects' },
  demo: 'Sample project', close: 'Close', external: 'Visit project', noResults: 'No projects in this category yet.',
  experience: 'Experience', emptyTimeline: 'I’ll share milestones from my work and training here.',
  kinds: { work: 'Professional experience', education: 'Education', collaboration: 'Collaborations' },
  contact: 'Contact', invitation: ['Let’s create', 'something.'],
  networks: 'Contact details', copyDiscord: 'Copy Discord username', copied: 'Copied', manual: 'Select and copy the username',
  rights: 'All rights reserved.', back: 'Back to top',
}

const fr: typeof en = {
  nav: { home: 'Accueil', about: 'À propos', projects: 'Projets', contact: 'Contact' },
  mainNav: 'Navigation principale', skip: 'Aller au contenu',
  language: 'Langue', openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu',
  role: ['Développeur', 'Artiste 3D'],
  statement: ['Des lignes', 'de code aux', 'mondes 3D.'],
  intro: 'Je conçois des expériences interactives et des objets 3D pour les jeux vidéo et le web.',
  view: 'Voir les projets', reach: 'Me contacter', scroll: 'Défiler pour explorer',
  download: 'Télécharger le modèle 3D',
  about: 'À propos',
  bio: [
    'Je suis Zitra, développeur et artiste 3D. J’aime ce moment où un modèle devient un objet avec lequel on peut jouer.',
    'Prenons une roue. Il y a sa forme, les rainures du pneu, la lumière sur la jante. Puis il y a sa façon de tourner, d’accrocher la route et de réagir aux commandes du joueur. Les deux m’intéressent.',
  ],
  skills: 'Expertise',
  groups: {
    modeling: 'Modélisation 3D', games: 'Développement de jeux', development: 'Programmation',
    materials: 'Textures et matériaux', rendering: 'Rendu', animation: 'Animation',
  },
  projects: 'Projets choisis', filter: 'Filtrer les projets', all: 'Tous les projets',
  previous: 'Projet précédent', next: 'Projet suivant',
  categories: { development: 'Développement', modeling: 'Modélisation 3D', game: 'Objets de jeu', personal: 'Projets personnels' },
  demo: 'Projet exemple', close: 'Fermer', external: 'Voir le projet', noResults: 'Aucun projet dans cette catégorie pour le moment.',
  experience: 'Parcours', emptyTimeline: 'Je partagerai ici les étapes de mon parcours professionnel et de ma formation.',
  kinds: { work: 'Expérience professionnelle', education: 'Formations', collaboration: 'Collaborations' },
  contact: 'Contact', invitation: ['Créons quelque', 'chose ensemble.'],
  networks: 'Coordonnées', copyDiscord: 'Copier le pseudo Discord', copied: 'Copié', manual: 'Sélectionne et copie le pseudo',
  rights: 'Tous droits réservés.', back: 'Retour en haut',
}

export const copy = { en, fr }
