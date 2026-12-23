import { fireEvent, render, waitFor } from '@testing-library/vue'
import { afterEach, describe, expect, it, vi } from 'vite-plus/test'
import { defineComponent, h, nextTick, ref } from 'vue'

import VDateInput from './VDateInput.vue'

const JUNE = '2026-06-10'

/**
 * Simulated typing: jsdom places no caret, so it is set explicitly at the end of the
 * text, as sequential typing would.
 */
// Several tests pass `locale: 'fr-FR'`: the dd/mm/yyyy mask and the French month names are what
// they assert. The DS dictionary is a separate axis; the button labels stay in the base locale
// (English).
async function type(input: HTMLInputElement, value: string) {
  input.value = value
  input.setSelectionRange(value.length, value.length)
  await fireEvent.input(input)
}

describe('VDateInput — default', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('is a masked input field, with no calendar and no popup ARIA', async () => {
    const { container } = render(VDateInput, { props: { modelValue: JUNE, locale: 'fr-FR' } })
    const input = container.querySelector('input') as HTMLInputElement
    expect(input.readOnly).toBe(false)
    expect(input.value).toBe('10/06/2026')
    expect(input.getAttribute('inputmode')).toBe('numeric')
    expect(container.querySelector('button[aria-label="Open calendar"]')).toBeNull()
    expect(input.getAttribute('aria-haspopup')).toBeNull()
    expect(input.getAttribute('aria-controls')).toBeNull()

    await fireEvent.focus(input)
    await fireEvent.keyDown(input, { key: 'ArrowDown', bubbles: true })
    await nextTick()
    expect(container.querySelector('.v-date-input-panel')).toBeNull()
  })

  it('pickerIcon: it overrides the opening icon, which the clear cross does not replace', async () => {
    const { container, rerender } = render(VDateInput, {
      props: { modelValue: null, showPicker: true, pickerIcon: 'event', clearable: true },
    })
    const endIcon = () =>
      container.querySelector<HTMLElement>('.v-input-icon-end .v-icon')?.dataset.icon
    expect(endIcon()).toBe('event')

    // With something to clear, the two coexist; the VInput/VTextarea/VCombobox convention,
    // which would break silently.
    await rerender({ modelValue: JUNE })
    expect(endIcon()).toBe('event')

    const actions = [...container.querySelectorAll('.v-input-field .v-input-action')]
    expect(actions.map((el) => el.getAttribute('aria-label'))).toEqual([
      'Clear date',
      'Open calendar',
    ])
    expect(actions.at(0)?.classList.contains('v-input-clear')).toBe(true)
  })

  it('warns neither when empty nor on a range selection (which falls back to read-only)', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(VDateInput, { props: { modelValue: JUNE } })
    expect(warn).not.toHaveBeenCalled()

    // `mode` is not supplied: falling back to read-only is the expected behaviour, not a
    // mistake by the consumer.
    const { container, findByRole } = render(VDateInput, {
      props: { selection: 'range', modelValue: { start: '2026-06-19', end: '2026-06-26' } },
    })
    expect(warn).not.toHaveBeenCalled()
    const input = container.querySelector('input') as HTMLInputElement
    expect(input.readOnly).toBe(true)
    await fireEvent.click(container.querySelector('.v-date-input-control') as HTMLElement)
    expect(await findByRole('grid')).toBeTruthy()
  })

  it('warns when mode="input" is explicitly requested outside a single selection', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(VDateInput, {
      props: { mode: 'input', selection: 'range', modelValue: { start: null, end: null } },
    })
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('mode="input" ignored'))
  })
})

