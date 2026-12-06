// ============================================================================
//  Contenu des pages /certifications (vue d'ensemble) et
//  /certifications/<id> (une page par certification) — épreuve de
//  certification du BTS SIO.
//
//  Pour chaque certification :
//   - year      : 1 (première année), 2 (deuxième année) ou 'extra'
//                 (formation complémentaire suivie en plus)
//   - image     : l'image qui représente la certification (carte + page)
//   - keywords  : les mots-clés affichés sur la carte
//   - badges    : les preuves en texte (classement, badges, cours terminés)
//   - screenshots : les captures d'écran cliquables (preuves)
//   - pdf       : la fiche de synthèse à télécharger (dans public/syntheses/)
//   - fr / en   : tous les textes, dans les deux langues
//
//  Pour en ajouter une : copie un bloc, change l'id et adapte les textes.
//  Les fichiers PDF sont générés à partir de ces données (voir le README).
// ============================================================================

export type CertYear = 1 | 2 | 'extra';

type CertText = {
  title: string;
  /** 1 à 2 phrases, affichées sur la carte et en introduction de la page */
  resume: string;
  presentation: string;
  /** Les grands thèmes / chapitres de la certification */
  contenu: string[];
  appris: string[];
  lienProjet: string;
  lienBts: string;
};

export type Certification = {
  id: string;
  provider: string;
  year: CertYear;
  image: { file: string; fr: string; en: string };
  keywords: { fr: string[]; en: string[] };
  badges?: { fr: string; en: string }[];
  screenshots?: { file: string; fr: string; en: string }[];
  pdf: { fr: string; en: string };
  fr: CertText;
  en: CertText;
};

