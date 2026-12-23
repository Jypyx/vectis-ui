import type { Messages } from '../types'

export const hotkeys: Messages['hotkeys'] = {
  command: 'Command',
  ctrl: 'Ctrl',
  alt: 'Alt',
  shift: 'Shift',
  windows: 'Win',
  super: 'Super',
  enter: 'Enter',
  escape: 'Esc',
  space: 'Space',
  backspace: 'Backspace',
  delete: 'Del',
  tab: 'Tab',
  up: 'Up arrow',
  down: 'Down arrow',
  left: 'Left arrow',
  right: 'Right arrow',
  label: (keys) => `Keyboard shortcut: ${keys}`,
}
