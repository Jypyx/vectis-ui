<script setup lang="ts">
// @core
/**
 * An `<img>` that keeps its room while it loads and gives way to a fallback when it fails. HTML
 * has no fallback for a broken image other than its alternative text.
 */
import { computed, onMounted, ref, useTemplateRef, watch } from 'vue'

import VIcon from '../VIcon/VIcon.vue'
import { image as imageIcon } from '../VIcon/icons/image'

import { useRootAttrs } from '../../composables/useRootAttrs'

/** How the picture fills a box whose proportions are not its own. */
export type ImageFit = 'cover' | 'contain'

interface ImageProps {
  /** The address of the picture. Without one, the fallback shows. */
  src?: string
  /** What the picture shows, in words, or an empty string for a decorative one. */
  alt: string
  /**
   * The proportions to keep, as a CSS `aspect-ratio`: `16 / 9`, or `1` for a square. The picture
   * then fills the width it is given, and nothing moves when it arrives.
   */
  ratio?: string | number
  /** Crops the picture to fill the box (`cover`), or shows it whole inside (`contain`). */
  fit?: ImageFit
}

const props = withDefaults(defineProps<ImageProps>(), {
  src: undefined,
  ratio: undefined,
  fit: 'cover',
})

defineSlots<{
  /**
   * What replaces a picture that is missing or failed to load. It also replaces the alternative
   * text, so it says what matters in it.
   */
  fallback?(): unknown
}>()

/*
 * Attributes go to the `<img>`, with `loading` bound before `src`, which starts the download as
 * soon as it is set. The fallback only takes `class` and `style`: the others describe an image.
 */
defineOptions({ inheritAttrs: false })

const { rootClass, rootStyle } = useRootAttrs()

const failed = ref(false)
watch(
  () => props.src,
  () => (failed.value = false),
)
const showImage = computed(() => Boolean(props.src) && !failed.value)

/*
 * On a server-rendered page the picture may fail before hydration attaches `@error`, and that
 * event is never sent again. One already settled with no pixels at mount is one that failed.
 */
const imageEl = useTemplateRef<HTMLImageElement>('image')
onMounted(() => {
  const img = imageEl.value
  if (img?.complete && img.naturalWidth === 0) failed.value = true
})
</script>

<template>
  <img
    v-if="showImage"
    ref="image"
    loading="lazy"
    v-bind="$attrs"
    class="v-image"
    :data-fit="fit"
    :data-ratio="ratio !== undefined ? '' : undefined"
    :style="{ aspectRatio: ratio }"
    :alt="alt"
    :src="src"
    @error="failed = true"
  />
  <div
    v-else
    class="v-image v-image-fallback"
    :class="rootClass"
    :style="[{ aspectRatio: ratio }, rootStyle]"
    :role="!$slots.fallback && alt ? 'img' : undefined"
    :aria-label="!$slots.fallback && alt ? alt : undefined"
  >
    <slot name="fallback"><VIcon :name="imageIcon" /></slot>
  </div>
</template>

<style>
@layer vectis.components {
  .v-image {
    display: block;
    max-inline-size: 100%;
    block-size: auto;
  }

  .v-image[data-ratio] {
    inline-size: 100%;
  }

  .v-image[data-fit='cover'] {
    object-fit: cover;
  }

  .v-image[data-fit='contain'] {
    object-fit: contain;
  }

  .v-image-fallback {
    --vectis-icon-size: var(--vectis-control-size-image-icon);

    display: grid;
    place-content: center;
    justify-items: center;
    box-sizing: border-box;
    padding: var(--vectis-space-4);
    background: var(--vectis-color-surface-muted);
    color: var(--vectis-color-text-muted);
    font-family: var(--vectis-text-family);
    font-size: var(--vectis-text-body-sm-size);
    font-weight: var(--vectis-text-body-sm-weight);
    line-height: var(--vectis-text-body-sm-leading);
    text-align: center;
  }

  /* Without a fill, an outline keeps the room of the picture visible. */
  @media (forced-colors: active) {
    .v-image-fallback {
      outline: 1px solid CanvasText;
      outline-offset: -1px;
    }
  }
}
</style>