export const CERTIFICATIONS: Certification[] = [
  // ==========================================================================
  //  PREMIÈRE ANNÉE
  // ==========================================================================
  {
    id: 'unity',
    provider: 'Unity',
    year: 1,
    image: {
      file: 'unity-projet.webp',
      fr: 'Vue de la scène de mon projet Unity : un parcours de plateforme',
      en: 'Scene view of my Unity project: a platformer course',
    },
    keywords: {
      fr: ['Unity', 'C#', 'MonoBehaviour', 'Collisions', 'Coroutines', 'Machine à états'],
      en: ['Unity', 'C#', 'MonoBehaviour', 'Collisions', 'Coroutines', 'State machine'],
    },
    screenshots: [
      {
        file: 'unity-projet.webp',
        fr: 'Mon projet Unity : parcours de plateforme (vue de la scène)',
        en: 'My Unity project: platformer course (scene view)',
      },
    ],
    pdf: {
      fr: 'syntheses/synthese-unity-fr.pdf',
      en: 'syntheses/summary-unity-en.pdf',
    },
    fr: {
      title: 'Unity — Développement de jeu vidéo (C#)',
      resume:
        "Découverte du moteur de jeu Unity avec un petit jeu de plateforme en C# : " +
        "collisions, zones de chute, réapparition du joueur et machine à états simple.",
      presentation:
        "J'ai découvert le moteur Unity en réalisant un petit jeu de plateforme " +
        "en C# : gestion des collisions, des zones de chute et de réapparition, " +
        "et une machine à états simple pour le joueur.",
      contenu: [
        'Les scripts C# orientés composants (MonoBehaviour)',
        'Les collisions et les triggers (OnTriggerEnter)',
        'Les coroutines pour les actions étalées dans le temps',
        'Les zones de chute et la réapparition du joueur',
        'Une machine à états simple pour le joueur',
      ],
      appris: [
        "L'écriture de scripts C# orientés composants (Unity utilise MonoBehaviour, différent d'une application C# classique)",
        'La gestion des collisions et des triggers (OnTriggerEnter)',
        "L'usage des coroutines pour des actions étalées dans le temps (chute, réapparition)",
      ],
      lienProjet:
        "Renforce mes compétences en C#, déjà pratiquées en cours (machine à " +
        "café, MusicAtoutV1 en WinForms et Entity Framework Core), mais dans " +
        "un contexte très différent : le fonctionnement par événements d'un " +
        "moteur de jeu plutôt que le MVC classique.",
      lienBts:
        "Diversifie les langages et les paradigmes pratiqués au-delà du " +
        "programme, ce qui montre une vraie curiosité technique.",
    },
    en: {
      title: 'Unity — Game development (C#)',
      resume:
        'Discovery of the Unity game engine with a small platformer written in C#: ' +
        'collisions, fall zones, player respawn and a simple state machine.',
      presentation:
        'I discovered the Unity engine by building a small platformer in C#: ' +
        'collision handling, fall and respawn zones, and a simple state ' +
        'machine for the player.',
      contenu: [
        'Component-based C# scripts (MonoBehaviour)',
        'Collisions and triggers (OnTriggerEnter)',
        'Coroutines for actions spread over time',
        'Fall zones and player respawn',
        'A simple state machine for the player',
      ],
      appris: [
        'Writing component-based C# scripts (Unity uses MonoBehaviour, quite different from a classic C# app)',
        'Handling collisions and triggers (OnTriggerEnter)',
        'Using coroutines for actions spread over time (falling, respawning)',
      ],
      lienProjet:
        'Reinforces my C# skills, already practiced in class (coffee machine ' +
        'app, MusicAtoutV1 in WinForms and Entity Framework Core), but in a ' +
        'very different context: the event-driven model of a game engine ' +
        'rather than classic MVC.',
      lienBts:
        'Diversifies the languages and paradigms practiced beyond the ' +
        'curriculum, which shows real technical curiosity.',
    },
  },

  // ==========================================================================
  //  DEUXIÈME ANNÉE
  // ==========================================================================
  {
    id: 'tryhackme',
    provider: 'TryHackMe',
    year: 2,
    image: {
      file: 'thm-rooms-1.webp',
      fr: 'Liste de salles TryHackMe complétées',
      en: 'List of completed TryHackMe rooms',
    },
    keywords: {
      fr: ['Cybersécurité', 'SOC', 'SIEM', 'Splunk', 'Linux', 'DFIR', 'Threat Intelligence'],
      en: ['Cybersecurity', 'SOC', 'SIEM', 'Splunk', 'Linux', 'DFIR', 'Threat Intelligence'],
    },
    badges: [
      { fr: 'Top 20 % du classement', en: 'Top 20% ranking' },
      { fr: '35 salles complétées', en: '35 rooms completed' },
      {
        fr: '2 badges obtenus (First Four, SOC Level-Up)',
        en: '2 badges earned (First Four, SOC Level-Up)',
      },
    ],
    screenshots: [
      { file: 'thm-profile.webp', fr: 'Mon profil TryHackMe', en: 'My TryHackMe profile' },
      { file: 'thm-badges.webp', fr: 'Badges obtenus', en: 'Badges earned' },
      { file: 'thm-rooms-1.webp', fr: 'Salles complétées (1/2)', en: 'Completed rooms (1/2)' },
      { file: 'thm-rooms-2.webp', fr: 'Salles complétées (2/2)', en: 'Completed rooms (2/2)' },
    ],
    pdf: {
      fr: 'syntheses/synthese-tryhackme-fr.pdf',
      en: 'syntheses/summary-tryhackme-en.pdf',
    },
    fr: {
      title: 'TryHackMe — Cybersécurité',
      resume:
        "Plateforme de formation pratique en cybersécurité : 35 salles complétées " +
        "(réseau, Linux, sécurité web, SIEM, réponse à incident), Top 20 % du " +
        "classement et 2 badges.",
      presentation:
        "TryHackMe est une plateforme de formation pratique en cybersécurité, " +
        "à travers des scénarios réels (machines virtuelles et applications " +
        "web accessibles directement dans le navigateur). J'y ai complété 35 " +
        "salles, dont des parcours sur les fondamentaux réseau, Linux, la " +
        "sécurité web, le monitoring (SIEM, Splunk, M365, Entra ID), la " +
        "réponse à incident et l'investigation numérique.",
      contenu: [
        'Les fondamentaux réseau et système (Linux Fundamentals, Windows Fundamentals)',
        'La sécurité web',
        'Le monitoring et la supervision (SIEM, Splunk, M365, Entra ID)',
        "La réponse à incident et l'investigation numérique (DFIR)",
        "La veille sur les menaces (Threat Intelligence) et l'analyse de logiciels malveillants (Malware Analysis)",
        "La sécurité liée à l'IA (menaces, threat modelling)",
      ],
      appris: [
        'Les bases réseau et système (Linux Fundamentals, Windows Fundamentals, représentation des données)',
        "Les fondamentaux de la sécurité offensive et défensive, et le vocabulaire d'un SOC (Threat Intelligence, DFIR, Malware Analysis, SIEM)",
        "La recherche technique efficace (moteurs spécialisés comme Shodan, Censys, VirusTotal, et haveibeenpwned.com pour repérer des fuites de données)",
        "La détection et l'analyse d'incidents : repérer une adresse IP malveillante dans des logs et la bloquer dans un pare-feu",
        "Des notions de sécurité liées à l'IA (menaces, threat modelling)",
      ],
      lienProjet:
        "La sécurité web est le complément direct du développement web : " +
        "comprendre comment une faille est exploitée aide à écrire du code " +
        "plus sûr. En stage, j'ai justement dû diagnostiquer et corriger une " +
        "faille CSRF sur l'API de commande, une situation très proche de ce " +
        "que travaille TryHackMe.",
      lienBts:
        "Complète directement la compétence C1 (gérer le patrimoine " +
        "informatique) et la compétence C2 (répondre aux incidents et aux " +
        "demandes d'assistance) du référentiel BTS SIO, vues en cours sous un " +
        "angle plus théorique.",
    },
    en: {
      title: 'TryHackMe — Cybersecurity',
      resume:
        'Hands-on cybersecurity training platform: 35 rooms completed (network, ' +
        'Linux, web security, SIEM, incident response), Top 20% ranking and 2 badges.',
      presentation:
        'TryHackMe is a hands-on cybersecurity training platform built ' +
        'around real scenarios (virtual machines and web apps run directly ' +
        "in the browser). I've completed 35 rooms, including paths on " +
        'network and Linux fundamentals, web security, monitoring (SIEM, ' +
        'Splunk, M365, Entra ID), incident response and digital forensics.',
      contenu: [
        'Network and system fundamentals (Linux Fundamentals, Windows Fundamentals)',
        'Web security',
        'Monitoring and supervision (SIEM, Splunk, M365, Entra ID)',
        'Incident response and digital forensics (DFIR)',
        'Threat Intelligence and Malware Analysis',
        'AI-related security (threats, threat modelling)',
      ],
      appris: [
        'Network and system basics (Linux Fundamentals, Windows Fundamentals, data representation)',
        'Offensive and defensive security fundamentals, and SOC vocabulary (Threat Intelligence, DFIR, Malware Analysis, SIEM)',
        'Effective technical research (specialized search engines like Shodan, Censys, VirusTotal, and haveibeenpwned.com to spot data breaches)',
        'Incident detection and analysis: spotting a malicious IP address in logs and blocking it in a firewall',
        'AI-related security concepts (threats, threat modelling)',
      ],
      lienProjet:
        'Web security is the direct counterpart to web development: ' +
        'understanding how a flaw is exploited helps write safer code. ' +
        'During my internship, I actually had to diagnose and fix a CSRF ' +
        'flaw on the order API, a situation very close to what TryHackMe ' +
        'covers.',
      lienBts:
        'Directly complements competency C1 (managing the IT estate) and ' +
        'competency C2 (responding to incidents and support requests) from ' +
        'the BTS SIO curriculum, usually seen from a more theoretical angle ' +
        'in class.',
    },
  },

  // ==========================================================================
  //  FORMATIONS COMPLÉMENTAIRES (suivies en plus du programme)
  // ==========================================================================
  {
    id: 'openclassrooms',
    provider: 'OpenClassrooms',
    year: 'extra',
    image: {
      file: 'openclassrooms-ux.svg',
      fr: 'Illustration : maquette de site web, pastilles de couleurs et courbe d’animation',
      en: 'Illustration: website mockup, color swatches and animation curve',
    },
    keywords: {
      fr: ['UX design', 'WordPress', 'Figma', 'CSS', 'Animations', 'Maquettage'],
      en: ['UX design', 'WordPress', 'Figma', 'CSS', 'Animations', 'Mockups'],
    },
    badges: [
      {
        fr: 'Découvrez les fondamentaux de l’UX design — terminé',
        en: 'UX design fundamentals — completed',
      },
      {
        fr: 'Créez votre premier site avec WordPress 6 — terminé',
        en: 'Build your first site with WordPress 6 — completed',
      },
      { fr: 'Créez une maquette web avec Figma — 91 %', en: 'Design a web mockup with Figma — 91%' },
      { fr: 'Créez des animations CSS modernes — 95 %', en: 'Build modern CSS animations — 95%' },
    ],
    pdf: {
      fr: 'syntheses/synthese-openclassrooms-fr.pdf',
      en: 'syntheses/summary-openclassrooms-en.pdf',
    },
    fr: {
      title: 'OpenClassrooms — Web & UX',
      resume:
        "Cours en ligne sur le front-end et l'UX : fondamentaux de l'UX design, " +
        "WordPress, maquettes avec Figma et animations CSS modernes.",
      presentation:
        "OpenClassrooms propose des cours en ligne certifiants. Je m'y suis " +
        "concentré sur le front-end et l'UX : fondamentaux de l'UX design, " +
        "création de site avec WordPress, maquettage avec Figma et " +
        "animations CSS modernes.",
      contenu: [
        "Les fondamentaux de l'UX design (cours terminé)",
        'Créer son premier site avec WordPress 6 (cours terminé)',
        'Créer une maquette web avec Figma (91 % du cours)',
        'Créer des animations CSS modernes (95 % du cours)',
      ],
      appris: [
        "Les bases de l'UX design : comprendre un besoin utilisateur avant de coder",
        'La prise en main de WordPress pour créer un site rapidement',
        'Le prototypage et le maquettage avec Figma',
        'Des techniques CSS modernes pour animer une interface',
      ],
      lienProjet:
        "Ces cours complètent directement mon profil de développeur web : " +
        "ils couvrent la partie conception et UX en amont du code, que je ne " +
        "vois pas autant en cours qu'en développement pur.",
      lienBts:
        "Renforce la compétence C3 (développer la présence en ligne de " +
        "l'organisation) avec une approche plus centrée sur l'utilisateur " +
        "final.",
    },
    en: {
      title: 'OpenClassrooms — Web & UX',
      resume:
        'Online courses on front-end and UX: UX design fundamentals, WordPress, ' +
        'mockups with Figma and modern CSS animations.',
      presentation:
        'OpenClassrooms offers certifying online courses. I focused on ' +
        'front-end and UX: UX design fundamentals, building a site with ' +
        'WordPress, mockups with Figma, and modern CSS animations.',
      contenu: [
        'UX design fundamentals (course completed)',
        'Building your first site with WordPress 6 (course completed)',
        'Designing a web mockup with Figma (91% of the course)',
        'Building modern CSS animations (95% of the course)',
      ],
      appris: [
        'UX design basics: understanding a user need before writing code',
        'Getting started with WordPress to build a site quickly',
        'Prototyping and mockups with Figma',
        'Modern CSS techniques to animate an interface',
      ],
      lienProjet:
        'These courses directly complement my web developer profile: they ' +
        "cover the design and UX side upstream of the code, which I don't see " +
        'as much in class as pure development.',
      lienBts:
        "Reinforces competency C3 (developing the organization's online " +
        'presence) with a more user-centered approach.',
    },
  },
<<<<<<< HEAD
=======
  {
    id: 'unity',
    provider: 'Unity',
    screenshots: [
      {
        file: 'unity-projet.webp',
        fr: 'Mon projet Unity : parcours de plateforme (vue de la scène)',
        en: 'My Unity project: platformer course (scene view)',
      },
    ],
    fr: {
      title: 'Unity — Développement de jeu vidéo (C#)',
      presentation:
        "En dehors des cours, j'ai exploré le moteur Unity avec un petit " +
        "jeu de plateforme en C# : gestion des collisions, des zones de " +
        "chute et de réapparition, machine à états simple pour le joueur.",
      appris: [
        "L'écriture de scripts C# orientés composants (Unity utilise MonoBehaviour, différent d'une appli C# classique)",
        'La gestion des collisions et des triggers (OnTriggerEnter)',
        "L'usage des coroutines pour des actions étalées dans le temps (chute, réapparition)",
      ],
      lienProjet:
        "Renforce mes compétences C#, déjà pratiquées en cours (machine à " +
        "café, MusicAtoutV1 en WinForms/Entity Framework Core) mais dans un " +
        "contexte très différent : l'event-driven du moteur de jeu plutôt " +
        "que le MVC classique.",
      lienBts:
        "Diversifie les langages et paradigmes pratiqués au-delà du " +
        "programme, utile pour montrer une curiosité technique au jury.",
    },
    en: {
      title: 'Unity — Game development (C#)',
      presentation:
        "Outside of class, I explored the Unity engine with a small " +
        "platformer built in C#: collision handling, fall and respawn " +
        "zones, a simple state machine for the player.",
      appris: [
        'Writing component-based C# scripts (Unity uses MonoBehaviour, quite different from a classic C# app)',
        'Handling collisions and triggers (OnTriggerEnter)',
        'Using coroutines for actions spread over time (falling, respawning)',
      ],
      lienProjet:
        'Reinforces my C# skills, already practiced in class (coffee ' +
        'machine app, MusicAtoutV1 in WinForms/Entity Framework Core) but ' +
        'in a very different context: the game engine\u2019s event-driven ' +
        'model rather than classic MVC.',
      lienBts:
        'Diversifies the languages and paradigms practiced beyond the ' +
        'curriculum — useful to show technical curiosity to the jury.',
    },
  },
>>>>>>> 63937effe511208b151dfae2bb306c0980f6ad2b
];

/** Les certifications d'une année donnée, dans l'ordre du tableau ci-dessus. */
export function certificationsByYear(year: CertYear): Certification[] {
  return CERTIFICATIONS.filter((c) => c.year === year);
}
