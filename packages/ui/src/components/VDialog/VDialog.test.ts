import { render } from '@testing-library/vue'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { defineComponent, h, nextTick, ref } from 'vue'

import VDialog from './VDialog.vue'
import VDialogAlert from './VDialogAlert.vue'

/** Logic only (jsdom + the showModal/close stub, see vitest.setup.ts). */
async function flush() {
  await nextTick()
  await new Promise((r) => setTimeout(r))
  await nextTick()
}

function renderHarness(props: Record<string, unknown> = {}, slots = '') {
  const open = ref((props.open as boolean) ?? false)
  const Harness = defineComponent({
    components: { VDialog },
    setup: () => ({ open, props }),
    template: `
      <button data-testid="ext" @click="open = true">Open</button>
      <VDialog v-model:open="open" v-bind="props">
        <template #trigger="{ triggerProps }">
          <button data-testid="trigger" v-bind="triggerProps">Open</button>
        </template>
        Content of the modal.
        ${slots}
      </VDialog>
    `,
  })
  const utils = render(Harness)
  const getDialog = () => utils.container.querySelector('.v-dialog') as HTMLDialogElement | null
  return { open, getDialog, ...utils }
}

/** Opens the modal and returns the mounted <dialog> element. */
async function openHarness(props: Record<string, unknown> = {}, slots = '') {
  const h = renderHarness(props, slots)
  h.open.value = true
  await flush()
  return { ...h, dialog: h.getDialog() as HTMLDialogElement }
}

afterEach(() => vi.unstubAllGlobals())

