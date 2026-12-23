import type { Messages } from '../types'

export const slider: Messages['slider'] = {
  value: 'Value',
  start: 'Start',
  end: 'End',
  rangeStart: (label) => `${label} (start)`,
  rangeEnd: (label) => `${label} (end)`,
}
