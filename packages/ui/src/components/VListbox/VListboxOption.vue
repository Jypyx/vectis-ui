<script setup lang="ts">
/**
 * Options use aria-disabled while field focus stays on aria-activedescendant; do not apply
 * native disabling to the active-descendant target.
 */

import VIcon from '../VIcon/VIcon.vue'
import { iconProps } from '../VIcon/iconProps'
import { check as checkIcon } from '../VIcon/icons/check'
import type { IconSource } from '../VIcon/types'

interface ListboxOptionProps {
  /** An icon before the label: an icon name, or an explicit render. */
  icon?: IconSource
  /** Marks the option as one of the chosen ones, which also draws the tick. */
  selected?: boolean
  /** Marks the option as the one currently highlighted. The field decides this. */
  active?: boolean
  /** Shows the option without allowing it to be chosen. */
  disabled?: boolean
}

const props = withDefaults(defineProps<ListboxOptionProps>(), {
  icon: undefined,
  selected: false,
  active: false,
  disabled: false,
})

const emit = defineEmits<{
  /** The option was clicked. What that does to the selection is the field's business. */
  select: []
}>()

defineSlots<{
  /** What the row shows. */
  default?(): unknown
}>()

function onClick() {
  if (props.disabled) return
  emit('select')
}
</script>

<template>
  <button
    type="button"
    role="option"
    tabindex="-1"
    class="v-listbox-option"
    :aria-selected="selected"
    :aria-disabled="disabled ? 'true' : undefined"
    :data-active="active ? '' : undefined"
    @click="onClick"
  >
    <VIcon v-if="icon" v-bind="iconProps(icon)" />
    <span class="v-listbox-option-label"><slot /></span>
    <VIcon v-if="selected" :name="checkIcon" class="v-listbox-option-check" />
  </button>
</template>

<style>
@layer vectis.components {
  .v-listbox-option {
    /*
     * Every dimension is inherited from the panel, which carries the shared size class, and the
     * icons follow through the same inheritance. The type is composite, exactly as in a menu
     * row: the SIZE comes from the scale, the line height stays that of body text; a unitless
     * ratio, so it follows the size; and the weight stays regular, since a row may wrap.
     *
     * It refuses to shrink: the panel is a column of bounded height that scrolls, and the minimum
     * height below replaces the automatic one that would keep a wrapped row as tall as its content.
     */
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--control-gap);
    width: 100%;
    min-height: var(--control-height);
    padding: var(--vectis-space-1) var(--control-padding-inline);
    border: none;
    background: transparent;
    color: var(--vectis-color-text);
    border-radius: min(var(--vectis-radius-interactive), calc(var(--control-height) / 2));
    font-family: inherit;
    font-size: var(--control-font-size);
    line-height: var(--vectis-text-body-md-leading);
    text-align: start;
    cursor: pointer;
  }

  /* The zero minimum is what allows a long label to be compressed at all: a flex item
     otherwise refuses to shrink below its own content. */
  .v-listbox-option-label {
    flex: 1;
    min-inline-size: 0;
  }

  /* A row is highlighted by the pointer resting on it, or by being the current one. There
     is deliberately no focus rule: the focus never arrives here, it stays in the field. */
  .v-listbox-option:hover:not([aria-disabled='true']),
  .v-listbox-option[data-active] {
    background: var(--vectis-color-surface-muted);
    outline: none;
  }

  .v-listbox-option[aria-selected='true'] {
    color: var(--vectis-color-accent-text);
  }

  /*
   * Matched on the ARIA state and not on the native one, which this component deliberately
   * never sets; see the introduction.
   */
  .v-listbox-option[aria-disabled='true'] {
    background: transparent;
    color: var(--vectis-color-text-subtle);
    cursor: not-allowed;
  }
}
</style>
