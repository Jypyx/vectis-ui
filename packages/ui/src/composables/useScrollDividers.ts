import { onUpdated, ref, watch } from 'vue'

/** What the Tab key can land on, short of asking the browser which of them are displayed. */
const FOCUSABLE =
  ':is(a[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, audio[controls], video[controls], [contenteditable], [tabindex]):not(:disabled, [tabindex="-1"])'

// @core
/**
 * Whether content is hidden above or below what a scrolling area shows, for VDialog and VDrawer
 * to draw the lines under their header and above their footer. The three template refs go on the
 * scrolling element and on a marker at either end of its content.
 *
 * Observed rather than asked in CSS: scroll-state queries are missing from Safari and Firefox.
 * The observer also reports the content or the area changing size, which a scroll event misses.
 */
export function useScrollDividers() {
  const scrollEl = ref<HTMLElement | null>(null)
  const startSentinelEl = ref<HTMLElement | null>(null)
  const endSentinelEl = ref<HTMLElement | null>(null)
  const overflowTop = ref(false)
  const overflowBottom = ref(false)
  const scrollTabindex = ref<0>()

  watch(
    [scrollEl, startSentinelEl, endSentinelEl],
    ([root, start, end], _previous, onCleanup) => {
      overflowTop.value = false
      overflowBottom.value = false
      // @fallback
      // The observer does not exist in the unit-test environment.
      if (!root || !start || !end || typeof IntersectionObserver === 'undefined') return
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.target === start) overflowTop.value = !entry.isIntersecting
            else overflowBottom.value = !entry.isIntersecting
          }
        },
        { root },
      )
      observer.observe(start)
      observer.observe(end)
      onCleanup(() => observer.disconnect())
    },
    { flush: 'post' },
  )

  // @a11y
  /*
   * Safari gives the keyboard no way into a scrolling area that holds nothing focusable. Checked
   * again on each update, since the content may gain or lose a control without changing size.
   */
  function updateTabindex() {
    const scrolls = overflowTop.value || overflowBottom.value
    scrollTabindex.value = scrolls && !scrollEl.value?.querySelector(FOCUSABLE) ? 0 : undefined
  }
  watch([overflowTop, overflowBottom], updateTabindex, { flush: 'post' })
  onUpdated(updateTabindex)

  return { scrollEl, startSentinelEl, endSentinelEl, overflowTop, overflowBottom, scrollTabindex }
}
