import type { Messages } from '../types'

export const colorPicker: Messages['colorPicker'] = {
  label: 'Colour picker',
  saturation: 'Saturation',
  brightness: 'Brightness',
  areaValue: (saturation, brightness) => `Saturation ${saturation}, brightness ${brightness}`,
  hue: 'Hue',
  alpha: 'Opacity',
  value: 'Colour value',
  format: 'Colour format',
  eyeDropper: 'Pick a colour from the screen',
  swatches: 'Preset colours',
}
