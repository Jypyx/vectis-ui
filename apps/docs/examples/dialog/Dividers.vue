<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VDialog, VTypography } from 'vectis-ui'
import type { DialogDividers } from 'vectis-ui'

const EXAMPLES: { name: string; dividers: DialogDividers; entries: number }[] = [
  { name: 'Auto, long content', dividers: 'auto', entries: 30 },
  { name: 'Always', dividers: 'always', entries: 2 },
  { name: 'None, short confirmation', dividers: 'none', entries: 1 },
]

const opened = ref<string | null>(null)
</script>

<template>
  <div class="row">
    <VButton
      v-for="{ name } in EXAMPLES"
      :key="name"
      variant="outline"
      tone="neutral"
      @click="opened = name"
    >
      {{ name }}
    </VButton>
  </div>

  <VDialog
    v-for="{ name, dividers, entries } in EXAMPLES"
    :key="name"
    :dividers="dividers"
    :open="opened === name"
    title="Confirm the shipment"
    @update:open="(value) => !value && (opened = null)"
  >
    <div class="entries">
      <VTypography v-for="n in entries" :key="n">
        Order {{ 1000 + n }} will be handed to the carrier today.
      </VTypography>
    </div>
    <template #footer>
      <VButton variant="ghost" tone="neutral" @click="opened = null">Cancel</VButton>
      <VButton @click="opened = null">Confirm</VButton>
    </template>
  </VDialog>
</template>

<style scoped>
.row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--vectis-space-2);
}

.entries {
  display: flex;
  flex-direction: column;
  gap: var(--vectis-space-3);
}
</style>
