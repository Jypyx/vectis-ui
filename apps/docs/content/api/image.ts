/*
 * GENERATED FILE — do not edit by hand.
 * Regenerate: pnpm --filter vectis-docs api  ·  Source: scripts/build-api.ts
 */
import type { PageApi } from './types'

export default {
  components: [
    {
      name: 'VImage',
      props: [
        { name: 'src', type: 'string' },
        { name: 'alt', type: 'string' },
        { name: 'ratio', type: 'string | number' },
        { name: 'fit', type: 'ImageFit', values: "'cover' | 'contain'", default: "'cover'" },
      ],
      slots: [
        { name: 'fallback', type: '{}' },
      ],
    },
  ],
  cssVars: [
    { name: '--vectis-control-size-image-icon', value: '2rem' },
  ],
} satisfies PageApi
