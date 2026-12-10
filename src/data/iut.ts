// ============================================================================
//  « MON ANNÉE À L'IUT » — travaux réalisés à l'IUT de Laval (page Parcours).
//  Sources : l'article « SAÉ 202 », le dossier marketing d'ÉcoLens et le Padlet
//  de la SAÉ 102. Modifie librement les textes ; laisse un `link` vide ('') pour
//  cacher un bouton.
// ============================================================================

export const IUT_WORKS = [
  {
    id: 'ecolens',
    year: '2025',
    fr: {
      title: 'ÉcoLens — SAÉ 202',
      meta: 'BUT MMI · IUT de Laval · en équipe de 3 avec Mathis Girard et Artus Brennetuit',
      text:
        "Projet de start-up pour une cause environnementale : ÉcoLens est une application mobile " +
        "qui évalue l'impact écologique d'un produit en scannant son code-barres, avec un score " +
        "clair et des alternatives plus responsables. Le projet comprend un dossier marketing " +
        "(étude de marché, PESTEL, SWOT, personas, marketing mix), une charte graphique, un site " +
        "web, un spot publicitaire et un podcast.",
      role:
        "Mon rôle : le site web (maquettes sur Penpot, puis intégration avec WordPress) et la " +
        "présentation de l'application.",
      links: [
        {
          label: "Lire l'article du projet",
          url: 'https://docs.google.com/document/d/1j_NZRg-Nd4gFf_Tyz81I7Ee51mfcmWGg4BlV4ITtbLg/edit?tab=t.0',
        },
      ],
    },
    en: {
      title: 'ÉcoLens — SAÉ 202',
      meta: 'BUT MMI · IUT de Laval · team of 3 with Mathis Girard and Artus Brennetuit',
      text:
        'A start-up project for an environmental cause: ÉcoLens is a mobile app that rates a ' +
        "product's environmental impact by scanning its barcode, with a clear score and greener " +
        'alternatives. The project includes a marketing report (market study, PESTEL, SWOT, ' +
        'personas, marketing mix), a brand guide, a website, an ad spot and a podcast.',
      role:
        'My role: the website (mock-ups in Penpot, then integration with WordPress) and presenting ' +
        'the app.',
      links: [
        {
          label: 'Read the project article',
          url: 'https://docs.google.com/document/d/1j_NZRg-Nd4gFf_Tyz81I7Ee51mfcmWGg4BlV4ITtbLg/edit?tab=t.0',
        },
      ],
    },
  },
  {
    id: 'ecocagette',
    year: '2024',
    fr: {
      title: 'ÉcoCagette — SAÉ 102',
      meta: 'BUT MMI · IUT de Laval · en équipe avec Aubin Burgaud-Pacaud et Mathis Girard',
      text:
        "Projet de première année réalisé en équipe, présenté et organisé sur un Padlet " +
        "(groupe TD12).",
      role: '',
      links: [
        {
          label: 'Voir le Padlet du projet',
          url: 'https://padlet.com/girardmathis1805/sae-102-ecocagette-dylan-le-meledo-aubin-burgaud-pacaud-math-djk5nsvzfka76nj5',
        },
      ],
    },
    en: {
      title: 'ÉcoCagette — SAÉ 102',
      meta: 'BUT MMI · IUT de Laval · team with Aubin Burgaud-Pacaud and Mathis Girard',
      text: 'A first-year team project, presented and organised on a Padlet (group TD12).',
      role: '',
      links: [
        {
          label: 'View the project Padlet',
          url: 'https://padlet.com/girardmathis1805/sae-102-ecocagette-dylan-le-meledo-aubin-burgaud-pacaud-math-djk5nsvzfka76nj5',
        },
      ],
    },
  },
] as const;
