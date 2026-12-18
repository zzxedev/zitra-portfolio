# Zitra Portfolio

Portfolio bilingue construit avec React, TypeScript, Vite, Tailwind CSS et Lucide. Le site utilise des transitions CSS et un observateur de visibilité. Il fonctionne sans serveur applicatif, base de données, police distante ou bibliothèque 3D.

## Lancer le projet

Utiliser Node.js 22.12 ou plus récent et npm. Depuis le dossier contenant `package.json`, dans PowerShell sous Windows, exécuter les commandes suivantes.

```powershell
npm.cmd install
npm.cmd run dev
```

Si le dossier contient déjà `node_modules`, seule la deuxième commande est nécessaire. Ouvrir l’URL affichée par Vite, normalement [http://localhost:5173](http://localhost:5173). Pour arrêter le serveur, utiliser Ctrl+C.

Sur macOS ou Linux, utiliser `npm` à la place de `npm.cmd`. Le verrouillage des dépendances a été créé hors ligne sous Windows x64. Sur une autre plateforme, si un module natif manque, exécuter `npm install --package-lock=false` depuis une copie propre pour laisser npm résoudre les dépendances de cette plateforme.

## Où modifier le contenu

| Fichier | Contenu |
| --- | --- |
| `src/data/profile.ts` | Nom, e-mail, pseudos GitHub et Discord, portrait et média principal |
| `src/i18n/copy.ts` | Titres, introduction, bio, menus, catégories, libellés, messages et description SEO en anglais et en français |
| `src/data/skills.ts` | Compétences, par catégorie |
| `src/data/projects.ts` | Projets, outils, descriptions bilingues, liens et médias |
| `src/data/experience.ts` | Parcours dans l’ordre d’affichage |
| `src/types.ts` | Formats TypeScript et identifiants de catégories |
| `src/styles.css` | Couleurs, typographie, animations et grille générale |
| `src/poster.css` | Lettrage, composition et calques de l’accueil |
| `src/work.css` | Galerie, couvertures, filtres et fiches |
| `src/components/MediaSlot.tsx` | Affichage commun des images, vidéos et modèles |
| `src/App.tsx` | Assemblage des sections et emplacement du futur formulaire dans Contact |

Le lettrage ZITRA est composé spécialement en CSS dans `src/poster.css`. Le profil fournit le nom utilisé dans la navigation, le titre de la page et le pied de page. Utiliser une adresse simple dans `email` et les pseudos seuls dans `github` et `discord`. Le site construit le lien GitHub et propose de copier le pseudo Discord. Un champ vide masque le contact correspondant.

L’anglais est la langue initiale. La préférence est stockée sous la clé `portfolio.language` du navigateur. Les données traduisibles utilisent des paires `{ en: '…', fr: '…' }`. La langue, le titre et la description de la page changent ensemble.

## Ajouter du contenu

Dans `skills.ts`, renseigner par exemple la liste `development` avec une entrée par compétence vérifiée.

```ts
development: [{ en: 'Name in English', fr: 'Nom en français' }],
```

Dans `experience.ts`, ajouter un objet par étape. Les valeurs de `kind` sont `work`, `education` et `collaboration`. Le volet Parcours se trouve dans À propos. Le message d’attente disparaît dès la première entrée.

```ts
{
  kind: 'education',
  period: { en: 'Period', fr: 'Période' },
  title: { en: 'Title', fr: 'Intitulé' },
  description: { en: 'Description', fr: 'Description' },
}
```

Dans `projects.ts`, ajouter les créations dans l’ordre souhaité. Les trois premières sont des études de personnages. Les filtres apparaissent dès que plusieurs catégories sont représentées. Chaque projet réel doit avoir un identifiant unique. Réserver `demo: true` aux éventuelles maquettes. Les catégories sont `development`, `modeling`, `game` et `personal`.

### Médias

Les dossiers sont prêts. Les chemins ci-dessous sont des exemples de structure. Ajouter les fichiers correspondants avant de les référencer. Utiliser le préfixe `/media/` sans `public`.

| Dossier | Usage |
| --- | --- |
| `public/media/images/` | Portrait, couverture, galerie et affiches de vidéos, idéalement WebP ou AVIF |
| `public/media/videos/` | Vidéos MP4 ou WebM et pistes de sous-titres WebVTT |
| `public/media/models/` | Modèles, idéalement GLB autonome |

```ts
{
  id: 'identifiant-unique',
  title: { en: 'Project title', fr: 'Titre du projet' },
  category: 'modeling',
  description: { en: 'Description', fr: 'Description' },
  tools: [],
  cover: {
    kind: 'image', src: '/media/images/cover.webp',
    alt: { en: 'Describe the cover', fr: 'Décrire la couverture' },
  },
  gallery: [
    {
      kind: 'image', src: '/media/images/detail.webp',
      alt: { en: 'Describe the detail', fr: 'Décrire le détail' },
    },
    {
      kind: 'video', src: '/media/videos/clip.mp4',
      title: { en: 'Video title', fr: 'Titre de la vidéo' },
      poster: '/media/images/poster.webp',
      captions: { en: '/media/videos/en.vtt', fr: '/media/videos/fr.vtt' },
    },
    {
      kind: 'model', src: '/media/models/model.glb',
      title: { en: 'Model title', fr: 'Titre du modèle' },
    },
  ],
}
```

Les champs `cover`, `gallery` et `link` sont facultatifs. Pour lier un dépôt ou une démo, ajouter `link` avec son URL. Répéter librement les entrées de la galerie. Les trois rendus de personnages sont dans `public/media/images/characters/`. Le champ `preview` sert une vignette WebP de 1 000 px dans la galerie. La fiche charge le PNG original de 2 000 px. Les touches gauche et droite permettent de changer de projet, Échap ferme la fiche. Les vidéos ont des contrôles natifs et ne sont pas préchargées. Prévoir des sous-titres pour les contenus parlés.

Dans le profil, `portrait` accepte une photo, une vidéo ou un modèle dans la rubrique À propos. `showcase` accepte tous les formats de la galerie et remplace automatiquement le motif de lignes central. Pour la superposition, privilégier un rendu transparent WebP ou PNG, cadré dans un carré. Le calque `.art-layer` est devant le lettrage et derrière les accroches latérales. Les animations peuvent arriver sous forme de vidéo. Pour un modèle, le site propose un téléchargement et une affiche image facultative via `poster`. À terme, monter un lecteur chargé à la demande dans `ModelSlot` et conserver ce lien de secours.

## Vérifier et préparer la publication

```powershell
npm.cmd run build
npm.cmd test
npm.cmd run preview
```

La compilation vérifie les types puis produit le dossier statique `dist/`. Les tests utilisent Chrome installé localement, Playwright et axe-core. Ils contrôlent la galerie sur neuf tailles d’écran, avec les deux langues, les ancres, le menu mobile, les fiches, le chargement des images et le clavier. Adapter les assertions portant sur les trois rendus après modification de la collection. Le contrôle automatisé d’accessibilité ne remplace pas un essai manuel avec un lecteur d’écran.

## Publication sur GitHub Pages

GitHub Pages sert [Zitra Portfolio](https://zzxedev.github.io/zitra-portfolio/) depuis **Settings → Pages → Deploy from a branch → main → /docs**. Le dossier `docs/` contient uniquement le site compilé. La commande suivante le régénère puis le teste avec Chrome avant publication.

```powershell
npm.cmd run build:pages
```

Après la réussite des tests, inclure les sources modifiées et `docs/` dans le même commit, puis envoyer le commit sur `main`. GitHub Pages actualise le site à chaque modification publiée de `docs/`. Le dossier `dist/` reste réservé aux essais locaux.

Les tests locaux utilisent le même sous-dossier `/zitra-portfolio/` que le site public. Vite génère des chemins relatifs et `MediaSlot` adapte les chemins commençant par `/media/`. Inutile d’ajouter le nom du dépôt dans les données des projets.
