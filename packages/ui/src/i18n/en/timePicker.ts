import type { Messages } from '../types'

export const timePicker: Messages['timePicker'] = {
  label: 'Time picker',
  meridiem: 'AM or PM',
  am: 'AM',
  pm: 'PM',
  selectHour: 'Select hour',
  selectMinutes: 'Select minutes',
  choosingHour: 'Selecting the hour',
  choosingMinutes: 'Selecting the minutes',
  hour: 'Hour',
  minutes: 'Minutes',
  hourValue: (hour) => `${hour} o'clock`,
  minutesValue: (minute) => (minute === 1 ? '1 minute' : `${minute} minutes`),
}
