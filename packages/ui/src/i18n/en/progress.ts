import type { Messages } from '../types'

export const progress: Messages['progress'] = {
  percent: (percent) => `${percent}%`,
  label: 'Progress',
}
