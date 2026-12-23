import { fireEvent, render } from '@testing-library/vue'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vite-plus/test'
import { nextTick } from 'vue'

import VDialog from '../VDialog/VDialog.vue'
import VToaster from './VToaster.vue'
import { dismissToast, toast, toasts } from './state'

const getStack = (container: Element, placement: string) =>
  container.querySelector(`.v-toast-stack[data-placement='${placement}']`) as HTMLElement

describe('VToaster', () => {
  beforeEach(() => {
    dismissToast()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('opens the default placement stack when a toast is added', async () => {
    const { container, getByText } = render(VToaster)
    const stack = getStack(container, 'bottom-right')
    expect(stack.hasAttribute('data-popover-open')).toBe(false)

    toast({ message: 'Saved' })
    await nextTick()
    expect(stack.hasAttribute('data-popover-open')).toBe(true)
    expect(getByText('Saved')).toBeTruthy()
  })

  it("the toast's placement wins over the VToaster's prop", async () => {
    const { container } = render(VToaster, { props: { placement: 'top-left' } })
    toast({ message: 'A' })
    toast({ message: 'B', placement: 'bottom-center' })
    await nextTick()
    expect(getStack(container, 'top-left').hasAttribute('data-popover-open')).toBe(true)
    expect(getStack(container, 'bottom-center').hasAttribute('data-popover-open')).toBe(true)
    expect(getStack(container, 'bottom-right').hasAttribute('data-popover-open')).toBe(false)
  })

  it('dismisses automatically after the default duration (5000 ms) and closes the stack', async () => {
    const { container } = render(VToaster)
    toast({ message: 'Ephemeral' })
    await nextTick()

    vi.advanceTimersByTime(4999)
    await nextTick()
    expect(toasts).toHaveLength(1)

    vi.advanceTimersByTime(1)
    await nextTick()
    expect(toasts).toHaveLength(0)
    expect(getStack(container, 'bottom-right').hasAttribute('data-popover-open')).toBe(false)
  })

  it('duration: 0 makes the toast persistent', async () => {
    render(VToaster)
    toast({ message: 'Persistent', duration: 0 })
    await nextTick()
    vi.advanceTimersByTime(60_000)
    await nextTick()
    expect(toasts).toHaveLength(1)
  })

  it("the VToaster's duration prop replaces the default; the toast's duration wins", async () => {
    render(VToaster, { props: { duration: 1000 } })
    toast({ message: 'Short' })
    toast({ message: 'Long', duration: 3000 })
    await nextTick()

    vi.advanceTimersByTime(1000)
    await nextTick()
    expect(toasts.map((item) => item.message)).toEqual(['Long'])

    vi.advanceTimersByTime(2000)
    await nextTick()
    expect(toasts).toHaveLength(0)
  })

  it('hovering the stack suspends the timers, leaving re-arms them at the full duration', async () => {
    const { container } = render(VToaster)
    toast({ message: 'Hovered' })
    await nextTick()
    const stack = getStack(container, 'bottom-right')

    stack.dispatchEvent(new Event('pointerenter'))
    vi.advanceTimersByTime(60_000)
    await nextTick()
    expect(toasts).toHaveLength(1)

    stack.dispatchEvent(new Event('pointerleave'))
    vi.advanceTimersByTime(4999)
    await nextTick()
    expect(toasts).toHaveLength(1)
    vi.advanceTimersByTime(1)
    await nextTick()
    expect(toasts).toHaveLength(0)
  })

  // The default corner is a prop: a toast can move while the pointer rests on its old
  // corner, and the release there must not leave it without a countdown for good.
  it('a toast moved to another corner while held still gets its countdown', async () => {
    const { container, rerender } = render(VToaster)
    toast({ message: 'Moving' })
    await nextTick()

    getStack(container, 'bottom-right').dispatchEvent(new Event('pointerenter'))
    await rerender({ placement: 'top-left' })
    await nextTick()
    getStack(container, 'bottom-right').dispatchEvent(new Event('pointerleave'))

    vi.advanceTimersByTime(5000)
    await nextTick()
    expect(toasts).toHaveLength(0)
  })

  // The close cross is a real button a reader tabs to: it must not vanish from under the
  // focus ring.
  it('moving the keyboard into a stack suspends its timers, leaving re-arms them', async () => {
    const { container } = render(VToaster)
    toast({ message: 'Focused' })
    await nextTick()
    const stack = getStack(container, 'bottom-right')

    await fireEvent.focusIn(stack)
    vi.advanceTimersByTime(60_000)
    await nextTick()
    expect(toasts).toHaveLength(1)

    await fireEvent.focusOut(stack)
    vi.advanceTimersByTime(5000)
    await nextTick()
    expect(toasts).toHaveLength(0)
  })

  it('a pointer still resting on the stack keeps it after the focus leaves', async () => {
    const { container } = render(VToaster)
    toast({ message: 'Both' })
    await nextTick()
    const stack = getStack(container, 'bottom-right')

    stack.dispatchEvent(new Event('pointerenter'))
    await fireEvent.focusIn(stack)
    await fireEvent.focusOut(stack)
    vi.advanceTimersByTime(60_000)
    await nextTick()
    expect(toasts).toHaveLength(1)
  })

  // A synthetic focusin with no focusout is an engine that sends none for the focused
  // cross removed with its toast: the corner must not stay held for the toasts left in it.
  it('a cross closed while holding the focus does not hold the rest of the stack', async () => {
    const { container, getAllByRole } = render(VToaster)
    toast({ message: 'First' })
    toast({ message: 'Second' })
    await nextTick()

    await fireEvent.focusIn(getStack(container, 'bottom-right'))
    await fireEvent.click(getAllByRole('button', { name: 'Close' })[0]!)
    await nextTick()
    expect(toasts.map((item) => item.message)).toEqual(['Second'])

    vi.advanceTimersByTime(5000)
    await nextTick()
    expect(toasts).toHaveLength(0)
  })

  it('the cross removes the toast from the queue', async () => {
    const { getByRole } = render(VToaster)
    toast({ message: 'To be closed', duration: 0 })
    await nextTick()

    await fireEvent.click(getByRole('button', { name: 'Close' }))
    expect(toasts).toHaveLength(0)
  })

  it('a toast emitted BEFORE mounting shows up on mount (and its timer starts)', async () => {
    toast({ message: 'Early' })
    const { container, getByText } = render(VToaster)
    await nextTick()
    expect(getStack(container, 'bottom-right').hasAttribute('data-popover-open')).toBe(true)
    expect(getByText('Early')).toBeTruthy()

    vi.advanceTimersByTime(5000)
    await nextTick()
    expect(toasts).toHaveLength(0)
  })

  it('sets role="region" and the accessible label on the stacks', () => {
    const { container } = render(VToaster, { props: { label: 'Alerts' } })
    const stack = getStack(container, 'bottom-right')
    expect(stack.getAttribute('role')).toBe('region')
    expect(stack.getAttribute('aria-label')).toBe('Alerts')
  })
})

describe('VToaster — announcing and focus', () => {
  beforeEach(() => {
    dismissToast()
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('announces every notification through a live region that was already there', async () => {
    const { container } = render(VToaster)
    const polite = container.querySelector(".v-visually-hidden[role='status']") as HTMLElement
    const urgent = container.querySelector(".v-visually-hidden[role='alert']") as HTMLElement
    expect(polite.textContent).toBe('')
    toast({ title: 'Saved', message: 'Your changes are safe.' })
    for (let i = 0; i < 3; i++) await nextTick()
    expect(polite.textContent).toBe('Saved. Your changes are safe.')
    toast({ message: 'Disk full', tone: 'danger' })
    for (let i = 0; i < 3; i++) await nextTick()
    expect(urgent.textContent).toBe('Disk full')
    expect(container.querySelector('.v-toast')?.hasAttribute('role')).toBe(false)
  })

  it('closing one from the keyboard hands the focus to the next cross', async () => {
    const { container } = render(VToaster)
    toast({ message: 'A' })
    toast({ message: 'B' })
    await nextTick()
    const [first, second] = container.querySelectorAll<HTMLElement>('.v-toast-close')
    first!.focus()
    first!.click()
    await nextTick()
    await nextTick()
    expect(document.activeElement).toBe(second)
  })

  it('two corners open at once are two regions a screen reader can tell apart', async () => {
    const { container } = render(VToaster)
    toast({ message: 'A' })
    toast({ message: 'B', placement: 'top-left' })
    await nextTick()
    const names = [...container.querySelectorAll('.v-toast-stack[data-popover-open]')].map((s) =>
      s.getAttribute('aria-label'),
    )
    expect(new Set(names).size).toBe(2)
  })

  it('moves into the topmost open modal, and back once it has closed', async () => {
    const { container } = render(VToaster)
    const { rerender } = render(VDialog, { props: { open: false, title: 'Outer' } })
    const inner = render(VDialog, { props: { open: false, title: 'Inner' } })
    const stack = getStack(container, 'bottom-right')
    const status = container.querySelector('[role="status"]')!
    toast({ message: 'A', duration: 0 })
    await nextTick()

    await rerender({ open: true })
    await nextTick()
    expect(stack.closest('dialog')?.textContent).toContain('Outer')
    expect(status.closest('dialog')).toBe(stack.closest('dialog'))
    await inner.rerender({ open: true })
    await nextTick()
    expect(stack.closest('dialog')?.textContent).toContain('Inner')
    expect(stack.hasAttribute('data-popover-open')).toBe(true)

    // Unmounted while open, a modal takes nothing away with it.
    inner.unmount()
    await nextTick()
    expect(stack.closest('dialog')?.textContent).toContain('Outer')
    await rerender({ open: false })
    await nextTick()
    expect(container.contains(stack)).toBe(true)
    expect(stack.hasAttribute('data-popover-open')).toBe(true)
  })
})
