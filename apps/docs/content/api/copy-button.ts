/*
 * GENERATED FILE — do not edit by hand.
 * Regenerate: pnpm --filter vectis-docs api  ·  Source: scripts/build-api.ts
 */
import type { PageApi } from './types'

export default {
  components: [
    {
      name: 'VCopyButton',
      props: [
        { name: 'value', type: 'string' },
        { name: 'label', type: 'string' },
        { name: 'copiedText', type: 'string' },
        { name: 'variant', type: 'ButtonVariant', values: "'solid' | 'outline' | 'ghost' | 'soft'", default: "'ghost'" },
        { name: 'tone', type: 'ButtonTone', values: "'accent' | 'neutral' | 'danger'" },
        { name: 'size', type: 'ButtonSize', values: "'xs' | 'sm' | 'md' | 'lg' | 'xl'", default: "'md'" },
        { name: 'shape', type: 'IconButtonShape', values: "'square' | 'circular'", default: "'square'" },
        { name: 'disabled', type: 'boolean', default: 'false' },
      ],
      events: [
        { name: 'error', type: '[error: unknown]' },
        { name: 'copy', type: '[value: string]' },
      ],
    },
  ],
} satisfies PageApi
