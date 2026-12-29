/*
 * GENERATED FILE — do not edit by hand.
 * Regenerate: pnpm --filter vectis-docs api  ·  Source: scripts/build-api.ts
 */
import type { PageApi } from './types'

export default {
  components: [
    {
      name: 'VCombobox',
      props: [
        { name: 'options', type: 'ComboboxItem[]' },
        { name: 'multiple', type: 'boolean', default: 'false' },
        { name: 'display', type: 'ComboboxDisplay', values: "'chip' | 'text'", default: "'chip'" },
        { name: 'max', type: 'number' },
        { name: 'overflowText', type: '(count: number) => string' },
        { name: 'label', type: 'string' },
        { name: 'hint', type: 'string' },
        { name: 'error', type: 'string' },
        { name: 'required', type: 'boolean', default: 'false' },
        { name: 'hideLabel', type: 'boolean', default: 'false' },
        { name: 'labelPosition', type: 'FieldLabelPosition', values: "'top' | 'start'", default: "'top'" },
        { name: 'size', type: 'ComboboxSize', values: "'sm' | 'md' | 'lg'", default: "'md'" },
        { name: 'placeholder', type: 'string' },
        { name: 'disabled', type: 'boolean', default: 'false' },
        { name: 'readonly', type: 'boolean', default: 'false' },
        { name: 'invalid', type: 'boolean', default: 'false' },
        { name: 'iconStart', type: 'IconSource' },
        { name: 'iconStartLabel', type: 'string' },
        { name: 'expandIcon', type: 'IconSource', default: 'expand_more' },
        { name: 'clearable', type: 'boolean', default: 'false' },
        { name: 'clearLabel', type: 'string' },
        { name: 'emptyText', type: 'string' },
        { name: 'filter', type: 'ComboboxFilter', default: 'true' },
        { name: 'creatable', type: 'boolean', default: 'false' },
        { name: 'searchDebounce', type: 'number', default: '250' },
        { name: 'minSearchLength', type: 'number', default: '0' },
        { name: 'loading', type: 'boolean', default: 'false' },
        { name: 'loadingText', type: 'string' },
        { name: 'hasMore', type: 'boolean', default: 'false' },
        { name: 'virtual', type: 'boolean', default: 'false' },
        { name: 'placement', type: 'ComboboxPlacement', values: "'bottom' | 'bottom-start' | 'bottom-end' | 'top' | 'top-start' | 'top-end'", default: "'bottom-start'" },
        { name: 'v-model', key: 'vModel', type: 'ItemValue | ItemValue[]', default: "''" },
      ],
      events: [
        { name: 'search', type: '[query: string]' },
        { name: 'click:icon-start', key: 'clickIconStart', type: '[event: MouseEvent]' },
        { name: 'clear', type: '[]' },
        { name: 'load-more', key: 'loadMore', type: '[]' },
        { name: 'create', type: '[query: string]' },
      ],
      slots: [
        { name: 'start', type: '{}' },
        { name: 'value-end', key: 'valueEnd', type: '{}' },
        { name: 'option', type: 'ListboxOptionSlotProps' },
        { name: 'chip', type: 'ListboxChipSlotProps' },
        { name: 'overflow', type: 'ListboxOverflowSlotProps' },
        { name: 'empty', type: 'ComboboxEmptySlotProps' },
        { name: 'loading', type: '{}' },
      ],
    },
  ],
  types: [
    {
      name: 'BuiltinIcon',
      definition: `export interface BuiltinIcon {
  name: string
  paths: readonly [string] | readonly [string, string]
}`,
    },
    {
      name: 'ChipSize',
      definition: `export type ChipSize = 'xs' | 'sm'`,
    },
    {
      name: 'ComboboxEmptySlotProps',
      definition: `export interface ComboboxEmptySlotProps {
  query: string
}`,
    },
    {
      name: 'ComboboxFilter',
      definition: `export type ComboboxFilter = boolean | ((option: ComboboxOption, query: string) => boolean)`,
    },
    {
      name: 'ComboboxItem',
      definition: `export type ComboboxItem = ListboxItem`,
    },
    {
      name: 'ComboboxOption',
      definition: `export type ComboboxOption = ListboxOption`,
    },
    {
      name: 'IconRender',
      definition: `export type IconRender =
  | { path: string; viewBox?: string }
  | { component: Component; props?: Record<string, unknown> }
  | { src: string }
  | { text: string; class?: string }
  | { class: string }`,
    },
    {
      name: 'IconSource',
      definition: `export type IconSource = string | BuiltinIcon | IconRender`,
    },
    {
      name: 'ItemValue',
      definition: `export type ItemValue = string | number`,
    },
    {
      name: 'ListboxChipSlotProps',
      definition: `export interface ListboxChipSlotProps {
  value: ItemValue
  option: ListboxOption | undefined
  label: string
  remove: () => void
  size: ChipSize
}`,
    },
    {
      name: 'ListboxGroup',
      definition: `export interface ListboxGroup {
  label: string
  options: ListboxOption[]
}`,
    },
    {
      name: 'ListboxItem',
      definition: `export type ListboxItem = ListboxOption | ListboxGroup | ListboxSeparator`,
    },
    {
      name: 'ListboxOption',
      definition: `export interface ListboxOption {
  value: ItemValue
  label: string
  icon?: IconSource
  disabled?: boolean
}`,
    },
    {
      name: 'ListboxOptionSlotProps',
      definition: `export interface ListboxOptionSlotProps {
  option: ListboxOption
  index: number
  active: boolean
  selected: boolean
}`,
    },
    {
      name: 'ListboxOverflowSlotProps',
      definition: `export interface ListboxOverflowSlotProps {
  count: number
  size: ChipSize
}`,
    },
    {
      name: 'ListboxSeparator',
      definition: `export interface ListboxSeparator {
  separator: true
}`,
    },
  ],
  cssVars: [
    { name: '--vectis-control-size-combobox-list-max-block', value: '18rem' },
  ],
} satisfies PageApi
