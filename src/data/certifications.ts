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
  /** Les difficultés rencontrées (écrites avec mes mots) */
  difficultes: string;
  /** Le bilan : résultat obtenu et ce que je ferais différemment */
  bilan: string;
  /** Pitch oral : 3 phrases pour présenter, 3 pour justifier le choix */
  oralPresenter: string[];
  oralJustifier: string[];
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
  /** Les compétences du référentiel BTS SIO (ids de REFERENTIEL) travaillées */
  competences: string[];
  fr: CertText;
  en: CertText;
};

export type Competence = { id: string; fr: string; en: string };
export type Bloc = { id: string; fr: string; en: string; competences: Competence[] };

/** Le référentiel BTS SIO, option SLAM (grille fournie par le professeur). */
export const REFERENTIEL: Bloc[] = [
  {
    id: 'bloc1',
    fr: 'Bloc n° 1 — Support et mise à disposition de services informatiques',
    en: 'Block 1 — Support and delivery of IT services',
    competences: [
      { id: 'b1-patrimoine', fr: 'Gérer le patrimoine informatique', en: 'Manage the IT estate' },
      {
        id: 'b1-incidents',
        fr: "Répondre aux incidents et aux demandes d'assistance et d'évolution",
        en: 'Respond to incidents and to support and change requests',
      },
      {
        id: 'b1-presence',
        fr: "Développer la présence en ligne de l'organisation",
        en: "Develop the organization's online presence",
      },
      { id: 'b1-projet', fr: 'Travailler en mode projet', en: 'Work in project mode' },
      {
        id: 'b1-service',
        fr: 'Mettre à disposition des utilisateurs un service informatique',
        en: 'Provide users with an IT service',
      },
      {
        id: 'b1-devpro',
        fr: 'Organiser son développement professionnel',
        en: 'Organize your professional development',
      },
    ],
  },
  {
    id: 'bloc2',
    fr: "Bloc n° 2 — Conception et développement d'applications",
    en: 'Block 2 — Designing and developing applications',
    competences: [
      {
        id: 'b2-conception',
        fr: "Conception et développement d'applications",
        en: 'Application design and development',
      },
      {
        id: 'b2-solution',
        fr: 'Concevoir et développer une solution applicative',
        en: 'Design and develop an application solution',
      },
      {
        id: 'b2-maintenance',
        fr: "Assurer la maintenance corrective ou évolutive d'une solution applicative",
        en: 'Provide corrective or evolutive maintenance of an application solution',
      },
      { id: 'b2-donnees', fr: 'Gérer les données', en: 'Manage data' },
    ],
  },
  {
    id: 'bloc3',
    fr: 'Bloc n° 3 — Cybersécurité des services informatiques',
    en: 'Block 3 — Cybersecurity of IT services',
    competences: [
      {
        id: 'b3-rgpd',
        fr: 'Protéger les données à caractère personnel',
        en: 'Protect personal data',
      },
      {
        id: 'b3-identite',
        fr: "Préserver l'identité numérique de l'organisation",
        en: "Preserve the organization's digital identity",
      },
      {
        id: 'b3-equipements',
        fr: 'Sécuriser les équipements et les usages des utilisateurs',
        en: 'Secure equipment and user practices',
      },
      {
        id: 'b3-cyberattaques',
        fr: "Garantir la disponibilité, l'intégrité et la confidentialité des services informatiques et des données de l'organisation face à des cyberattaques",
        en: "Guarantee the availability, integrity and confidentiality of IT services and the organization's data against cyberattacks",
      },
      {
        id: 'b3-appli',
        fr: "Assurer la cybersécurité d'une solution applicative et de son développement",
        en: 'Ensure the cybersecurity of an application solution and its development',
      },
    ],
  },
];