describe('VDateInput — picker mode', () => {
  const mount = (props: Record<string, unknown> = {}) =>
    render(VDateInput, {
      props: { mode: 'picker', locale: 'fr-FR', label: 'Date', ...props },
    })

  it('displays the formatted value in a read-only field', () => {
    const { container } = mount({ modelValue: JUNE })
    const input = container.querySelector('input') as HTMLInputElement
    expect(input.readOnly).toBe(true)
    expect(input.value).toContain('10')
    expect(input.value.toLowerCase()).toContain('juin')
    expect(input.getAttribute('aria-haspopup')).toBe('dialog')
    expect(input.getAttribute('aria-expanded')).toBe('false')
  })

  it('opens the panel on click and renders the grid', async () => {
    const { container, findByRole, getByRole } = mount({ modelValue: JUNE })
    const control = container.querySelector('.v-date-input-control') as HTMLElement
    await fireEvent.click(control)
    expect(getByRole('dialog')).toBeTruthy()
    expect(await findByRole('grid')).toBeTruthy()
    expect(container.querySelector('input')?.getAttribute('aria-expanded')).toBe('true')
  })

  it('ignores showPicker (the calendar is the only route there)', async () => {
    const { container, findByRole } = mount({
      modelValue: JUNE,
      showPicker: false,
      clearable: true,
    })
    expect(container.querySelector('button[aria-label="Clear date"]')).toBeTruthy()
    await fireEvent.click(container.querySelector('.v-date-input-control') as HTMLElement)
    expect(await findByRole('grid')).toBeTruthy()
  })

  it('the panel is drawn on the shared surface', async () => {
    // VDatePicker paints no background, border or shadow of its own: the panel takes all of it
    // from `.v-panel`, which VPopover sets on any panel it is not told is `bare`. Nothing else
    // guards it; jsdom evaluates no styles, and the play function asserts the padding, which
    // comes from the `.v-popover-panel .v-date-input-panel` compound and survives the loss of
    // the class.
    const { container } = mount({ modelValue: JUNE })
    await fireEvent.click(container.querySelector('.v-date-input-control') as HTMLElement)
    await nextTick()
    const panel = container.querySelector('.v-date-input-panel') as HTMLElement
    expect(panel.classList.contains('v-panel')).toBe(true)
  })

  it('selects a date, updates the model and closes (single)', async () => {
    const { container, emitted, findByRole } = mount({ modelValue: JUNE })
    await fireEvent.click(container.querySelector('.v-date-input-control') as HTMLElement)
    const grid = await findByRole('grid')
    const day15 = [...grid.querySelectorAll('.v-date-picker-day')].find(
      (b) => b.textContent?.trim() === '15' && !b.hasAttribute('data-outside'),
    ) as HTMLElement
    await fireEvent.click(day15)
    await nextTick()
    expect(emitted('update:modelValue')?.at(-1)).toEqual(['2026-06-15'])
    expect(container.querySelector('.v-date-input-panel')?.hasAttribute('data-popover-open')).toBe(
      false,
    )
  })

  it('the Enter that selects in the grid does not reopen the panel', async () => {
    // VDatePicker's Enter calls preventDefault then closes (single mode); it then bubbles
    // to the root, where ArrowDown/Enter open. Without the composable's
    // `defaultPrevented` guard, the panel would reopen at once.
    const { container, findByRole } = mount({ modelValue: JUNE })
    await fireEvent.click(container.querySelector('.v-date-input-control') as HTMLElement)
    const grid = await findByRole('grid')
    await fireEvent.keyDown(grid, { key: 'Enter', bubbles: true })
    await nextTick()
    expect(container.querySelector('.v-date-input-panel')?.hasAttribute('data-popover-open')).toBe(
      false,
    )
  })

  it('clears the value through the cross, without losing the opening icon', async () => {
    const { container, emitted } = mount({ modelValue: JUNE, clearable: true })
    const clearBtn = container.querySelector('button[aria-label="Clear date"]') as HTMLElement
    expect(clearBtn).toBeTruthy()
    // The field is readonly in this mode: the cross only survives there because
    // `clearVisible` is authoritative on the VInput side.
    expect((container.querySelector('input') as HTMLInputElement).readOnly).toBe(true)
    expect(container.querySelector('button[aria-label="Open calendar"]')).toBeTruthy()

    await fireEvent.click(clearBtn)
    expect(emitted('update:modelValue')?.at(-1)).toEqual([null])
    // The panel does not open on the refocus handed back to the field.
    expect(container.querySelector('.v-date-input-panel')?.hasAttribute('data-popover-open')).toBe(
      false,
    )
  })

  it('closes when focus leaves the component', async () => {
    const { container } = mount({ modelValue: JUNE })
    const root = container.querySelector('.v-date-input') as HTMLElement
    await fireEvent.click(container.querySelector('.v-date-input-control') as HTMLElement)
    await nextTick()
    expect(container.querySelector('.v-date-input-panel')?.hasAttribute('data-popover-open')).toBe(
      true,
    )
    root.dispatchEvent(new FocusEvent('focusout', { relatedTarget: null, bubbles: true }))
    await nextTick()
    expect(container.querySelector('.v-date-input-panel')?.hasAttribute('data-popover-open')).toBe(
      false,
    )
  })

  // Once loaded, the calendar stays mounted behind a closed panel: without the reset, the months view
  // a reader left open is what the next opening shows.
  it('reopens on the days view, whatever view the panel was closed on', async () => {
    const { container, findByRole } = mount({ modelValue: JUNE })
    const control = container.querySelector('.v-date-input-control') as HTMLElement
    const view = () => container.querySelector('.v-date-picker')?.getAttribute('data-view')
    await fireEvent.click(control)
    await fireEvent.click(await findByRole('button', { expanded: false, name: /juin/i }))
    expect(view()).toBe('months')

    const root = container.querySelector('.v-date-input') as HTMLElement
    root.dispatchEvent(new FocusEvent('focusout', { relatedTarget: null, bubbles: true }))
    await nextTick()
    await fireEvent.click(control)
    await nextTick()
    expect(view()).toBe('days')
  })

  it('displays a formatted range (range selection)', () => {
    const { container } = mount({
      selection: 'range',
      modelValue: { start: '2026-06-19', end: '2026-06-26' },
    })
    const input = container.querySelector('input') as HTMLInputElement
    expect(input.value).toContain('19')
    expect(input.value).toContain('26')
  })
})

