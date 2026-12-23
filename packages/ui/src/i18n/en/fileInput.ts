import type { Messages } from '../types'

export const fileInput: Messages['fileInput'] = {
  openPicker: 'Choose files',
  clear: 'Clear files',
  files: (count) => `${count} file${count === 1 ? '' : 's'}`,
  placeholder: 'No file selected',
}
