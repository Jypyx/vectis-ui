<script setup lang="ts">
import api from '~/content/api/image'
import ImageBasic from '~/examples/image/Basic.vue'
import imageBasicSource from '~/examples/image/Basic.vue?raw'
import ImageFallback from '~/examples/image/Fallback.vue'
import imageFallbackSource from '~/examples/image/Fallback.vue?raw'
import ImageFit from '~/examples/image/Fit.vue'
import imageFitSource from '~/examples/image/Fit.vue?raw'

definePageMeta({ layout: 'docs' })

const { t } = useI18n()
useDocsHead('image')
</script>

<template>
  <h1>{{ t('image.title') }}</h1>
  <DocsProse class="vd-lead" keypath="image.lead" />

  <h2 id="usage">{{ t('common.usage') }}</h2>
  <DocsExample :source="imageBasicSource" stack>
    <ImageBasic />
  </DocsExample>

  <h2 id="examples">{{ t('common.examples') }}</h2>

  <h3 id="fit">{{ t('image.examples.fit.title') }}</h3>
  <DocsProse keypath="image.examples.fit.text" />
  <DocsExample :source="imageFitSource" stack>
    <ImageFit />
  </DocsExample>

  <h3 id="fallback">{{ t('image.examples.fallback.title') }}</h3>
  <DocsProse keypath="image.examples.fallback.text" />
  <DocsExample :source="imageFallbackSource" stack>
    <ImageFallback />
  </DocsExample>

  <DocsApi page="image" :api="api" />
</template>
