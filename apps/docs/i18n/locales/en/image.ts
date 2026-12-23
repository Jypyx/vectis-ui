export default {
  title: 'Image',
  lead: '<code>VImage</code> is a native image that keeps its room while it loads and shows a fallback when it fails.',
  examples: {
    fit: {
      title: 'Proportions and fit',
      text: '<code>ratio</code> reserves the room of the picture, so the page does not move when it arrives. <code>fit</code> crops the picture to fill that box, or shows it whole.',
    },
    fallback: {
      title: 'Fallback',
      text: 'A missing or broken picture gives way to an icon that keeps the <code>alt</code>. The <code>fallback</code> slot replaces the icon and the alternative text.',
    },
  },
  api: {
    VImage: {
      props: {
        src: 'Address of the picture. Without one, the fallback shows.',
        alt: 'What the picture shows, or an empty string for a decorative one.',
        ratio:
          'Proportions to keep, as a CSS <code>aspect-ratio</code>. The picture then fills the available width.',
        fit: 'Crops the picture to fill the box, or shows it whole.',
      },
      slots: {
        fallback: 'Content replacing a missing or broken picture.',
      },
    },
  },
}
