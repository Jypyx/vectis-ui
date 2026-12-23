import type { Messages } from '../types'

export const common: Messages['common'] = {
  loading: 'Loading…',
  clear: 'Clear',
  close: 'Close',
  dismiss: 'Remove',
  remove: (name) => `Remove ${name}`,
  cancel: 'Cancel',
  confirm: 'OK',
}
