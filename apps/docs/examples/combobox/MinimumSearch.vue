<script setup lang="ts">
import { ref } from 'vue'
import { VCombobox, type ComboboxOption } from 'vectis-ui'
import { search } from 'vectis-ui/icons'

const CITIES: ComboboxOption[] = [
  { value: 'bordeaux', label: 'Bordeaux' },
  { value: 'lille', label: 'Lille' },
  { value: 'limoges', label: 'Limoges' },
  { value: 'lyon', label: 'Lyon' },
  { value: 'marseille', label: 'Marseille' },
  { value: 'montpellier', label: 'Montpellier' },
  { value: 'nantes', label: 'Nantes' },
  { value: 'paris', label: 'Paris' },
  { value: 'strasbourg', label: 'Strasbourg' },
  { value: 'toulouse', label: 'Toulouse' },
]

function fetchCities(query: string): Promise<ComboboxOption[]> {
  const found = CITIES.filter((city) => city.label.toLowerCase().includes(query.toLowerCase()))
  return new Promise((resolve) => setTimeout(() => resolve(found), 400))
}

const city = ref('')
const options = ref<ComboboxOption[]>([])
const loading = ref(false)

/* Ignore stale responses when a newer query has started. */
let latest = 0

async function onSearch(query: string) {
  const current = ++latest
  loading.value = true
  const found = await fetchCities(query)
  if (current !== latest) return
  options.value = found
  loading.value = false
}
</script>

<template>
  <div class="column">
    <VCombobox
      v-model="city"
      :options="options"
      :loading="loading"
      :filter="false"
      :min-search-length="2"
      label="City"
      hint="Type at least 2 characters"
      placeholder="Search for a city"
      empty-text="No city matches"
      :icon-start="search"
      clearable
      @search="onSearch"
    />
  </div>
</template>

<style scoped>
.column {
  max-inline-size: 26rem;
}
</style>