describe('VDialog', () => {
  it('sets aria-labelledby/aria-describedby from title/subtitle', async () => {
    const { dialog } = await openHarness({ title: 'Confirm', subtitle: 'An irreversible action' })
    const labelId = dialog.getAttribute('aria-labelledby')
    const descId = dialog.getAttribute('aria-describedby')
    expect(labelId).toBeTruthy()
    expect(descId).toBeTruthy()
    expect(dialog.querySelector(`#${labelId}`)?.textContent).toBe('Confirm')
    expect(dialog.querySelector(`#${descId}`)?.textContent).toBe('An irreversible action')
  })

  it('dividers defaults to none and is exposed as a data attribute', async () => {
    expect((await openHarness()).dialog.dataset.dividers).toBe('none')
    for (const dividers of ['auto', 'always', 'none']) {
      expect((await openHarness({ dividers })).dialog.dataset.dividers).toBe(dividers)
    }
  })

  it('the overflow attributes follow the content, and the observer goes with the dialog', async () => {
    let notify: (entries: Partial<IntersectionObserverEntry>[]) => void = () => {}
    const disconnect = vi.fn()
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: typeof notify) {
          notify = callback
        }
        observe() {}
        disconnect = disconnect
      },
    )
    const { open, dialog } = await openHarness()
    const [start, end] = dialog.querySelectorAll('.v-dialog-sentinel')
    const report = async (startShown: boolean, endShown: boolean) => {
      notify([
        { target: start, isIntersecting: startShown },
        { target: end, isIntersecting: endShown },
      ])
      await nextTick()
      return [dialog.hasAttribute('data-overflow-top'), dialog.hasAttribute('data-overflow-bottom')]
    }
    expect(await report(true, false)).toEqual([false, true])
    expect(await report(false, true)).toEqual([true, false])
    expect(await report(true, true)).toEqual([false, false])
    open.value = false
    await flush()
    expect(disconnect).toHaveBeenCalledTimes(1)
  })

  it('no header is rendered when nothing would fill it', async () => {
    const header = async (props: Record<string, unknown>, slots = '') =>
      (await openHarness({ hideClose: true, ...props }, slots)).dialog.querySelector(
        '.v-dialog-header',
      )
    expect(await header({})).toBeNull()
    expect(await header({ title: 'Title' })).not.toBeNull()
    expect(await header({ subtitle: 'Subtitle' })).not.toBeNull()
    expect(await header({ hideClose: false })).not.toBeNull()
    expect(await header({}, '<template #header>Mine</template>')).not.toBeNull()
    expect(await header({}, '<template #header-actions>Pin</template>')).not.toBeNull()
  })

  it('without title/subtitle, no aria-labelledby/describedby', async () => {
    const { dialog } = await openHarness()
    expect(dialog.hasAttribute('aria-labelledby')).toBe(false)
    expect(dialog.hasAttribute('aria-describedby')).toBe(false)
  })

  it('the trigger opens the modal and synchronizes the v-model', async () => {
    const { open, getDialog, getByTestId } = renderHarness()
    expect(getDialog()).toBeNull()
    getByTestId('trigger').click()
    await flush()
    expect(getDialog()?.open).toBe(true)
    expect(open.value).toBe(true)
  })

  it('opens/closes through the v-model (the source of truth)', async () => {
    const { open, getDialog } = renderHarness()
    open.value = true
    await flush()
    expect(getDialog()?.open).toBe(true)
    open.value = false
    await flush()
    expect(getDialog()).toBeNull()
  })

  it('the cross closes the modal (the close event resynchronizes the v-model)', async () => {
    const { open, getDialog, getByRole } = await openHarness()
    expect(getDialog()?.open).toBe(true)
    getByRole('button', { name: 'Close' }).click()
    await flush()
    expect(open.value).toBe(false)
    expect(getDialog()).toBeNull()
  })

  it('hideClose takes the cross out', async () => {
    const { queryByRole } = await openHarness({ hideClose: true })
    expect(queryByRole('button', { name: 'Close' })).toBeNull()
  })

  it('hideClose keeps the header actions container for the slot that still fills it', async () => {
    const { container } = await openHarness(
      { hideClose: true },
      '<template #header-actions><button data-testid="pin">Pin</button></template>',
    )
    expect(container.querySelector('.v-dialog-header-actions')).toBeTruthy()
    expect(container.querySelector('[data-testid="pin"]')).toBeTruthy()
  })

  it("closeLabel customizes the cross's accessible name", async () => {
    const { getByRole } = await openHarness({ closeLabel: 'Cancel' })
    expect(getByRole('button', { name: 'Cancel' })).toBeTruthy()
  })

  it('role=alertdialog is set on the element', async () => {
    const { dialog } = await openHarness({ role: 'alertdialog' })
    expect(dialog.getAttribute('role')).toBe('alertdialog')
  })

  it('the dialog role (the default): no explicit role attribute (the native role)', async () => {
    const { dialog } = await openHarness()
    expect(dialog.hasAttribute('role')).toBe(false)
  })

  it('closedby derived from persistentBackdrop/persistentEscape', async () => {
    expect((await openHarness()).dialog.getAttribute('closedby')).toBe('any')
    expect((await openHarness({ persistentBackdrop: true })).dialog.getAttribute('closedby')).toBe(
      'closerequest',
    )
    expect(
      (await openHarness({ persistentBackdrop: true, persistentEscape: true })).dialog.getAttribute(
        'closedby',
      ),
    ).toBe('none')
    // Escape alone cannot be refused natively: both routes stay open.
    expect((await openHarness({ persistentEscape: true })).dialog.getAttribute('closedby')).toBe(
      'any',
    )
  })

  it('width is set as the inline --dialog-width style', async () => {
    expect((await openHarness()).dialog.style.getPropertyValue('--dialog-width')).toBe('')
    expect(
      (await openHarness({ width: '640px' })).dialog.style.getPropertyValue('--dialog-width'),
    ).toBe('640px')
    expect(
      (await openHarness({ width: 560 })).dialog.style.getPropertyValue('--dialog-width'),
    ).toBe('560px')
  })

  it('show() settles once the dialog is showing, the opening landing a tick later', async () => {
    const holder = ref<InstanceType<typeof VDialog> | null>(null)
    render({ setup: () => () => h(VDialog, { ref: holder, title: 'Edit' }, () => 'Body') })
    await nextTick()
    const opened = holder.value?.show()
    expect(holder.value?.el).toBeNull()
    await opened
    expect(holder.value?.el?.open).toBe(true)
  })

  it('the footer is only rendered when the #footer slot is supplied', async () => {
    expect((await openHarness()).dialog.querySelector('.v-dialog-footer')).toBeNull()
    const withFooter = await openHarness({}, '<template #footer><button>OK</button></template>')
    expect(withFooter.dialog.querySelector('.v-dialog-footer')).not.toBeNull()
  })

  it('the fallthrough attributes land on the <dialog>', async () => {
    const { dialog } = await openHarness({ 'data-qa': 'deletion' })
    expect(dialog.getAttribute('data-qa')).toBe('deletion')
  })

  it('lazy mounting: absent when closed, present when open, removed after closing', async () => {
    const { open, getDialog } = renderHarness()
    expect(getDialog()).toBeNull()
    open.value = true
    await flush()
    expect(getDialog()).not.toBeNull()
    open.value = false
    await flush()
    expect(getDialog()).toBeNull()
  })
})

