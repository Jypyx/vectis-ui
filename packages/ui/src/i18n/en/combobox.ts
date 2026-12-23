import type { Messages } from '../types'

export const combobox: Messages['combobox'] = {
  empty: 'No results',
  clear: 'Clear selection',
  create: (query) => `Create "${query}"`,
}
