// @core
/**
 * The modal `<dialog>` elements useModalDialog has open, in the order they opened. A modal makes
 * everything outside it inert, the top layer included: what has to stay usable above it, a
 * notification, is moved inside the topmost one.
 */
import { computed, shallowRef } from 'vue'

const openModals = shallowRef<readonly HTMLElement[]>([])

/** The modal in front of all the others, null when none is open. */
export const topModal = computed(() => openModals.value.at(-1) ?? null)

export function modalOpened(dialog: HTMLElement) {
  openModals.value = [...openModals.value.filter((el) => el !== dialog), dialog]
}

export function modalClosed(dialog: HTMLElement | null) {
  if (dialog && openModals.value.includes(dialog))
    openModals.value = openModals.value.filter((el) => el !== dialog)
}
