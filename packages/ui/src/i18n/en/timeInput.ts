import type { Messages } from '../types'

export const timeInput: Messages['timeInput'] = {
  clear: 'Clear time',
  openPicker: 'Open time picker',
  pickerLabel: 'Choose a time',
  meridiemValue: (value) => `AM or PM: ${value}`,
  maskPlaceholder: 'hh:mm',
  unavailable: 'This time is not available.',
}
