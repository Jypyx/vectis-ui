import type { Messages } from '../types'

export const carousel: Messages['carousel'] = {
  label: 'Carousel',
  roleDescription: 'carousel',
  slideRoleDescription: 'slide',
  slides: 'Slides',
  slide: (index, total) => `${index} of ${total}`,
  previous: 'Previous slide',
  next: 'Next slide',
  indicators: 'Choose slide to display',
}
