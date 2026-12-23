// @core
/**
 * The modal `<dialog>` elements useModalDialog has open, in the order they opened. A modal makes
 * everything outside it inert, the top layer included: what has to stay usable above it, a
 * notification, is moved inside the topmost one. The page does not scroll while one is open.
 */
import { computed, shallowRef } from 'vue'

const openModals = shallowRef<readonly HTMLElement[]>([])

/** The modal in front of all the others, null when none is open. */
export const topModal = computed(() => openModals.value.at(-1) ?? null)

/**
 * Locks the page scroll from the first modal opened to the last one closed. CSS cannot tell
 * whether the page has a scrollbar, whose space must then be kept: it is measured before locking.
 */
function syncScrollLock() {
  const root = document.documentElement
  if (!openModals.value.length) root.removeAttribute('data-vectis-scroll-lock')
  else if (!root.hasAttribute('data-vectis-scroll-lock'))
    root.setAttribute(
      'data-vectis-scroll-lock',
      window.innerWidth > root.clientWidth ? 'gutter' : '',
    )
}

export function modalOpened(dialog: HTMLElement) {
  openModals.value = [...openModals.value.filter((el) => el !== dialog), dialog]
  syncScrollLock()
}

export function modalClosed(dialog: HTMLElement | null) {
  if (!dialog || !openModals.value.includes(dialog)) return
  openModals.value = openModals.value.filter((el) => el !== dialog)
  syncScrollLock()
}
