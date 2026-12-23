import type { Messages } from '../types'

export const rating: Messages['rating'] = {
  label: 'Rating',
  empty: 'No rating',
  value: (value, max) => `${value} out of ${max}`,
}
