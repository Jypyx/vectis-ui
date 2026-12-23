import type { Messages } from '../types'

export const field: Messages['field'] = {
  limitExceeded: (max) => `Exceeds the limit of ${max} characters`,
}
