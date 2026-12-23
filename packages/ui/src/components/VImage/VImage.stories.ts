import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, waitFor, within } from 'storybook/test'

import photoCoast from '../../stories/photos/coast.svg'
import { storyText } from '../../stories/storyText'
import VImage from './VImage.vue'

/** An address that loads no picture, without a request to a server. */
const BROKEN = 'data:image/png,'

const t = storyText({
  en: { alt: 'A sandy beach', unavailable: 'Picture unavailable' },
  fr: { alt: 'Une plage de sable', unavailable: 'Image indisponible' },
})

const meta = {
  title: 'Components/Image',
  component: VImage,
  argTypes: {
    src: { control: 'text' },
    ratio: { control: 'text' },
    fit: { control: 'inline-radio', options: ['cover', 'contain'] },
  },
  args: { src: photoCoast, alt: '', ratio: '16 / 9', fit: 'cover' },
  render: (args) => ({
    components: { VImage },
    setup: () => ({ args, t }),
    template: `
      <div style="max-width: 420px"><VImage v-bind="args" :alt="args.alt || t.alt" /></div>
    `,
  }),
} satisfies Meta<typeof VImage>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const image = within(canvasElement).getByRole<HTMLImageElement>('img', {
      name: 'A sandy beach',
    })
    await waitFor(() => expect(image.naturalWidth).toBeGreaterThan(0))
    const { width, height } = image.getBoundingClientRect()
    expect(width / height).toBeCloseTo(16 / 9, 1)
  },
}

/** `cover` crops the picture to fill the box, `contain` shows it whole. */
export const Fit: Story = {
  render: () => ({
    components: { VImage },
    setup: () => ({ t, photo: photoCoast }),
    template: `
      <div style="display: grid; grid-template-columns: repeat(2, 200px); gap: 16px">
        <VImage
          v-for="fit in ['cover', 'contain']"
          :key="fit"
          :src="photo"
          :alt="t.alt"
          :fit="fit"
          ratio="1"
          style="background: var(--vectis-color-surface-muted)"
        />
      </div>
    `,
  }),
}

/** A picture that fails gives way to an icon, or to the `#fallback` slot, in the same room. */
export const Fallback: Story = {
  render: () => ({
    components: { VImage },
    setup: () => ({ t, broken: BROKEN }),
    template: `
      <div style="display: grid; grid-template-columns: repeat(2, 240px); gap: 16px">
        <VImage :src="broken" :alt="t.alt" ratio="16 / 9" loading="eager" />
        <VImage :src="broken" :alt="t.alt" ratio="16 / 9" loading="eager">
          <template #fallback>{{ t.unavailable }}</template>
        </VImage>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const fallbacks = canvasElement.getElementsByClassName('v-image-fallback')
    await waitFor(() => expect(fallbacks).toHaveLength(2))
    expect(canvas.getByRole('img', { name: 'A sandy beach' })).toBe(fallbacks[0])
    expect(canvas.getByText('Picture unavailable')).toBe(fallbacks[1])
    for (const fallback of fallbacks) {
      expect(fallback.getBoundingClientRect().height).toBeCloseTo(135, 0)
    }
  },
}
