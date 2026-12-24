<script setup lang="ts">
import { ref } from 'vue'
import { VButton, VDrawer, VTypography } from 'vectis-ui'
import type { DrawerDividers } from 'vectis-ui'

const EXAMPLES: { name: string; dividers: DrawerDividers; entries: number }[] = [
  { name: 'Auto, short content', dividers: 'auto', entries: 2 },
  { name: 'Auto, long content', dividers: 'auto', entries: 30 },
  { name: 'Always', dividers: 'always', entries: 2 },
  { name: 'None', dividers: 'none', entries: 30 },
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

  <VDrawer
    v-for="{ name, dividers, entries } in EXAMPLES"
    :key="name"
    :dividers="dividers"
    :open="opened === name"
    :title="name"
    @update:open="(value) => !value && (opened = null)"
  >
    <div class="entries">
      <VTypography v-for="n in entries" :key="n">
        Order {{ 1000 + n }} was packed and handed to the carrier.
      </VTypography>
    </div>
    <template #footer>
      <VButton @click="opened = null">Done</VButton>
    </template>
  </VDrawer>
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
