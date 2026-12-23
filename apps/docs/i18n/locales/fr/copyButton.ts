export default {
  title: 'Bouton de copie',
  lead: '<code>VCopyButton</code> copie un texte dans le presse-papiers : un identifiant, un lien, une clé ou un extrait de code.',
  examples: {
    feedback: {
      title: 'Réussite et échec',
      text: 'L’icône devient une coche pendant deux secondes. <code>copy</code> est émis une fois le texte dans le presse-papiers, et <code>error</code> si le navigateur refuse. Le presse-papiers n’existe qu’en HTTPS ou sur <code>localhost</code> : ailleurs, chaque clic émet <code>error</code>.',
    },
    groups: {
      title: 'Dans un groupe',
      text: 'Le bouton se colle à un champ dans <code>VInputGroup</code> et à d’autres boutons dans <code>VButtonGroup</code>.',
    },
  },
  api: {
    VCopyButton: {
      props: {
        value: 'Texte à copier.',
        label: 'Nom accessible. Dites ce qui est copié, comme « Copier la clé d’API ».',
        copiedText:
          'Texte annoncé aux lecteurs d’écran après une copie. Utilise le dictionnaire par défaut.',
        variant: 'Poids visuel du bouton. Dans un groupe de boutons, le groupe décide.',
        tone: 'Couleur du bouton. Par défaut celle du groupe, ou <code>neutral</code>.',
        size: 'Taille du bouton, selon l’échelle commune des contrôles.',
        shape: 'Contour carré ou circulaire.',
        disabled: 'Désactive le bouton.',
      },
      events: {
        copy: 'Le texte est dans le presse-papiers. Reçoit ce texte.',
        error: 'Le navigateur a refusé la copie. Reçoit la raison.',
      },
    },
  },
}
