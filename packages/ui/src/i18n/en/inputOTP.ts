import type { Messages } from '../types'

export const inputOTP: Messages['inputOTP'] = {
  label: 'Verification code',
  slot: (index, total) => `Character ${index} of ${total}`,
}
