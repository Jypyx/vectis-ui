import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { expect, fn, spyOn, userEvent, waitFor, within } from 'storybook/test'

import { storyText } from '../../stories/storyText'
import VButton from '../VButton/VButton.vue'
import VButtonGroup from '../VButton/VButtonGroup.vue'
import VInput from '../VInput/VInput.vue'
import VInputGroup from '../VInput/VInputGroup.vue'
import VCopyButton from './VCopyButton.vue'

const KEY = 'example-key-0042'

const t = storyText({
  en: { copyKey: 'Copy the API key', key: 'API key', share: 'Share', copyLink: 'Copy the link' },
  fr: {
    copyKey: 'Copier la clé d’API',
    key: 'Clé d’API',
    share: 'Partager',
    copyLink: 'Copier le lien',
  },
})

const meta = {
  title: 'Components/CopyButton',
  component: VCopyButton,
  argTypes: {
    variant: { control: 'select', options: ['solid', 'soft', 'outline', 'ghost'] },
    tone: {
      control: 'select',
      options: [undefined, 'accent', 'neutral', 'success', 'warning', 'danger'],
    },
    size: { control: 'inline-radio', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    shape: { control: 'inline-radio', options: ['square', 'circular'] },
  },
  args: { value: KEY, label: '', onCopy: fn(), onError: fn() },
  render: (args) => ({
    components: { VCopyButton },
    setup: () => ({ args, t }),
    template: `<VCopyButton v-bind="args" :label="args.label || t.copyKey" />`,
  }),
} satisfies Meta<typeof VCopyButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    // A browser under test may refuse the clipboard: only the write itself is replaced.
    const write = spyOn(navigator.clipboard, 'writeText').mockResolvedValue()
    await userEvent.click(canvas.getByRole('button', { name: 'Copy the API key' }))
    expect(write).toHaveBeenCalledWith(KEY)
    await waitFor(() => expect(canvas.getByRole('status')).toHaveTextContent('Copied'))
    expect(args.onCopy).toHaveBeenCalledWith(KEY)
    const [copyIcon, checkIcon] = canvasElement.querySelectorAll('.v-icon')
    await waitFor(() => {
      expect(checkIcon).toHaveStyle({ opacity: '1' })
      expect(copyIcon).toHaveStyle({ opacity: '0' })
    })
  },
}

/** The browser refuses: `error` is emitted and the button does not claim to have copied. */
export const Refused: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('denied'))
    await userEvent.click(canvas.getByRole('button'))
    await waitFor(() => expect(args.onError).toHaveBeenCalledOnce())
    expect(canvas.getByRole('status')).toBeEmptyDOMElement()
  },
}

/** Attached to a field in a VInputGroup, or to other buttons in a VButtonGroup. */
export const InGroups: Story = {
  render: () => ({
    components: { VButton, VButtonGroup, VCopyButton, VInput, VInputGroup },
    setup: () => ({ t, KEY }),
    template: `
      <div style="display: grid; gap: 24px; justify-items: start">
        <VInputGroup :label="t.key" style="width: 360px">
          <VInput :model-value="KEY" readonly :aria-label="t.key" />
          <VCopyButton :value="KEY" :label="t.copyKey" variant="outline" />
        </VInputGroup>
        <VButtonGroup :label="t.share" variant="outline" tone="neutral">
          <VButton>{{ t.share }}</VButton>
          <VCopyButton value="https://example.com/42" :label="t.copyLink" />
        </VButtonGroup>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    // The live region after the button is no segment: the last button keeps its outer corners.
    for (const name of ['Copy the API key', 'Copy the link']) {
      const { borderStartEndRadius, borderStartStartRadius } = getComputedStyle(
        canvas.getByRole('button', { name }),
      )
      expect(borderStartEndRadius).not.toBe('0px')
      expect(borderStartStartRadius).toBe('0px')
    }
  },
}
