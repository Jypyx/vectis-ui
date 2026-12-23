import { fireEvent, render, waitFor } from '@testing-library/vue'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { nextTick } from 'vue'

import VCopyButton from './VCopyButton.vue'

function stubClipboard(writeText: (text: string) => Promise<void>) {
  const spy = vi.fn(writeText)
  vi.stubGlobal('navigator', { clipboard: { writeText: spy } })
  return spy
}

const props = { value: 'sk-42', label: 'Copy the key' }

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('VCopyButton', () => {
  it('copies its value, says so and emits copy', async () => {
    const writeText = stubClipboard(() => Promise.resolve())
    const { getByRole, emitted } = render(VCopyButton, { props })

    expect(getByRole('status').textContent).toBe('')
    await fireEvent.click(getByRole('button', { name: 'Copy the key' }))

    expect(writeText).toHaveBeenCalledWith('sk-42')
    await waitFor(() => expect(getByRole('status').textContent).toBe('Copied'))
    expect(emitted('copy')).toEqual([['sk-42']])
    expect(emitted('error')).toBeUndefined()
  })

  it('shows a check mark for two seconds', async () => {
    vi.useFakeTimers()
    stubClipboard(() => Promise.resolve())
    const { getByRole } = render(VCopyButton, { props })
    const checked = () => getByRole('button').querySelector('[data-copied]') !== null
    expect(checked()).toBe(false)

    await fireEvent.click(getByRole('button'))
    await vi.advanceTimersByTimeAsync(0)
    expect(checked()).toBe(true)

    await vi.advanceTimersByTimeAsync(2000)
    await nextTick()
    expect(checked()).toBe(false)
  })

  it('copiedText replaces what is announced', async () => {
    stubClipboard(() => Promise.resolve())
    const { getByRole } = render(VCopyButton, { props: { ...props, copiedText: 'Key copied' } })
    await fireEvent.click(getByRole('button'))
    await waitFor(() => expect(getByRole('status').textContent).toBe('Key copied'))
  })

  it('a refusal emits error and announces nothing', async () => {
    const refusal = new Error('denied')
    stubClipboard(() => Promise.reject(refusal))
    const { getByRole, emitted } = render(VCopyButton, { props })
    await fireEvent.click(getByRole('button'))
    await waitFor(() => expect(emitted('error')).toEqual([[refusal]]))
    expect(emitted('copy')).toBeUndefined()
    expect(getByRole('status').textContent).toBe('')
  })

  it('emits error where the Clipboard API does not exist', async () => {
    vi.stubGlobal('navigator', {})
    const { getByRole, emitted } = render(VCopyButton, { props })
    await fireEvent.click(getByRole('button'))
    await waitFor(() => expect(emitted('error')).toHaveLength(1))
  })

  it('forwards attributes and button props to the button, and never its value', () => {
    const writeText = stubClipboard(() => Promise.resolve())
    const { getByRole } = render(VCopyButton, {
      props: { ...props, size: 'sm', variant: 'outline', disabled: true },
      attrs: { class: 'mine', 'data-qa': 'copy' },
    })
    const button = getByRole('button')
    expect(button.classList.contains('mine')).toBe(true)
    expect(button.dataset).toMatchObject({ qa: 'copy', size: 'sm', variant: 'outline' })
    expect(button.hasAttribute('value')).toBe(false)
    button.click()
    expect(writeText).not.toHaveBeenCalled()
  })
})
