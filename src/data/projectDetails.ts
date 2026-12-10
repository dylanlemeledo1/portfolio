// ============================================================================
//  DETAILS DES PROJETS — alimente les pages /projets/<id>.
//  « features » : ce que fait le projet (tiré des descriptions existantes).
//  « appris »   : A REMPLIR PAR TOI (ce que tu as appris, difficultés
//                 rencontrées…). Tant que la liste est vide, la section
//                 n'apparaît pas sur la page. Exemple :
//                 appris: ["J'ai appris à ...", "Le plus dur a été ..."],
// ============================================================================

interface Detail {
  features: string[];
  appris: string[];
}

export const PROJECT_DETAILS: Record<string, { fr: Detail; en: Detail }> = {
  'neon-void': {
    fr: {
      features: [
        "Vagues d'ennemis avec combats de boss",
        "4 niveaux d'arme et des power-ups",
        'Sons générés en direct avec l’API Web Audio',
        'Meilleur score sauvegardé en local',
        'Jouable au clavier et au tactile sur mobile',
        'JavaScript et Canvas HTML5 purs, sans framework ni dépendance',
      ],
      appris: [],
    },
    en: {
      features: [
        'Enemy waves with boss fights',
        '4 weapon levels and power-ups',
        'Sounds generated live with the Web Audio API',
        'High score saved locally',
        'Playable with keyboard or touch on mobile',
        'Plain JavaScript and HTML5 Canvas, no framework or dependency',
      ],
      appris: [],
    },
  },
  'nova-studio': {
    fr: {
      features: [
        'Site vitrine immersif pour un studio créatif fictif',
        'Scène 3D interactive (Three.js / React Three Fiber)',
        'Animations au scroll',
        'Micro-interactions avec Framer Motion',
      ],
      appris: [],
    },
    en: {
      features: [
        'Immersive landing page for a fictional creative studio',
        'Interactive 3D scene (Three.js / React Three Fiber)',
        'Scroll-based animations',
        'Micro-interactions with Framer Motion',
      ],
      appris: [],
    },
  },
  nebula: {
    fr: {
      features: [
        'Site marketing complet pour un produit SaaS fictif',
        'Pages : accueil, fonctionnalités, tarifs, démo, changelog, connexion et inscription',
        'Site multipage en Next.js',
        'Animations Framer Motion',
        'TypeScript de bout en bout',
      ],
      appris: [],
    },
    en: {
      features: [
        'Full marketing site for a fictional SaaS product',
        'Pages: home, features, pricing, demo, changelog, login and signup',
        'Multi-page Next.js build',
        'Framer Motion animations',
        'End-to-end TypeScript',
      ],
      appris: [],
    },
  },
  citypunks: {
    fr: {
      features: [
        'Landing page pour un jeu de rôle fictif en monde ouvert',
        'Univers cyberpunk',
        'Mise en page à fort impact visuel',
        'HTML, CSS et JavaScript',
      ],
      appris: [],
    },
    en: {
      features: [
        'Landing page for a fictional open-world RPG',
        'Cyberpunk setting',
        'Visually bold layout',
        'HTML, CSS and JavaScript',
      ],
      appris: [],
    },
  },
  auralis: {
    fr: {
      features: [
        'Chargement d’un morceau ou activation du micro',
        'Visuel généré en Canvas : particules, spectre radial, cœur pulsant',
        'Réaction en temps réel aux basses, aux médiums et aux aigus',
        '100 % JavaScript natif, sans librairie',
      ],
      appris: [],
    },
    en: {
      features: [
        'Load a track or enable the microphone',
        'Canvas visual: particles, radial spectrum, pulsing core',
        'Real-time reaction to bass, mids and treble',
        '100% vanilla JavaScript, no library',
      ],
      appris: [],
    },
  },
  'snake-python': {
    fr: {
      features: [
        'Jeu du serpent avec une ambiance d’éditeur de code',
        'Le serpent avale des jetons bleus et accélère à chaque prise',
        'Record sauvegardé en local',
        'Jouable au clavier, à la souris ou au doigt',
        '100 % JavaScript et Canvas',
      ],
      appris: [],
    },
    en: {
      features: [
        'Snake with a code-editor look',
        'The snake eats glowing tokens and speeds up with each one',
        'High score saved locally',
        'Playable with keyboard, mouse or touch',
        '100% JavaScript and Canvas',
      ],
      appris: [],
    },
  },
  'attrape-balises': {
    fr: {
      features: [
        'Des balises HTML tombent du ciel : on les attrape avec un panier',
        'Les bugs font perdre une vie',
        'Combos et multiplicateur de score',
        'Record sauvegardé en local',
        '100 % JavaScript natif',
      ],
      appris: [],
    },
    en: {
      features: [
        'HTML tags fall from the sky: catch them with a basket',
        'Bugs cost a life',
        'Combos and score multiplier',
        'High score saved locally',
        '100% vanilla JavaScript',
      ],
      appris: [],
    },
  },
  'aim-trainer': {
    fr: {
      features: [
        'Des cibles apparaissent et rétrécissent : il faut les toucher vite',
        'Manche de 30 secondes, de plus en plus rapide',
        'Score selon la rapidité, précision et temps de réaction moyen',
        'Record sauvegardé en local',
        '100 % JavaScript natif, jouable à la souris ou au doigt',
      ],
      appris: [],
    },
    en: {
      features: [
        'Targets appear and shrink: hit them fast',
        '30-second round that gets faster',
        'Score based on speed, accuracy and average reaction time',
        'High score saved locally',
        '100% vanilla JavaScript, playable with a mouse or a finger',
      ],
      appris: [],
    },
  },
};