describe('VDateInput — input mode', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const mount = (props: Record<string, unknown> = {}) =>
    render(VDateInput, {
      props: { mode: 'input', locale: 'fr-FR', label: 'Date', ...props },
    })

  it("renders an editable field in the locale's numeric mask", () => {
    const { container } = mount({ modelValue: JUNE })
    const input = container.querySelector('input') as HTMLInputElement
    expect(input.readOnly).toBe(false)
    expect(input.value).toBe('10/06/2026')
    expect(input.getAttribute('inputmode')).toBe('numeric')
    expect(input.getAttribute('autocomplete')).toBe('off')
    expect(input.getAttribute('placeholder')).toBe('jj/mm/aaaa')
  })

  it('places the separators as you type and only commits a complete date', async () => {
    const { container, emitted } = mount()
    const input = container.querySelector('input') as HTMLInputElement
    await type(input, '1')
    expect(input.value).toBe('1')
    await type(input, '10')
    expect(input.value).toBe('10/')
    await type(input, '10/06')
    expect(input.value).toBe('10/06/')
    expect(emitted('update:modelValue')).toBeUndefined()
    await type(input, '10/06/2026')
    expect(input.value).toBe('10/06/2026')
    expect(emitted('update:modelValue')?.at(-1)).toEqual([JUNE])
  })

  it('ignores rejected characters without the raw text reappearing', async () => {
    // The mask does not change → Vue re-patches nothing. Without the `v-model` on the
    // VInput (whose internal state would copy the raw text), the 9th digit and the letter
    // would reappear in the DOM on the next patch.
    const { container } = mount({ modelValue: JUNE })
    const input = container.querySelector('input') as HTMLInputElement
    await type(input, '10/06/20261')
    await nextTick()
    expect(input.value).toBe('10/06/2026')
    await type(input, '10/06/2026a')
    await nextTick()
    expect(input.value).toBe('10/06/2026')
  })

  it('silently reverts an impossible date on leaving the field', async () => {
    const { container, emitted } = mount({ modelValue: JUNE })
    const input = container.querySelector('input') as HTMLInputElement
    await type(input, '31/02/2026')
    await fireEvent.change(input)
    expect(emitted('update:modelValue')).toBeUndefined()
    expect(input.value).toBe('10/06/2026')
  })

  it('reverts an incomplete, out-of-bounds or disabled entry', async () => {
    const { container, emitted } = mount({
      modelValue: JUNE,
      min: '2026-06-01',
      max: '2026-06-30',
      disabledDates: ['2026-06-15'],
    })
    const input = container.querySelector('input') as HTMLInputElement

    await type(input, '10/06/20')
    await fireEvent.change(input)
    expect(input.value).toBe('10/06/2026')

    await type(input, '10/07/2026')
    await fireEvent.change(input)
    expect(input.value).toBe('10/06/2026')

    await type(input, '15/06/2026') // A disabled date
    await fireEvent.change(input)
    expect(input.value).toBe('10/06/2026')

    expect(emitted('update:modelValue')).toBeUndefined()
  })

  it('empties the value when the field is emptied', async () => {
    const { container, emitted } = mount({ modelValue: JUNE })
    const input = container.querySelector('input') as HTMLInputElement
    await type(input, '')
    await fireEvent.change(input)
    expect(emitted('update:modelValue')?.at(-1)).toEqual([null])
  })

  it('expands a 2-digit year on leaving the field, never while typing', async () => {
    const { container, emitted } = mount()
    const input = container.querySelector('input') as HTMLInputElement
    await type(input, '10/06/26')
    expect(emitted('update:modelValue')).toBeUndefined()
    await fireEvent.change(input)
    expect(emitted('update:modelValue')?.at(-1)).toEqual([JUNE])
    expect(input.value).toBe('10/06/2026')
  })

  it('Backspace on a separator erases the digit preceding it', async () => {
    const { container } = mount()
    const input = container.querySelector('input') as HTMLInputElement
    await type(input, '10')
    expect(input.value).toBe('10/')
    input.setSelectionRange(3, 3)
    await fireEvent.keyDown(input, { key: 'Backspace' })
    expect(input.value).toBe('1')
  })

  it('a typed separator completes the current field with a leading zero', async () => {
    const { container } = mount()
    const input = container.querySelector('input') as HTMLInputElement
    await type(input, '5')
    await fireEvent.keyDown(input, { key: '/' })
    expect(input.value).toBe('05/')
  })

  it('the down arrow moves the focus into the grid, without having stolen it on opening', async () => {
    const { container, findByRole, getByRole } = mount({ modelValue: JUNE, showPicker: true })
    const input = container.querySelector('input') as HTMLInputElement
    input.focus()
    await findByRole('grid')
    expect(document.activeElement).toBe(input)
    await fireEvent.keyDown(input, { key: 'ArrowDown', bubbles: true })
    expect(getByRole('grid').contains(document.activeElement)).toBe(true)
  })

  it('the calendar only loads on the first opening, and a focus asked for meanwhile waits', async () => {
    const { container, findByRole, queryByRole } = mount({ modelValue: JUNE, showPicker: true })
    const input = container.querySelector('input') as HTMLInputElement
    await new Promise((resolve) => setTimeout(resolve, 20))
    expect(container.querySelector('.v-date-picker')).toBeNull()

    input.focus()
    await fireEvent.keyDown(input, { key: 'ArrowDown', bubbles: true })
    expect(queryByRole('grid')).toBeNull()
    const grid = await findByRole('grid')
    await waitFor(() => expect(grid.contains(document.activeElement)).toBe(true))
  })

  it('a panel closed before the calendar arrives keeps the focus in the field', async () => {
    const { container } = mount({ modelValue: JUNE, showPicker: true })
    const input = container.querySelector('input') as HTMLInputElement
    input.focus()
    await fireEvent.keyDown(input, { key: 'ArrowDown', bubbles: true })
    await fireEvent.keyDown(input, { key: 'Escape', bubbles: true })
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(document.activeElement).toBe(input)
  })

  it('Escape closes without the focus handed back to the field reopening the panel', async () => {
    const { container } = mount({ modelValue: JUNE, showPicker: true })
    const input = container.querySelector('input') as HTMLInputElement
    await fireEvent.focus(input)
    await nextTick()
    await fireEvent.keyDown(input, { key: 'Escape', bubbles: true })
    await nextTick()
    expect(container.querySelector('.v-date-input-panel')?.hasAttribute('data-popover-open')).toBe(
      false,
    )
  })

  it('selecting a day closes the panel for good', async () => {
    const { container, emitted, findByRole } = mount({ modelValue: JUNE, showPicker: true })
    const input = container.querySelector('input') as HTMLInputElement
    await fireEvent.focus(input)
    const grid = await findByRole('grid')
    const day15 = [...grid.querySelectorAll('.v-date-picker-day')].find(
      (b) => b.textContent?.trim() === '15' && !b.hasAttribute('data-outside'),
    ) as HTMLElement
    await fireEvent.click(day15)
    await nextTick()
    expect(emitted('update:modelValue')?.at(-1)).toEqual(['2026-06-15'])
    expect(container.querySelector('.v-date-input-panel')?.hasAttribute('data-popover-open')).toBe(
      false,
    )
  })

  it('falls back to read-only (and warns) on a range or multiple selection', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = mount({ selection: 'range', modelValue: { start: null, end: null } })
    expect((container.querySelector('input') as HTMLInputElement).readOnly).toBe(true)
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('[VDateInput]'))
  })

  // "no calendar without showPicker" is the component's default behaviour: that test lives in
  // the "default" describe.

  it('showPicker restores the icon and the opening on focus', async () => {
    const { container } = mount({ modelValue: JUNE, showPicker: true })
    const input = container.querySelector('input') as HTMLInputElement
    expect(input.getAttribute('aria-haspopup')).toBe('dialog')
    await fireEvent.focus(input)
    await nextTick()
    expect(container.querySelector('.v-date-input-panel')?.hasAttribute('data-popover-open')).toBe(
      true,
    )
  })

  it('keeps the clear cross with no calendar', async () => {
    const { container, emitted } = mount({ modelValue: JUNE, clearable: true })
    const clearBtn = container.querySelector('button[aria-label="Clear date"]') as HTMLElement
    expect(clearBtn).toBeTruthy()
    await fireEvent.click(clearBtn)
    expect(emitted('update:modelValue')?.at(-1)).toEqual([null])
  })

  it('raises no warning when mounting an empty input field', () => {
    // `useIconClickHandlers` warns AT setup when a `@click:icon-end` is attached without an
    // `pickerLabel`; even with no icon rendered. That is what forces `endIconLabel` to stay
    // defined always.
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    mount()
    expect(warn).not.toHaveBeenCalled()
  })

  it('ignores displayFormat in input mode (and says so)', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = mount({
      modelValue: JUNE,
      displayFormat: { day: 'numeric', month: 'long', year: 'numeric' },
    })
    expect((container.querySelector('input') as HTMLInputElement).value).toBe('10/06/2026')
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('displayFormat'))
  })
})