describe('VDialog — the exit', () => {
  it('stays in the page, closed and inert, until its exit transitions have finished', async () => {
    const { open, getDialog, dialog } = await openHarness()
    let finish = () => {}
    const finished = new Promise<void>((resolve) => (finish = resolve))
    vi.spyOn(Element.prototype, 'getAnimations').mockReturnValue([
      { finished } as unknown as Animation,
    ])
    open.value = false
    await flush()
    expect(getDialog()).toBe(dialog)
    expect(dialog.open).toBe(false)
    expect(dialog.hasAttribute('inert')).toBe(true)

    open.value = true
    await flush()
    expect(dialog.open).toBe(true)
    expect(dialog.hasAttribute('inert')).toBe(false)

    open.value = false
    await flush()
    finish()
    await flush()
    expect(getDialog()).toBeNull()
    vi.restoreAllMocks()
  })
})

describe('VDialog — a quick close-and-reopen', () => {
  it('ignores the close event that arrives once the dialog is open again', async () => {
    const { open, dialog } = await openHarness()
    dialog.dispatchEvent(new Event('close'))
    await flush()
    expect(open.value).toBe(true)
    expect(dialog.open).toBe(true)
  })
})

describe('VDialogAlert — the imperative API', () => {
  it('hands through the same three members VDialog exposes', async () => {
    const holder = ref<InstanceType<typeof VDialogAlert> | null>(null)
    const Host = {
      setup: () => () => h(VDialogAlert, { ref: holder, title: 'Delete?' }, () => 'Sure?'),
    }
    render(Host)
    await flush()

    await holder.value?.show()
    expect(holder.value?.el?.open).toBe(true)

    holder.value?.close()
    await flush()
    expect(holder.value?.el).toBeNull()
  })
})

describe("VDialog — the consumer's attributes", () => {
  it('a consumer aria-labelledby and aria-describedby are kept', async () => {
    const { dialog } = await openHarness({
      'aria-labelledby': 'my-title',
      'aria-describedby': 'my-body',
    })
    expect(dialog.getAttribute('aria-labelledby')).toBe('my-title')
    expect(dialog.getAttribute('aria-describedby')).toBe('my-body')
  })

  it('they win over the title and subtitle the component names it with', async () => {
    const { dialog } = await openHarness({
      title: 'Title',
      subtitle: 'Subtitle',
      'aria-labelledby': 'my-title',
      'aria-describedby': 'my-body',
    })
    expect(dialog.getAttribute('aria-labelledby')).toBe('my-title')
    expect(dialog.getAttribute('aria-describedby')).toBe('my-body')
  })
})

describe('VDialog — closing, the model and a browser without closedby', () => {
  it('a close event from the element it replaced does not close a dialog just reopened', async () => {
    const { open, dialog: old } = await openHarness()
    open.value = false
    await flush()
    open.value = true
    await flush()
    old.dispatchEvent(new Event('close'))
    await nextTick()
    expect(open.value).toBe(true)
  })

  it('unmounted while open, it hands the model back closed and unlocks the page', async () => {
    const { open, unmount } = await openHarness()
    const lock = 'data-vectis-scroll-lock'
    expect(document.documentElement.hasAttribute(lock)).toBe(true)
    unmount()
    expect(document.documentElement.hasAttribute(lock)).toBe(false)
    expect(open.value).toBe(false)
  })

  describe('where closedby is not implemented', () => {
    // Jsdom has no `closedBy`, which is exactly the browser this fallback is for.
    const escape = () => new Event('cancel', { cancelable: true })

    it('a refused Escape is cancelled', async () => {
      const { dialog } = await openHarness({ persistentBackdrop: true, persistentEscape: true })
      const event = escape()
      dialog.dispatchEvent(event)
      expect(event.defaultPrevented).toBe(true)
    })

    it('an allowed Escape is left to the browser', async () => {
      const { dialog } = await openHarness()
      const event = escape()
      dialog.dispatchEvent(event)
      expect(event.defaultPrevented).toBe(false)
    })

    const pointer = (type: string, x: number) =>
      new MouseEvent(type, { bubbles: true, clientX: x, clientY: x })

    it('a click on the backdrop closes a dialog that allows it', async () => {
      const { dialog, open } = await openHarness()
      // Jsdom lays nothing out: the dialog's box is empty, so any point is outside it.
      dialog.dispatchEvent(pointer('pointerdown', 5))
      dialog.dispatchEvent(pointer('click', 5))
      await flush()
      expect(open.value).toBe(false)
    })

    it('but not one that is persistent, nor a press that started inside', async () => {
      const persistent = await openHarness({ persistentBackdrop: true })
      persistent.dialog.dispatchEvent(pointer('pointerdown', 5))
      persistent.dialog.dispatchEvent(pointer('click', 5))
      await flush()
      expect(persistent.open.value).toBe(true)

      const dragged = await openHarness()
      const inside = dragged.dialog.firstElementChild as HTMLElement
      inside.dispatchEvent(pointer('pointerdown', 5))
      dragged.dialog.dispatchEvent(pointer('click', 5))
      await flush()
      expect(dragged.open.value).toBe(true)
    })
  })
})
