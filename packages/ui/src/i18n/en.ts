/**
 * The whole English dictionary, for a consumer reading it. A component imports its own sections
 * from `./en/` instead, so that an application only carries the words it can show. Labels are also
 * used by tests and play-function queries; update those contracts when changing wording.
 */

import { breadcrumb } from './en/breadcrumb'
import { calendar } from './en/calendar'
import { carousel } from './en/carousel'
import { colorInput } from './en/colorInput'
import { colorPicker } from './en/colorPicker'
import { combobox } from './en/combobox'
import { commandPalette } from './en/commandPalette'
import { common } from './en/common'
import { copyButton } from './en/copyButton'
import { dataTable } from './en/dataTable'
import { dateInput } from './en/dateInput'
import { datePicker } from './en/datePicker'
import { field } from './en/field'
import { fileInput } from './en/fileInput'
import { filePicker } from './en/filePicker'
import { hotkeys } from './en/hotkeys'
import { inputOTP } from './en/inputOTP'
import { link } from './en/link'
import { meter } from './en/meter'
import { meterGroup } from './en/meterGroup'
import { numberInput } from './en/numberInput'
import { pagination } from './en/pagination'
import { progress } from './en/progress'
import { rating } from './en/rating'
import { resizable } from './en/resizable'
import { select } from './en/select'
import { sideNavigation } from './en/sideNavigation'
import { slider } from './en/slider'
import { snackbar } from './en/snackbar'
import { splitButton } from './en/splitButton'
import { stepper } from './en/stepper'
import { tabs } from './en/tabs'
import { timeInput } from './en/timeInput'
import { timePicker } from './en/timePicker'
import { toaster } from './en/toaster'
import { treeView } from './en/treeView'
import type { Messages } from './types'

export const en: Messages = {
  common,
  pagination,
  tabs,
  breadcrumb,
  copyButton,
  sideNavigation,
  link,
  combobox,
  select,
  commandPalette,
  dataTable,
  toaster,
  snackbar,
  inputOTP,
  slider,
  field,
  progress,
  meter,
  meterGroup,
  hotkeys,
  colorPicker,
  colorInput,
  datePicker,
  dateInput,
  numberInput,
  splitButton,
  rating,
  resizable,
  stepper,
  treeView,
  timePicker,
  timeInput,
  fileInput,
  filePicker,
  carousel,
  calendar,
}
