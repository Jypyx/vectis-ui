<script setup lang="ts">
import { VImage } from 'vectis-ui'

import coast from './coast.svg'
</script>

<template>
  <div class="row">
    <VImage :src="coast" alt="A sandy beach, cropped to a square" ratio="1" />
    <VImage :src="coast" alt="A sandy beach, whole" ratio="1" fit="contain" />
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 12rem));
  gap: var(--vectis-space-4);
}
</style>
