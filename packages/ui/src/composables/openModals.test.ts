// @core
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'

import { modalClosed, modalOpened } from './openModals'

const root = document.documentElement
const lock = () => root.getAttribute('data-vectis-scroll-lock')

const first = document.createElement('dialog')
const second = document.createElement('dialog')

afterEach(() => {
  modalClosed(first)
  modalClosed(second)
  vi.restoreAllMocks()
})

describe('the page scroll lock', () => {
  it('lasts until the last of the nested modals closes', () => {
    expect(lock()).toBeNull()
    modalOpened(first)
    modalOpened(second)
    modalClosed(second)
    expect(lock()).not.toBeNull()
    modalClosed(first)
    expect(lock()).toBeNull()
  })

  it('keeps the space of the scrollbar only when the page has one', () => {
    const clientWidth = vi.spyOn(root, 'clientWidth', 'get')

    clientWidth.mockReturnValue(window.innerWidth)
    modalOpened(first)
    expect(lock()).toBe('')
    modalClosed(first)

    clientWidth.mockReturnValue(window.innerWidth - 15)
    modalOpened(first)
    expect(lock()).toBe('gutter')
  })
})
