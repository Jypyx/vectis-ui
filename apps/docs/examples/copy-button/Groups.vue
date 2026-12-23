<script setup lang="ts">
import { VCopyButton, VInput, VInputGroup } from 'vectis-ui'

const URL = 'https://example.com/invite/7dc42'
</script>

<template>
  <VInputGroup label="Invitation link" class="field">
    <VInput :model-value="URL" readonly aria-label="Link" />
    <VCopyButton :value="URL" label="Copy the invitation link" variant="outline" />
  </VInputGroup>
</template>

<style scoped>
.field {
  inline-size: 22rem;
  max-inline-size: 100%;
}
</style>
