import { fireEvent, render } from '@testing-library/vue'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'

import VImage from './VImage.vue'

const props = { src: '/coast.jpg', alt: 'A coast' }

afterEach(() => {
  vi.restoreAllMocks()
})

describe('VImage', () => {
  it('renders a lazy image named by its alt, and forwards the native attributes', () => {
    const { getByRole } = render(VImage, {
      props,
      attrs: { srcset: '/coast-2x.jpg 2x', width: 640, class: 'mine' },
    })
    const image = getByRole('img', { name: 'A coast' })
    expect(image.tagName).toBe('IMG')
    expect(image.getAttribute('loading')).toBe('lazy')
    expect(image.getAttribute('srcset')).toBe('/coast-2x.jpg 2x')
    expect(image.getAttribute('width')).toBe('640')
    expect(image.classList.contains('mine')).toBe(true)
  })

  it('loading can be set back to eager', () => {
    const { getByRole } = render(VImage, { props, attrs: { loading: 'eager' } })
    expect(getByRole('img').getAttribute('loading')).toBe('eager')
  })

  it('a failed image gives way to an icon carrying the alt, class and style', async () => {
    const onError = vi.fn()
    const { container, getByRole } = render(VImage, {
      props,
      attrs: { class: 'mine', style: 'color: red', width: 640, onError },
    })
    await fireEvent.error(getByRole('img'))
    const fallback = getByRole('img', { name: 'A coast' })
    expect(fallback.tagName).toBe('DIV')
    expect(fallback.classList.contains('mine')).toBe(true)
    expect(fallback.style.color).toBe('red')
    expect(fallback.hasAttribute('width')).toBe(false)
    expect(container.querySelector('svg')).toBeTruthy()
    expect(onError).toHaveBeenCalledOnce()
  })

  it('a new src is given its chance after a failure', async () => {
    const { container, getByRole, rerender } = render(VImage, { props })
    await fireEvent.error(getByRole('img'))
    expect(container.querySelector('img')).toBeNull()
    await rerender({ src: '/forest.jpg' })
    expect(container.querySelector('img')?.getAttribute('src')).toBe('/forest.jpg')
  })

  it('an image that failed before the mount shows the fallback', async () => {
    vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true)
    const { findByText } = render(VImage, { props, slots: { fallback: 'No picture' } })
    expect(await findByText('No picture')).toBeTruthy()
  })

  it('shows the fallback without a src, and leaves a decorative one unnamed', () => {
    const { container, queryByRole } = render(VImage, { props: { alt: '' } })
    expect(container.querySelector('.v-image-fallback')).toBeTruthy()
    expect(queryByRole('img')).toBeNull()
  })

  it('the #fallback slot is exposed as it is', () => {
    const { getByRole, queryByRole } = render(VImage, {
      props: { alt: 'A coast' },
      slots: { fallback: '<button>Retry</button>' },
    })
    expect(getByRole('button', { name: 'Retry' })).toBeTruthy()
    expect(queryByRole('img')).toBeNull()
  })
})
