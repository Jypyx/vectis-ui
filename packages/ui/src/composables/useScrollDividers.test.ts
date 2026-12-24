import { render } from '@testing-library/vue'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { defineComponent, nextTick, ref } from 'vue'

import { useScrollDividers } from './useScrollDividers'

/** Jsdom ships no IntersectionObserver: this one reports what the test tells it to. */
async function mountArea(content = '') {
  const observed: Element[] = []
  const disconnect = vi.fn()
  let root: unknown
  let notify: (entries: Partial<IntersectionObserverEntry>[]) => void = () => {}
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: typeof notify, options: IntersectionObserverInit) {
        notify = callback
        root = options.root
      }
      observe(el: Element) {
        observed.push(el)
      }
      disconnect = disconnect
    },
  )
  const shown = ref(true)
  const withLink = ref(false)
  const utils = render(
    defineComponent({
      setup: () => ({ ...useScrollDividers(), shown, withLink }),
      template: `
        <div v-if="shown" ref="scrollEl" data-testid="area" :tabindex="scrollTabindex"
          :data-top="overflowTop" :data-bottom="overflowBottom">
          <i ref="startSentinelEl" /><p>Text ${content}<a v-if="withLink" href="#x">x</a></p><i ref="endSentinelEl" />
        </div>`,
    }),
  )
  await nextTick()
  const area = () => utils.getByTestId('area')
  return {
    ...utils,
    area,
    shown,
    withLink,
    disconnect,
    root: () => root,
    overflow: () => [area().dataset.top, area().dataset.bottom],
    /** Whether the start, then the end, of the content is in view. */
    async report(start: boolean, end: boolean) {
      notify([
        { target: observed.at(-2), isIntersecting: start },
        { target: observed.at(-1), isIntersecting: end },
      ])
      await nextTick()
      await nextTick()
    },
  }
}

afterEach(() => vi.unstubAllGlobals())

describe('useScrollDividers', () => {
  it('reports what is hidden at each end, within the scrolling area', async () => {
    const { area, root, overflow, report } = await mountArea()
    expect(root()).toBe(area())
    expect(overflow()).toEqual(['false', 'false'])
    await report(true, false)
    expect(overflow()).toEqual(['false', 'true'])
    await report(false, false)
    expect(overflow()).toEqual(['true', 'true'])
    await report(false, true)
    expect(overflow()).toEqual(['true', 'false'])
  })

  it('releases the observer when the area goes, and starts afresh when it returns', async () => {
    const { shown, disconnect, overflow, report } = await mountArea()
    await report(false, false)
    shown.value = false
    await nextTick()
    expect(disconnect).toHaveBeenCalledTimes(1)
    shown.value = true
    await nextTick()
    await nextTick()
    expect(overflow()).toEqual(['false', 'false'])
  })

  it('releases the observer on unmount', async () => {
    const { disconnect, unmount } = await mountArea()
    expect(disconnect).not.toHaveBeenCalled()
    unmount()
    expect(disconnect).toHaveBeenCalledTimes(1)
  })

  it('makes the area a tab stop only while it overflows with nothing focusable inside', async () => {
    const { area, withLink, report } = await mountArea()
    expect(area().hasAttribute('tabindex')).toBe(false)
    await report(true, false)
    expect(area().getAttribute('tabindex')).toBe('0')
    withLink.value = true
    await nextTick()
    await nextTick()
    expect(area().hasAttribute('tabindex')).toBe(false)
    withLink.value = false
    await nextTick()
    await nextTick()
    expect(area().getAttribute('tabindex')).toBe('0')
    await report(true, true)
    expect(area().hasAttribute('tabindex')).toBe(false)
  })

  it.each([
    ['<button disabled>x</button>', true],
    ['<span tabindex="-1">x</span>', true],
    ['<input type="hidden">', true],
    ['<button>x</button>', false],
    ['<span tabindex="0">x</span>', false],
  ])('with %s inside, the area itself is a tab stop: %s', async (content, expected) => {
    const { area, report } = await mountArea(content)
    await report(true, false)
    expect(area().hasAttribute('tabindex')).toBe(expected)
  })
})
