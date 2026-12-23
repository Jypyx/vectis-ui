<script setup lang="ts">
import { snackbar, VCopyButton } from 'vectis-ui'
</script>

<template>
  <VCopyButton
    value="INV-2026-0042"
    label="Copy the invoice number"
    variant="outline"
    @copy="(value) => snackbar({ message: `${value} copied` })"
    @error="snackbar({ message: 'Your browser blocked the copy.', tone: 'danger' })"
  />
</template>