describe('VDateInput — the field props', () => {
  it('readonly: no calendar, no popup ARIA, no clear cross', () => {
    const { container, queryByRole } = render(VDateInput, {
      props: { mode: 'picker', modelValue: JUNE, label: 'Date', readonly: true, clearable: true },
    })
    const input = container.querySelector('input') as HTMLInputElement
    expect(input.readOnly).toBe(true)
    // The panel goes, and the attributes announcing one go with it: an aria-controls
    // pointing at nothing is worse than none at all.
    expect(input.getAttribute('aria-haspopup')).toBeNull()
    expect(input.getAttribute('aria-expanded')).toBeNull()
    expect(input.getAttribute('aria-controls')).toBeNull()
    expect(queryByRole('button')).toBeNull()
  })

  it('readonly: the field cannot be typed into and the panel never opens', async () => {
    const { container, queryByRole } = render(VDateInput, {
      props: { modelValue: JUNE, label: 'Date', readonly: true, showPicker: true },
    })
    const control = container.querySelector('.v-date-input-control') as HTMLElement
    await fireEvent.click(control)
    await nextTick()
    expect(queryByRole('dialog')).toBeNull()
    expect((container.querySelector('input') as HTMLInputElement).readOnly).toBe(true)
  })

  it('loading: a spinner takes the calendar icon place, the panel still opens', async () => {
    const { container, getByRole } = render(VDateInput, {
      props: { mode: 'picker', modelValue: JUNE, label: 'Date', loading: true },
    })
    expect(container.querySelector('.v-spinner')).not.toBeNull()
    await fireEvent.click(container.querySelector('.v-date-input-control') as HTMLElement)
    await nextTick()
    expect(getByRole('dialog')).toBeTruthy()
  })

  it('pickerLabel and clearLabel override the dictionary', () => {
    const { getByRole } = render(VDateInput, {
      props: {
        mode: 'picker',
        modelValue: JUNE,
        label: 'Date',
        clearable: true,
        pickerLabel: 'Pick a date',
        clearLabel: 'Empty the date',
      },
    })
    expect(getByRole('button', { name: 'Pick a date' })).toBeTruthy()
    expect(getByRole('button', { name: 'Empty the date' })).toBeTruthy()
  })

  it('iconStart is rendered inside the field', () => {
    const { container } = render(VDateInput, {
      props: { mode: 'picker', modelValue: JUNE, label: 'Date', iconStart: 'search' },
    })
    expect(container.querySelector('.v-input-field > .v-icon')).not.toBeNull()
  })

  it('declares clear and click:icon-start rather than letting them slip through the attrs', async () => {
    const { getByRole, emitted } = render(VDateInput, {
      props: { modelValue: JUNE, clearable: true },
    })
    await fireEvent.click(getByRole('button', { name: /clear/i }))
    expect(emitted('clear')).toHaveLength(1)
  })

  it('the start icon stays decoration until a listener is attached', async () => {
    const decorative = render(VDateInput, {
      props: { modelValue: JUNE, iconStart: 'search', iconStartLabel: 'Search' },
    })
    expect(decorative.queryByRole('button', { name: 'Search' })).toBeNull()
    decorative.unmount()

    const { getByRole, emitted } = render(VDateInput, {
      props: { modelValue: JUNE, iconStart: 'search', iconStartLabel: 'Search' },
      attrs: { 'onClick:icon-start': () => {} },
    })
    await fireEvent.click(getByRole('button', { name: 'Search' }))
    expect(emitted('click:icon-start')).toHaveLength(1)
  })

  it('exposes focus and the real input', async () => {
    const holder = ref<InstanceType<typeof VDateInput> | null>(null)
    const Host = defineComponent({
      setup: () => () => h(VDateInput, { ref: holder, modelValue: JUNE }),
    })
    const el = document.createElement('div')
    document.body.appendChild(el)
    render(Host, { container: el })
    await nextTick()
    holder.value?.focus()
    expect(document.activeElement).toBe(holder.value?.el)
  })
})