export const CERTIFICATIONS: Certification[] = [
  // ==========================================================================
  //  PREMIÈRE ANNÉE
  // ==========================================================================
  {
    id: 'unity',
    provider: 'Unity',
    year: 1,
    competences: ['b2-conception', 'b2-solution'],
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
        "Bloc n° 2 — Conception et développement d'applications : « Concevoir " +
        "et développer une solution applicative ». Je pratique le C# dans un " +
        "contexte différent (moteur de jeu), ce qui diversifie les " +
        "paradigmes que je maîtrise.",
      difficultes:
        "La principale difficulté a été de comprendre les coroutines : ce sont des actions étalées dans le temps (comme la chute et la réapparition du joueur), qui ne fonctionnent pas comme du code C# classique.",
      bilan:
        "J'ai réalisé un petit jeu de plateforme avec ses collisions, ses zones de chute et sa machine à états. Si c'était à refaire, je prendrais des notes et des captures d'écran dès le début, pour garder une trace de chaque étape.",
      oralPresenter: [
        "Unity est un moteur de jeu vidéo ; je l'ai découvert en réalisant un petit jeu de plateforme en C#.",
        "J'y ai travaillé les collisions et les triggers, les coroutines pour les actions étalées dans le temps, et une machine à états simple pour le joueur.",
        "Le résultat est un parcours de plateforme avec des zones de chute et de réapparition du joueur.",
      ],
      oralJustifier: [
        "Cela renforce mes compétences en C#, déjà pratiquées en cours (machine à café, MusicAtoutV1 en WinForms et Entity Framework Core), mais avec un fonctionnement par événements plutôt que le MVC classique.",
        "Cela correspond au Bloc 2 : concevoir et développer une solution applicative.",
        "Ma principale difficulté a été de comprendre les coroutines ; si c'était à refaire, je prendrais des notes et des captures d'écran dès le début.",
      ],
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
        'Block 2 — Designing and developing applications: "Design and develop ' +
        'an application solution". I practice C# in a different context ' +
        '(game engine), which broadens the paradigms I work with.',
      difficultes:
        "The main difficulty was understanding coroutines: they are actions spread over time (such as the player falling and respawning), which do not work like classic C# code.",
      bilan:
        "I built a small platformer with collisions, fall zones and a simple state machine. If I did it again, I would take notes and screenshots from the start to keep a record of every step.",
      oralPresenter: [
        "Unity is a video game engine; I discovered it by building a small C# platformer.",
        "I worked on collisions and triggers, coroutines for actions spread over time, and a simple state machine for the player.",
        "The result is a platform course with fall zones and player respawn.",
      ],
      oralJustifier: [
        "It strengthens my C# skills, already practiced in class (coffee machine, MusicAtoutV1 with WinForms and Entity Framework Core), but in an event-driven context instead of classic MVC.",
        "It matches Block 2: design and develop an application solution.",
        "My main difficulty was understanding coroutines; if I did it again, I would take notes and screenshots from the start.",
      ],
    },
  },

  // ==========================================================================
  //  DEUXIÈME ANNÉE
  // ==========================================================================
  {
    id: 'tryhackme',
    provider: 'TryHackMe',
    year: 2,
    competences: ['b3-cyberattaques', 'b3-appli'],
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
      { fr: 'Top 15 % du classement', en: 'Top 15% ranking' },
      { fr: '46 salles complétées', en: '46 rooms completed' },
      {
        fr: '3 badges obtenus (First Four, SOC Level-Up, First alert closed)',
        en: '3 badges earned (First Four, SOC Level-Up, First alert closed)',
      },
    ],
    screenshots: [
      { file: 'thm-profile.webp', fr: 'Mon profil TryHackMe (Top 15 %)', en: 'My TryHackMe profile (Top 15%)' },
      { file: 'thm-badges.webp', fr: 'Badges obtenus (3)', en: 'Badges earned (3)' },
      { file: 'thm-rooms-1.webp', fr: 'Salles complétées (1/6)', en: 'Completed rooms (1/6)' },
      { file: 'thm-rooms-2.webp', fr: 'Salles complétées (2/6)', en: 'Completed rooms (2/6)' },
      { file: 'thm-rooms-3.webp', fr: 'Salles complétées (3/6)', en: 'Completed rooms (3/6)' },
      { file: 'thm-rooms-4.webp', fr: 'Salles complétées (4/6)', en: 'Completed rooms (4/6)' },
      { file: 'thm-rooms-5.webp', fr: 'Salles complétées (5/6)', en: 'Completed rooms (5/6)' },
      { file: 'thm-rooms-6.webp', fr: 'Salles complétées (6/6)', en: 'Completed rooms (6/6)' },
    ],
    pdf: {
      fr: 'syntheses/synthese-tryhackme-fr.pdf',
      en: 'syntheses/summary-tryhackme-en.pdf',
    },
    fr: {
      title: 'TryHackMe — Cybersécurité',
      resume:
        "Plateforme de formation pratique en cybersécurité : 46 salles complétées " +
        "(réseau, Linux, Python, sécurité web, SIEM, réponse à incident), Top 15 % du classement et 3 badges.",
      presentation:
        "TryHackMe est une plateforme de formation pratique en cybersécurité, " +
        "à travers des scénarios réels (machines virtuelles et applications " +
        "web accessibles directement dans le navigateur). J'y ai complété 46 " +
        "salles, dont des parcours sur les fondamentaux réseau, Linux, la " +
        "sécurité web, le monitoring (SIEM, Splunk, Wazuh, M365, Entra ID), la " +
        "réponse à incident et l'investigation numérique.",
      contenu: [
        'Les fondamentaux réseau et système (Linux Fundamentals, Windows Fundamentals)',
        'Les bases de Python (Python Basics)',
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
        "Bloc n° 3 — Cybersécurité des services informatiques : « Garantir la " +
        "disponibilité, l'intégrité et la confidentialité des services " +
        "informatiques et des données de l'organisation face à des " +
        "cyberattaques » et « Assurer la cybersécurité d'une solution " +
        "applicative et de son développement ».",
      difficultes:
        "Les outils de SIEM comme Splunk, et les salles de niveau Medium ou Hard, plus exigeantes que les salles faciles, ont été les passages les plus difficiles.",
      bilan:
        "J'ai complété 46 salles, atteint le Top 15 % du classement et obtenu 3 badges. Si c'était à refaire, je prendrais des notes et des captures d'écran dès le début, pour garder une trace de chaque salle.",
      oralPresenter: [
        "TryHackMe est une plateforme de formation pratique en cybersécurité, avec des machines virtuelles et des applications web accessibles dans le navigateur.",
        "J'ai complété 46 salles : réseau, Linux, sécurité web, monitoring avec SIEM, Splunk, M365 et Entra ID, réponse à incident et investigation numérique.",
        "J'ai atteint le Top 15 % du classement et obtenu 3 badges : First Four, SOC Level-Up et First alert closed.",
      ],
      oralJustifier: [
        "La sécurité web est le complément direct du développement web : comprendre comment une faille est exploitée aide à écrire du code plus sûr.",
        "En stage, j'ai dû diagnostiquer et corriger une faille CSRF sur l'API de commande, une situation très proche de ce que travaille TryHackMe.",
        "Cela correspond au Bloc 3 : la cybersécurité des services informatiques et d'une solution applicative. Mes difficultés : les outils SIEM comme Splunk et les salles Medium ou Hard.",
      ],
    },
    en: {
      title: 'TryHackMe — Cybersecurity',
      resume:
        'Hands-on cybersecurity training platform: 46 rooms completed (network, ' +
        'Linux, Python, web security, SIEM, incident response), Top 15% ranking and 3 badges.',
      presentation:
        'TryHackMe is a hands-on cybersecurity training platform built ' +
        'around real scenarios (virtual machines and web apps run directly ' +
        "in the browser). I've completed 46 rooms, including paths on " +
        'network and Linux fundamentals, web security, monitoring (SIEM, ' +
        'Splunk, M365, Entra ID), incident response and digital forensics.',
      contenu: [
        'Network and system fundamentals (Linux Fundamentals, Windows Fundamentals)',
        'Python basics (Python Basics)',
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
        'Block 3 — Cybersecurity of IT services: "Guarantee the availability, ' +
        'integrity and confidentiality of IT services and the ' +
        "organization's data against cyberattacks\" and \"Ensure the " +
        'cybersecurity of an application solution and its development".',
      difficultes:
        "SIEM tools such as Splunk, and the Medium and Hard rooms, which are more demanding than the easy ones, were the hardest parts.",
      bilan:
        "I completed 46 rooms, reached the top 15% of the leaderboard and earned 3 badges. If I did it again, I would take notes and screenshots from the start to keep a record of every room.",
      oralPresenter: [
        "TryHackMe is a hands-on cybersecurity training platform, with virtual machines and web applications available in the browser.",
        "I completed 46 rooms: networking, Linux, web security, monitoring with SIEM, Splunk, M365 and Entra ID, incident response and digital investigation.",
        "I reached the top 15% of the leaderboard and earned 3 badges: First Four, SOC Level-Up and First alert closed.",
      ],
      oralJustifier: [
        "Web security is the direct complement of web development: understanding how a flaw is exploited helps write safer code.",
        "During my internship I had to diagnose and fix a CSRF flaw in the order API, a situation very close to what TryHackMe teaches.",
        "It matches Block 3: cybersecurity of IT services and of an application solution. My difficulties were SIEM tools such as Splunk and the Medium and Hard rooms.",
      ],
    },
  },

  // ==========================================================================
  //  FORMATIONS COMPLÉMENTAIRES (suivies en plus du programme)
  // ==========================================================================
  {
    id: 'openclassrooms',
    provider: 'OpenClassrooms',
    year: 'extra',
    competences: ['b1-presence', 'b1-devpro'],
    image: {
      file: 'openclassrooms-ux.svg',
      fr: 'Illustration : maquette de site web, pastilles de couleurs et courbe d’animation',
      en: 'Illustration: website mockup, color swatches and animation curve',
    },
    keywords: {
      fr: ['Web', 'UX design', 'WordPress', 'Mise en ligne', 'Figma', 'CSS', 'Animations', 'IA', 'GitHub Copilot'],
      en: ['Web', 'UX design', 'WordPress', 'Going live', 'Figma', 'CSS', 'Animations', 'AI', 'GitHub Copilot'],
    },
    badges: [
      { fr: 'Comprendre le Web — terminé', en: 'Understanding the Web — completed' },
      {
        fr: 'Découvrez les fondamentaux de l’UX design — terminé',
        en: 'UX design fundamentals — completed',
      },
      {
        fr: 'Créez des animations CSS modernes — terminé (3/3 objectifs pédagogiques)',
        en: 'Build modern CSS animations — completed (3/3 learning objectives)',
      },
      {
        fr: 'Créez votre premier site avec WordPress 6 — terminé',
        en: 'Build your first site with WordPress 6 — completed',
      },
      { fr: 'Allez plus loin avec WordPress — terminé', en: 'Go further with WordPress — completed' },
      { fr: 'Mettez en ligne votre site web — terminé', en: 'Put your website online — completed' },
      {
        fr: 'Objectif IA : initiez-vous à l’intelligence artificielle — terminé',
        en: 'AI goal: get started with artificial intelligence — completed',
      },
      {
        fr: 'Comprenez et analysez du code grâce à GitHub Copilot et Copilot Chat — terminé',
        en: 'Understand and analyze code with GitHub Copilot and Copilot Chat — completed',
      },
      { fr: 'Créez une maquette web avec Figma — 91 % de progression', en: 'Design a web mockup with Figma — 91% progress' },
      {
        fr: 'Adoptez Visual Studio comme environnement de développement — 73 % de progression',
        en: 'Adopt Visual Studio as your development environment — 73% progress',
      },
    ],
    screenshots: [
      {
        file: 'openclassrooms-cours-suivis.webp',
        fr: 'Espace étudiant OpenClassrooms : cours suivis (animations CSS terminé, Figma 91 %, Objectif IA terminé, Visual Studio 73 %)',
        en: 'OpenClassrooms student area: followed courses (CSS animations completed, Figma 91%, AI completed, Visual Studio 73%)',
      },
      {
        file: 'openclassrooms-cours-wordpress.webp',
        fr: 'Cours suivis : WordPress 6, Allez plus loin avec WordPress, Mettez en ligne votre site web (terminés)',
        en: 'Followed courses: WordPress 6, Go further with WordPress, Put your website online (completed)',
      },
      {
        fr: 'Cours suivis : Comprendre le Web, animations CSS, fondamentaux de l’UX design, GitHub Copilot (terminés)',
        en: 'Followed courses: Understanding the Web, CSS animations, UX design fundamentals, GitHub Copilot (completed)',
        file: 'openclassrooms-cours-web-ux.webp',
      },
      {
        file: 'openclassrooms-css.webp',
        fr: 'Cours « Créez des animations CSS modernes » : progression 100 %, 3 objectifs pédagogiques sur 3',
        en: 'Course "Build modern CSS animations": 100% progress, 3 of 3 learning objectives',
      },
    ],
    pdf: {
      fr: 'syntheses/synthese-openclassrooms-fr.pdf',
      en: 'syntheses/summary-openclassrooms-en.pdf',
    },
    fr: {
      title: 'OpenClassrooms — Web & UX',
      resume:
        "Cours en ligne sur le web, l'UX et le développement : fondamentaux du " +
        "Web, UX design, WordPress, mise en ligne, maquettes Figma, animations " +
        "CSS, IA et GitHub Copilot.",
      presentation:
        "OpenClassrooms propose des cours en ligne. Depuis janvier 2026, j'ai " +
        "suivi en autonomie plusieurs cours autour du web et du développement : " +
        "les fondamentaux du Web, l'UX design, la création et la mise en ligne " +
        "d'un site avec WordPress, le maquettage avec Figma, les animations CSS " +
        "modernes, une initiation à l'intelligence artificielle et l'analyse de " +
        "code avec GitHub Copilot. D'autres cours sont en cours, comme Figma et " +
        "Visual Studio.",
      contenu: [
        'Comprendre le Web (cours terminé)',
        "Les fondamentaux de l'UX design (cours terminé)",
        'Créer des animations CSS modernes (cours terminé, 3/3 objectifs)',
        'Créer son premier site avec WordPress 6, puis aller plus loin avec WordPress (cours terminés)',
        'Mettre en ligne son site web (cours terminé)',
        "Objectif IA : s'initier à l'intelligence artificielle (cours terminé)",
        'Comprendre et analyser du code avec GitHub Copilot et Copilot Chat (cours terminé)',
        'Créer une maquette web avec Figma (91 % de progression)',
        'Adopter Visual Studio comme environnement de développement (73 % de progression)',
      ],
      appris: [
        "Le fonctionnement du Web et les bases de l'UX design : comprendre un besoin utilisateur avant de coder",
        'La prise en main de WordPress pour créer un site, puis le mettre en ligne',
        'Le prototypage et le maquettage avec Figma',
        'Des techniques CSS modernes pour animer une interface',
        "Une première approche de l'intelligence artificielle et de GitHub Copilot pour comprendre du code",
      ],
      lienProjet:
        "Ces cours complètent directement mon profil de développeur web : " +
        "ils couvrent la conception, l'UX et la mise en ligne en amont et en " +
        "aval du code, que je ne vois pas autant en cours qu'en " +
        "développement pur.",
      lienBts:
        "Bloc n° 1 — Support et mise à disposition de services informatiques : " +
        "« Développer la présence en ligne de l'organisation » (UX, WordPress, " +
        "maquettes, animations, mise en ligne) et « Organiser son " +
        "développement professionnel » (cours suivis en autonomie).",
      difficultes:
        "La principale difficulté a été l'autonomie : suivre plusieurs cours en parallèle demande de s'organiser seul pour avancer.",
      bilan:
        "J'ai terminé 8 cours et 2 sont en cours (Figma à 91 % et Visual Studio à 73 %). Si c'était à refaire, je prendrais des notes et des captures d'écran dès le début, pour garder une trace de chaque cours.",
      oralPresenter: [
        "OpenClassrooms propose des cours en ligne ; depuis janvier 2026, j'ai suivi en autonomie des cours sur le web et le développement.",
        "J'ai terminé 8 cours, dont WordPress, la mise en ligne d'un site, les animations CSS et une initiation à l'IA.",
        "Deux autres sont en cours : Figma à 91 % et Visual Studio à 73 %.",
      ],
      oralJustifier: [
        "Ces cours complètent mon profil de développeur web : conception, UX et mise en ligne autour du code.",
        "Cela correspond au Bloc 1 : développer la présence en ligne de l'organisation et organiser mon développement professionnel.",
        "Ma difficulté a été l'autonomie : suivre plusieurs cours en parallèle demande de s'organiser seul.",
      ],
    },
    en: {
      title: 'OpenClassrooms — Web & UX',
      resume:
        'Online courses on the web, UX and development: web fundamentals, UX ' +
        'design, WordPress, going live, Figma mockups, CSS animations, AI and ' +
        'GitHub Copilot.',
      presentation:
        'OpenClassrooms offers online courses. Since January 2026, I have ' +
        'independently followed several courses on the web and development: ' +
        'web fundamentals, UX design, building and publishing a site with ' +
        'WordPress, mockups with Figma, modern CSS animations, an introduction ' +
        'to artificial intelligence and code analysis with GitHub Copilot. ' +
        'Other courses are in progress, such as Figma and Visual Studio.',
      contenu: [
        'Understanding the Web (course completed)',
        'UX design fundamentals (course completed)',
        'Building modern CSS animations (course completed, 3/3 objectives)',
        'Building your first site with WordPress 6, then going further with WordPress (courses completed)',
        'Putting your website online (course completed)',
        'AI goal: getting started with artificial intelligence (course completed)',
        'Understanding and analyzing code with GitHub Copilot and Copilot Chat (course completed)',
        'Designing a web mockup with Figma (91% progress)',
        'Adopting Visual Studio as your development environment (73% progress)',
      ],
      appris: [
        'How the Web works and UX design basics: understanding a user need before writing code',
        'Getting started with WordPress to build a site, then publish it',
        'Prototyping and mockups with Figma',
        'Modern CSS techniques to animate an interface',
        'A first approach to artificial intelligence and GitHub Copilot to understand code',
      ],
      lienProjet:
        'These courses directly complement my web developer profile: they ' +
        'cover design, UX and going live, upstream and downstream of the code, ' +
        "which I don't see as much in class as pure development.",
      lienBts:
        'Block 1 — Support and delivery of IT services: "Develop the ' +
        'organization\'s online presence" (UX, WordPress, mockups, ' +
        'animations, going live) and "Organize your professional ' +
        'development" (courses followed independently).',
      difficultes:
        "The main difficulty was working independently: following several courses in parallel means organizing yourself to keep moving forward.",
      bilan:
        "I completed 8 courses and 2 are in progress (Figma at 91% and Visual Studio at 73%). If I did it again, I would take notes and screenshots from the start to keep a record of every course.",
      oralPresenter: [
        "OpenClassrooms offers online courses; since January 2026 I have independently followed courses on the web and development.",
        "I completed 8 courses, including WordPress, putting a site online, CSS animations and an introduction to AI.",
        "Two more are in progress: Figma at 91% and Visual Studio at 73%.",
      ],
      oralJustifier: [
        "These courses complete my web developer profile: design, UX and going live around the code.",
        "It matches Block 1: develop the organization's online presence and organize my professional development.",
        "My difficulty was working independently: following several courses in parallel means organizing yourself.",
      ],
    },
  },
  {
    id: 'pix',
    provider: 'Pix',
    year: 'extra',
    competences: ['b2-donnees', 'b3-rgpd', 'b3-equipements'],
    image: {
      file: 'pix-attestation.webp',
      fr: 'Attestation de certification Pix : 465 pix sur 896',
      en: 'Pix certification statement: 465 pix out of 896',
    },
    keywords: {
      fr: ['Pix', 'Compétences numériques', 'Données', 'Programmation', 'Veille', 'Sécurité'],
      en: ['Pix', 'Digital skills', 'Data', 'Programming', 'Information watch', 'Security'],
    },
    badges: [
      { fr: 'Score : 465 pix sur 896', en: 'Score: 465 pix out of 896' },
      { fr: '16 compétences certifiées (niveaux de 2 à 5 sur 7)', en: '16 certified skills (levels 2 to 5 out of 7)' },
      { fr: 'Certification délivrée le 23/01/2024', en: 'Certification issued on 23/01/2024' },
      {
        fr: 'Code de vérification P-YB6CHHHY (app.pix.fr/verification-certificat)',
        en: 'Verification code P-YB6CHHHY (app.pix.fr/verification-certificat)',
      },
    ],
    screenshots: [
      {
        file: 'pix-attestation.webp',
        fr: 'Attestation de certification Pix (465 pix)',
        en: 'Pix certification statement (465 pix)',
      },
    ],
    pdf: {
      fr: 'syntheses/synthese-pix-fr.pdf',
      en: 'syntheses/summary-pix-en.pdf',
    },
    fr: {
      title: 'Pix — Compétences numériques',
      resume:
        "Certification Pix obtenue le 23/01/2024 avec 465 pix sur 896 : 16 compétences " +
        "numériques évaluées sur 5 domaines, avec des niveaux de 2 à 5 sur 7.",
      presentation:
        "Pix est un service public d'évaluation et de certification des compétences " +
        "numériques. La certification porte sur 5 domaines : information et données, " +
        "communication et collaboration, création de contenu, protection et sécurité, " +
        "environnement numérique. Je l'ai passée au lycée (LPO Guy Môquet - Etienne " +
        "Lenoir) et j'ai obtenu 465 pix sur 896. Elle est reconnue comme " +
        "professionnalisante par France compétences à partir de 120 pix.",
      contenu: [
        "Information et données : gérer des données, traiter des données, mener une recherche et une veille d'information",
        'Communication et collaboration : interagir, s’insérer dans le monde numérique, partager et publier, collaborer',
        'Création de contenu : développer des documents multimédia et textuels, adapter les documents à leur finalité, programmer',
        "Protection et sécurité : sécuriser l'environnement numérique, protéger la santé et l'environnement, protéger les données personnelles",
        'Environnement numérique : résoudre des problèmes techniques, construire un environnement numérique',
      ],
      appris: [
        "Mes meilleurs niveaux (5 sur 7) : résoudre des problèmes techniques et construire un environnement numérique",
        "Niveau 4 sur 7 : gérer des données, mener une recherche et une veille d'information, interagir, partager et publier",
        "Niveau 3 sur 7 : programmer, développer des documents multimédia et s'insérer dans le monde numérique",
        "Niveau 2 sur 7 : traiter des données, collaborer, rédiger et adapter des documents, et les trois compétences de protection et sécurité",
      ],
      lienProjet:
        "Résoudre des problèmes techniques, gérer des données et programmer sont des " +
        "bases du métier de développeur web. Les niveaux les plus faibles, " +
        "notamment la protection des données et la sécurité, sont ceux que j'ai " +
        "approfondis ensuite avec TryHackMe.",
      lienBts:
        "Bloc n° 2 — Gérer les données ; Bloc n° 3 — Protéger les données à " +
        "caractère personnel et sécuriser les équipements et les usages des " +
        "utilisateurs.",
      difficultes:
        "Mes niveaux les plus bas (niveau 2 sur 7) concernent le traitement de données, la collaboration, la rédaction et l'adaptation de documents, ainsi que la protection et la sécurité (environnement numérique, santé, données personnelles).",
      bilan:
        "J'ai obtenu 465 pix sur 896, avec des niveaux de 2 à 5 sur 7, et mes meilleurs résultats en environnement numérique. Depuis, j'ai approfondi la cybersécurité avec TryHackMe, qui correspond à mes niveaux les plus faibles de la certification Pix.",
      oralPresenter: [
        "Pix est un service public qui certifie les compétences numériques ; j'ai passé la certification le 23/01/2024 au lycée.",
        "J'ai obtenu 465 pix sur 896, avec 16 compétences évaluées sur 5 domaines.",
        "Mes meilleurs niveaux (5 sur 7) sont en environnement numérique : résoudre des problèmes techniques et construire un environnement numérique.",
      ],
      oralJustifier: [
        "Ces compétences sont la base du métier de développeur web : résoudre des problèmes, gérer des données et programmer.",
        "Cela correspond au Bloc 2 (gérer les données) et au Bloc 3 (protéger les données personnelles, sécuriser les usages).",
        "Mes niveaux les plus faibles concernent la sécurité, que j'ai approfondie ensuite avec TryHackMe.",
      ],
    },
    en: {
      title: 'Pix — Digital skills',
      resume:
        'Pix certification earned on 23/01/2024 with 465 pix out of 896: 16 digital ' +
        'skills assessed across 5 areas, with levels from 2 to 5 out of 7.',
      presentation:
        'Pix is a public service that assesses and certifies digital skills. The ' +
        'certification covers 5 areas: information and data, communication and ' +
        'collaboration, content creation, protection and security, and digital ' +
        'environment. I took it at high school (LPO Guy Môquet - Etienne Lenoir) ' +
        'and scored 465 pix out of 896. It is recognized as professionalizing by ' +
        'France compétences from 120 pix.',
      contenu: [
        'Information and data: managing data, processing data, researching and monitoring information',
        'Communication and collaboration: interacting, taking part in the digital world, sharing and publishing, collaborating',
        'Content creation: developing multimedia and text documents, adapting documents to their purpose, programming',
        'Protection and security: securing the digital environment, protecting health and the environment, protecting personal data',
        'Digital environment: solving technical problems, building a digital environment',
      ],
      appris: [
        'My best levels (5 out of 7): solving technical problems and building a digital environment',
        'Level 4 out of 7: managing data, researching and monitoring information, interacting, sharing and publishing',
        'Level 3 out of 7: programming, developing multimedia documents and taking part in the digital world',
        'Level 2 out of 7: processing data, collaborating, writing and adapting documents, and the three protection and security skills',
      ],
      lienProjet:
        'Solving technical problems, managing data and programming are the basics of ' +
        'a web developer’s job. My lowest levels, notably data protection and ' +
        'security, are the ones I went on to deepen with TryHackMe.',
      lienBts:
        'Block 2 — Manage data; Block 3 — Protect personal data and secure equipment ' +
        'and user practices.',
      difficultes:
        'My lowest levels (level 2 out of 7) are in processing data, collaborating, writing and adapting documents, and in protection and security (digital environment, health, personal data).',
      bilan:
        'I scored 465 pix out of 896, with levels from 2 to 5 out of 7 and my best results in the digital environment. I have since deepened cybersecurity with TryHackMe, which matches my lowest Pix levels.',
      oralPresenter: [
        'Pix is a public service that certifies digital skills; I took the certification on 23/01/2024 at high school.',
        'I scored 465 pix out of 896, with 16 skills assessed across 5 areas.',
        'My best levels (5 out of 7) are in the digital environment: solving technical problems and building a digital environment.',
      ],
      oralJustifier: [
        'These skills are the basis of a web developer’s job: solving problems, managing data and programming.',
        'It matches Block 2 (manage data) and Block 3 (protect personal data, secure user practices).',
        'My lowest levels are in security, which I went on to deepen with TryHackMe.',
      ],
    },
  },
  {
    id: 'secnum',
    provider: 'SecNumacadémie (ANSSI)',
    year: 1,
    competences: ['b3-identite', 'b3-equipements', 'b3-cyberattaques'],
    image: {
      file: 'secnum-attestation.webp',
      fr: 'Attestation de suivi SecNumacadémie : 4 modules, scores de 82 % à 92 %',
      en: 'SecNumacadémie completion certificate: 4 modules, scores from 82% to 92%',
    },
    keywords: {
      fr: ['ANSSI', 'Cybersécurité', 'Authentification', 'Sécurité sur Internet', 'Poste de travail'],
      en: ['ANSSI', 'Cybersecurity', 'Authentication', 'Internet security', 'Workstation'],
    },
    badges: [
      { fr: '4 modules de MOOC validés', en: '4 MOOC modules passed' },
      { fr: 'Scores de 82 % à 92 %', en: 'Scores from 82% to 92%' },
      { fr: 'Attestation du 30/09/2025', en: 'Certificate dated 30/09/2025' },
    ],
    screenshots: [
      {
        file: 'secnum-attestation.webp',
        fr: 'Attestation de suivi SecNumacadémie',
        en: 'SecNumacadémie completion certificate',
      },
    ],
    pdf: {
      fr: 'syntheses/synthese-secnum-fr.pdf',
      en: 'syntheses/summary-secnum-en.pdf',
    },
    fr: {
      title: 'SecNumacadémie — MOOC cybersécurité de l’ANSSI',
      resume:
        "Attestation de suivi du MOOC SecNumacadémie (ANSSI) : 4 modules validés le 30/09/2025, " +
        "avec des scores de 82 % à 92 %.",
      presentation:
        "SecNumacadémie est le MOOC gratuit de l'ANSSI, l'Agence nationale de la sécurité des " +
        "systèmes d'information. J'ai suivi les quatre modules et obtenu l'attestation de suivi " +
        "le 30/09/2025.",
      contenu: [
        'Panorama de la SSI : 82 %',
        "Sécurité de l'authentification : 88 %",
        'Sécurité sur Internet : 92 %',
        'Sécurité du poste de travail et nomadisme : 90 %',
      ],
      appris: [
        "Panorama de la sécurité des systèmes d'information",
        "La sécurité de l'authentification",
        'La sécurité sur Internet',
        'La sécurité du poste de travail et en déplacement (nomadisme)',
      ],
      lienProjet:
        "Ces notions de sécurité (authentification, usages sur Internet, poste de travail) " +
        "sont celles que je dois appliquer dans mes projets web ; je les ai approfondies " +
        "ensuite avec TryHackMe.",
      lienBts:
        'Bloc n° 3 — Cybersécurité : protéger les données, sécuriser les équipements et les usages des utilisateurs.',
      difficultes:
        "Le module « Panorama de la SSI » est celui où j'ai le score le plus bas (82 %) : c'est le plus large et il couvre beaucoup de notions.",
      bilan:
        "J'ai validé les quatre modules avec des scores de 82 % à 92 %. Cela m'a donné les bases en cybersécurité que j'ai ensuite approfondies avec TryHackMe.",
      oralPresenter: [
        "SecNumacadémie est le MOOC gratuit de l'ANSSI sur la cybersécurité.",
        "J'ai validé les 4 modules le 30/09/2025, avec des scores de 82 % à 92 %.",
        "Les modules portent sur l'authentification, Internet, le poste de travail et le panorama de la SSI.",
      ],
      oralJustifier: [
        "C'est une formation de l'ANSSI, l'organisme de référence en cybersécurité en France.",
        'Elle correspond au Bloc 3 : sécuriser les équipements et les usages.',
        "Je l'ai complétée ensuite avec TryHackMe, plus pratique.",
      ],
    },
    en: {
      title: 'SecNumacadémie — ANSSI cybersecurity MOOC',
      resume:
        'Completion certificate for the SecNumacadémie MOOC (ANSSI): 4 modules passed on 30/09/2025, with scores from 82% to 92%.',
      presentation:
        'SecNumacadémie is the free MOOC of ANSSI, the French national cybersecurity agency. ' +
        'I completed the four modules and received the completion certificate on 30/09/2025.',
      contenu: [
        'Overview of information systems security: 82%',
        'Authentication security: 88%',
        'Internet security: 92%',
        'Workstation security and mobile working: 90%',
      ],
      appris: [
        'Overview of information systems security',
        'Authentication security',
        'Internet security',
        'Workstation security and mobile working',
      ],
      lienProjet:
        'These security notions (authentication, Internet use, workstation) are the ones I must ' +
        'apply in my web projects; I went on to deepen them with TryHackMe.',
      lienBts:
        'Block 3 — Cybersecurity: protect data, secure equipment and user practices.',
      difficultes:
        'The "Overview of information systems security" module is where my score is lowest (82%): it is the broadest and covers many notions.',
      bilan:
        'I passed the four modules with scores from 82% to 92%. It gave me the cybersecurity basics that I then deepened with TryHackMe.',
      oralPresenter: [
        "SecNumacadémie is ANSSI's free cybersecurity MOOC.",
        'I passed the 4 modules on 30/09/2025, with scores from 82% to 92%.',
        'The modules cover authentication, the Internet, the workstation and an overview of information security.',
      ],
      oralJustifier: [
        "It is a course by ANSSI, France's reference body for cybersecurity.",
        'It matches Block 3: securing equipment and user practices.',
        'I completed it with TryHackMe, which is more hands-on.',
      ],
    },
  },
];

/** Les certifications d'une année donnée, dans l'ordre du tableau ci-dessus. */
export function certificationsByYear(year: CertYear): Certification[] {
  return CERTIFICATIONS.filter((c) => c.year === year);
}
