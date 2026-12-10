// ============================================================================
//  LECTEUR DE MUSIQUE (bouton ♪ en bas à gauche).
//  Par défaut : une ambiance lo-fi générée directement par le site (aucun
//  fichier, aucun droit d'auteur). Pour ajouter TES morceaux :
//   1. mets le fichier .mp3 dans le dossier public/music/
//   2. ajoute une ligne ci-dessous, par exemple :
//        { title: 'Mon morceau', file: 'music/mon-morceau.mp3' },
//  N'utilise que de la musique libre de droits ou dont tu es l'auteur.
// ============================================================================

export const MUSIC_FILES: { title: string; file: string }[] = [];