describe('VDateInput — development warnings and the mask keys', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('says min > max ONCE, under its own name, with the calendar mounted in its panel', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const { container } = render(VDateInput, {
      props: { mode: 'picker', min: '2026-06-30', max: '2026-06-01' },
    })
    await fireEvent.click(container.querySelector('.v-date-input-control') as HTMLElement)
    await waitFor(() => expect(container.querySelector('.v-date-picker')).not.toBeNull())
    const said = warn.mock.calls.map(String).filter((line) => line.includes('falls after max'))
    expect(said).toHaveLength(1)
    expect(said[0]).toMatch(/^\[VDateInput\]/)
  })

  it('warns for the picker props a typed field without the picker cannot use', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    render(VDateInput, { props: { pickerLabel: 'Calendar' } })
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('pickerLabel is ignored'))
    warn.mockClear()
    render(VDateInput, { props: { pickerLabel: 'Calendar', showPicker: true } })
    expect(warn).not.toHaveBeenCalled()
  })

  it('leaves a Backspace after a DIGIT to the browser', async () => {
    const { container } = render(VDateInput, { props: { locale: 'fr-FR' } })
    const input = container.querySelector('input') as HTMLInputElement
    await type(input, '1')
    input.setSelectionRange(1, 1)
    const press = new KeyboardEvent('keydown', {
      key: 'Backspace',
      bubbles: true,
      cancelable: true,
    })
    input.dispatchEvent(press)
    expect(press.defaultPrevented).toBe(false)
  })
})

