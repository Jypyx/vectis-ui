<script setup lang="ts">
import { VImage } from 'vectis-ui'

import coast from './coast.svg'
</script>

<template>
  <VImage class="photo" :src="coast" alt="A sandy beach" ratio="16 / 9" />
</template>

<style scoped>
.photo {
  max-inline-size: 26rem;
}
</style>
