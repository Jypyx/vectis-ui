import type { Messages } from '../types'

export const treeView: Messages['treeView'] = {
  label: 'Tree',
  loadFailed: 'Could not load',
  loadError: (label) => `Could not load the contents of ${label}`,
}
