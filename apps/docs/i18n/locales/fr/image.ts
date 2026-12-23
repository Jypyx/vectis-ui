export default {
  title: 'Image',
  lead: '<code>VImage</code> est une image native qui garde sa place pendant le chargement et affiche un repli en cas d’échec.',
  examples: {
    fit: {
      title: 'Proportions et cadrage',
      text: '<code>ratio</code> réserve la place de l’image : la page ne bouge pas à son arrivée. <code>fit</code> recadre l’image pour remplir cette boîte, ou la montre en entier.',
    },
    fallback: {
      title: 'Repli',
      text: 'Une image absente ou en erreur laisse place à une icône qui garde le <code>alt</code>. Le slot <code>fallback</code> remplace l’icône et le texte alternatif.',
    },
  },
  api: {
    VImage: {
      props: {
        src: 'Adresse de l’image. Sans adresse, le repli s’affiche.',
        alt: 'Ce que montre l’image, ou une chaîne vide si elle est décorative.',
        ratio:
          'Proportions à garder, comme un <code>aspect-ratio</code> CSS. L’image remplit alors la largeur disponible.',
        fit: 'Recadre l’image pour remplir la boîte, ou la montre en entier.',
      },
      slots: {
        fallback: 'Contenu remplaçant une image absente ou en erreur.',
      },
    },
  },
}
