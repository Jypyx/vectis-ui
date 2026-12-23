<script setup lang="ts">
/**
 * An icon button that writes a text to the clipboard. HTML has no declarative copy, and the
 * Clipboard API only exists in a secure context: elsewhere, copying reports an error.
 */
import { computed, ref } from 'vue'

import type { ButtonSize, ButtonTone, ButtonVariant } from '../VButton/VButton.vue'
import { check as checkIcon } from '../VIcon/icons/check'
import { content_copy as copyIcon } from '../VIcon/icons/content_copy'
import VIcon from '../VIcon/VIcon.vue'
import VIconButton from '../VIconButton/VIconButton.vue'
import type { IconButtonShape } from '../VIconButton/VIconButton.vue'

import { useLiveAnnouncer } from '../../composables/useLiveAnnouncer'
import { useTimer } from '../../composables/useTimer'
import { copyButton as copyButtonMessages } from '../../i18n/en/copyButton'
import { useMessages } from '../../i18n/state'

interface CopyButtonProps {
  /** The text to copy. */
  value: string
  /** What the button copies, in words: "Copy the API key". It is the accessible name. */
  label: string
  /** What screen readers announce once the text is copied. The dictionary's "Copied" otherwise. */
  copiedText?: string
  /** How much visual weight the button carries, from the VButton variants. */
  variant?: ButtonVariant
  /** The colour of the button. Left out, it is the one of its VButtonGroup, or `neutral`. */
  tone?: ButtonTone
  /** The size of the button, from the scale shared by every control. */
  size?: ButtonSize
  /** The silhouette of the button. */
  shape?: IconButtonShape
  /** Makes the button unusable. */
  disabled?: boolean
}

const props = withDefaults(defineProps<CopyButtonProps>(), {
  copiedText: undefined,
  variant: 'ghost',
  tone: undefined,
  size: 'md',
  shape: 'square',
  disabled: false,
})

const emit = defineEmits<{
  /** The text is in the clipboard. */
  copy: [value: string]
  /** The browser refused to copy: no permission, or a page served without HTTPS. */
  error: [error: unknown]
}>()

defineOptions({ inheritAttrs: false })

/** How long the check mark stays, in milliseconds. */
const COPIED_DURATION = 2000

const m = useMessages({ copyButton: copyButtonMessages })
const { polite: announcement, announce } = useLiveAnnouncer()
const timer = useTimer()
const copied = ref(false)

async function copy() {
  const text = props.value
  try {
    await navigator.clipboard.writeText(text)
  } catch (error) {
    emit('error', error)
    return
  }
  copied.value = true
  timer.start(() => (copied.value = false), COPIED_DURATION)
  announce(props.copiedText ?? m.value.copyButton.copied, false)
  emit('copy', text)
}

const buttonRef = ref<InstanceType<typeof VIconButton> | null>(null)
const el = computed(() => (buttonRef.value?.$el as HTMLButtonElement | undefined) ?? null)

defineExpose({
  /** Moves the focus to the button. */
  focus: (options?: FocusOptions) => el.value?.focus(options),
  /** The `<button>` element. */
  el,
})
</script>

<template>
  <VIconButton
    ref="buttonRef"
    v-bind="$attrs"
    :label="label"
    :variant="variant"
    :tone="tone"
    :size="size"
    :shape="shape"
    :disabled="disabled"
    @click="copy"
  >
    <!-- Both icons stay in place, so that one can fade out while the other fades in. -->
    <span class="v-copy-button-icons" :data-copied="copied || undefined">
      <VIcon :name="copyIcon" />
      <VIcon :name="checkIcon" />
    </span>
  </VIconButton>
  <!-- `v-overlay` keeps the live region from counting as a segment of a VButtonGroup. -->
  <span class="v-visually-hidden v-overlay" role="status" aria-live="polite">{{
    announcement
  }}</span>
</template>

<style>
@layer vectis.components {
  .v-copy-button-icons {
    display: grid;
  }

  .v-copy-button-icons > .v-icon {
    grid-area: 1 / 1;
    transition: opacity var(--vectis-duration-slow) var(--vectis-ease-default);
  }

  .v-copy-button-icons:not([data-copied]) > .v-icon:last-child,
  .v-copy-button-icons[data-copied] > .v-icon:first-child {
    opacity: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .v-copy-button-icons > .v-icon {
      transition: none;
    }
  }
}
</style>
