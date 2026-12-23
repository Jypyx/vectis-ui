<script setup lang="ts">
import { VImage } from 'vectis-ui'

// An address that loads no picture.
const BROKEN = 'data:image/png,'
</script>

<template>
  <div class="row">
    <VImage :src="BROKEN" alt="A sandy beach" ratio="16 / 9" />
    <VImage :src="BROKEN" alt="A sandy beach" ratio="16 / 9">
      <template #fallback>Picture unavailable</template>
    </VImage>
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 16rem));
  gap: var(--vectis-space-4);
}
</style>