describe('VDateInput — picker mode is not drawn read-only', () => {
  it('refuses typing without the read-only look', () => {
    const { container } = render(VDateInput, { props: { mode: 'picker', label: 'When' } })
    expect(container.querySelector('.v-input-field')!.hasAttribute('data-readonly')).toBe(false)
    expect((container.querySelector('.v-input-control') as HTMLInputElement).readOnly).toBe(true)
  })

  it('a read-only field still looks read-only', () => {
    const { container } = render(VDateInput, {
      props: { mode: 'picker', label: 'When', readonly: true },
    })
    expect(container.querySelector('.v-input-field')!.hasAttribute('data-readonly')).toBe(true)
  })
})

describe('VDateInput — the field shell', () => {
  const isOpen = (container: Element) =>
    container.querySelector('.v-date-input-panel')?.hasAttribute('data-popover-open') ?? false

  it('an Enter on one of the field buttons is that button business, not a request for the panel', async () => {
    const { container } = render(VDateInput, {
      props: { mode: 'picker', modelValue: JUNE, clearable: true },
    })
    const cross = container.querySelector('button[aria-label="Clear date"]') as HTMLElement
    for (const key of ['Enter', 'ArrowDown']) {
      const event = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true })
      cross.dispatchEvent(event)
      await nextTick()
      // Cancelled, the Enter would never become the click that clears the field.
      expect(event.defaultPrevented).toBe(false)
      expect(isOpen(container)).toBe(false)
    }
  })

  it('keeps a consumer role and popup ARIA when there is no panel to describe', () => {
    const { container } = render(VDateInput, {
      props: { modelValue: JUNE },
      attrs: { role: 'spinbutton', 'aria-haspopup': 'grid', 'aria-controls': 'results' },
    })
    const input = container.querySelector('input') as HTMLInputElement
    expect(input.getAttribute('role')).toBe('spinbutton')
    expect(input.getAttribute('aria-haspopup')).toBe('grid')
    expect(input.getAttribute('aria-controls')).toBe('results')
  })

  it('a panel whose field loses it while open is closed, and does not come back by itself', async () => {
    const { container, rerender } = render(VDateInput, {
      props: { mode: 'picker', modelValue: JUNE },
    })
    await fireEvent.click(container.querySelector('.v-date-input-control') as HTMLElement)
    await nextTick()
    expect(isOpen(container)).toBe(true)
    await rerender({ readonly: true })
    await nextTick()
    expect(container.querySelector('.v-date-input')?.hasAttribute('data-open')).toBe(false)
    await rerender({ readonly: false })
    await nextTick()
    expect(isOpen(container)).toBe(false)
  })
})
