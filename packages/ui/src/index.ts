/**
 * Public export order aids reading; component CSS must remain independent of the consumer's
 * module ordering.
 */
import './styles/index.css'

// First because this is configuration for the whole DS, not for a component. `fr` is opt-in:
// not importing it is enough to prune it from the bundle.
export { setLocale, registerMessages } from './i18n/state'
export { en } from './i18n/en'
export { fr } from './i18n/fr'
export type {
  ItemValue,
  ListboxGroup,
  ListboxItem,
  ListboxOption,
  ListboxSeparator,
  ListboxOptionSlotProps,
  ListboxChipSlotProps,
  ListboxOverflowSlotProps,
} from './types'
export type { Messages, MessagesInput } from './i18n/types'

export { default as VIcon } from './components/VIcon/VIcon.vue'
export {
  setIconResolver,
  ligatureIconResolver,
  classIconResolver,
  componentIconResolver,
} from './components/VIcon/resolver'
export type { IconResolver, IconAliases } from './components/VIcon/resolver'
export type { BuiltinIcon, IconContext, IconRender, IconSource } from './components/VIcon/types'
// The icons THEMSELVES are not re-exported here: they live behind 'vectis-ui/icons'
// so that importing the barrel never drags all 34 drawings into a consumer's bundle.
export type { IconName } from './components/VIcon/icons/names'
export { default as VTypography } from './components/VTypography/VTypography.vue'
export type { TypographyTone, TypographyVariant } from './components/VTypography/VTypography.vue'
export { default as VPopover } from './components/VPopover/VPopover.vue'
export type {
  PopoverMode,
  PopoverPlacement,
  PopoverTriggerProps,
} from './components/VPopover/VPopover.vue'
export { default as VSeparator } from './components/VSeparator/VSeparator.vue'
export type {
  SeparatorContentPosition,
  SeparatorOrientation,
  SeparatorSize,
  SeparatorVariant,
} from './components/VSeparator/VSeparator.vue'
export { default as VResizable } from './components/VResizable/VResizable.vue'
export type { ResizableLength, ResizableOrientation } from './components/VResizable/VResizable.vue'
export { default as VResizablePanel } from './components/VResizable/VResizablePanel.vue'
export { default as VButton } from './components/VButton/VButton.vue'
export type { ButtonSize, ButtonTone, ButtonVariant } from './components/VButton/VButton.vue'
export { default as VIconButton } from './components/VIconButton/VIconButton.vue'
export type { IconButtonShape } from './components/VIconButton/VIconButton.vue'
export { default as VCopyButton } from './components/VCopyButton/VCopyButton.vue'
export { default as VButtonGroup } from './components/VButton/VButtonGroup.vue'
export type { ButtonGroupOrientation } from './components/VButton/VButtonGroup.vue'
export { default as VSplitButton } from './components/VSplitButton/VSplitButton.vue'
export { default as VPagination } from './components/VPagination/VPagination.vue'
export type {
  PaginationItemVariant,
  PaginationSelectedVariant,
  PaginationTone,
  PaginationSize,
  PaginationAlign,
  PaginationControls,
  PaginationMatcher,
} from './components/VPagination/VPagination.vue'
export { default as VTabs } from './components/VTabs/VTabs.vue'
export type {
  TabsActivation,
  TabsAlign,
  TabsOrientation,
  TabsSize,
  TabsTone,
  TabsVariant,
} from './components/VTabs/VTabs.vue'
export { default as VTab } from './components/VTabs/VTab.vue'
export { default as VTabPanel } from './components/VTabs/VTabPanel.vue'
export { default as VStepper } from './components/VStepper/VStepper.vue'
export { default as VTreeView } from './components/VTreeView/VTreeView.vue'
export type {
  TreeItem,
  TreeItemSlotProps,
  TreeSelectionMode,
  TreeViewModelValue,
  TreeViewSize,
} from './components/VTreeView/VTreeView.vue'
export type {
  StepperIndicatorSlotProps,
  StepperOrientation,
  StepperStep,
  StepperStepState,
  StepperTextPosition,
} from './components/VStepper/VStepper.vue'
export { default as VToggle } from './components/VToggle/VToggle.vue'
export type {
  ToggleModelValue,
  ToggleOrientation,
  ToggleSelectedVariant,
  ToggleSize,
  ToggleTone,
  ToggleValue,
  ToggleItemVariant,
} from './components/VToggle/VToggle.vue'
export { default as VToggleItem } from './components/VToggle/VToggleItem.vue'
export { default as VInput } from './components/VInput/VInput.vue'
export type { InputControlProps, InputSize, InputType } from './components/VInput/VInput.vue'
export { default as VInputGroup } from './components/VInput/VInputGroup.vue'
export type { InputGroupSize } from './components/VInput/VInputGroup.vue'
export { default as VNumberInput } from './components/VNumberInput/VNumberInput.vue'
export type { NumberInputControls } from './components/VNumberInput/VNumberInput.vue'
export { default as VField } from './components/VField/VField.vue'
export type { FieldControlProps, FieldLabelPosition } from './components/VField/VField.vue'
export { default as VFieldset } from './components/VFieldset/VFieldset.vue'
export type { FieldsetOrientation } from './components/VFieldset/VFieldset.vue'
export { default as VTextarea } from './components/VTextarea/VTextarea.vue'
export type { TextareaSize } from './components/VTextarea/VTextarea.vue'
export { default as VCheckbox } from './components/VCheckbox/VCheckbox.vue'
export type { CheckboxLabelPosition } from './components/VCheckbox/VCheckbox.vue'
export { default as VRadio } from './components/VRadio/VRadio.vue'
export type { RadioLabelPosition } from './components/VRadio/VRadio.vue'
export { default as VSwitch } from './components/VSwitch/VSwitch.vue'
export type { SwitchLabelPosition } from './components/VSwitch/VSwitch.vue'
export { default as VTooltip } from './components/VTooltip/VTooltip.vue'
export type { TooltipPlacement, TooltipTriggerProps } from './components/VTooltip/VTooltip.vue'
export { default as VHoverCard } from './components/VHoverCard/VHoverCard.vue'
export type {
  HoverCardPlacement,
  HoverCardTriggerProps,
} from './components/VHoverCard/VHoverCard.vue'
export { default as VMenu } from './components/VMenu/VMenu.vue'
export type { MenuTriggerProps } from './components/VMenu/VMenu.vue'
export type { MenuPlacement, MenuSize } from './components/VMenu/context'
export { default as VMenuItem } from './components/VMenu/VMenuItem.vue'
export type { MenuItemTone } from './components/VMenu/VMenuItem.vue'
export { default as VMenuGroup } from './components/VMenu/VMenuGroup.vue'
export { default as VMenuSeparator } from './components/VMenu/VMenuSeparator.vue'
export { default as VContextMenu } from './components/VContextMenu/VContextMenu.vue'
export { default as VAccordion } from './components/VAccordion/VAccordion.vue'
export type { AccordionVariant } from './components/VAccordion/VAccordion.vue'
export { default as VAccordionItem } from './components/VAccordion/VAccordionItem.vue'
export { default as VToaster } from './components/VToast/VToaster.vue'
export { toast, dismissToast } from './components/VToast/state'
export type {
  ToastOptions,
  ToastTone,
  ToastVariant,
  ToastPlacement,
} from './components/VToast/state'
export { default as VSnackbar } from './components/VSnackbar/VSnackbar.vue'
export { snackbar, dismissSnackbar } from './components/VSnackbar/state'
export type { SnackbarOptions, SnackbarTone, SnackbarPlacement } from './components/VSnackbar/state'
export { default as VAlert } from './components/VAlert/VAlert.vue'
export type { AlertTone, AlertVariant } from './components/VAlert/VAlert.vue'
export { default as VCard } from './components/VCard/VCard.vue'
export type {
  CardHeadingLevel,
  CardOrientation,
  CardSize,
  CardVariant,
} from './components/VCard/VCard.vue'
export { default as VEmptyState } from './components/VEmptyState/VEmptyState.vue'
export type {
  EmptyStateHeadingLevel,
  EmptyStateSize,
} from './components/VEmptyState/VEmptyState.vue'
export { default as VTimeline } from './components/VTimeline/VTimeline.vue'
export type {
  TimelineLayout,
  TimelineOrientation,
  TimelineSize,
} from './components/VTimeline/VTimeline.vue'
export type { TimelineHeadingLevel } from './components/VTimeline/context'
export { default as VTimelineItem } from './components/VTimeline/VTimelineItem.vue'
export type { TimelineItemTone } from './components/VTimeline/VTimelineItem.vue'
export { default as VBadge } from './components/VBadge/VBadge.vue'
export type { BadgeVariant, BadgeTone, BadgeOverlayPosition } from './components/VBadge/VBadge.vue'
export { default as VAvatar } from './components/VAvatar/VAvatar.vue'
export type { AvatarSize } from './components/VAvatar/VAvatar.vue'
export { default as VAvatarGroup } from './components/VAvatar/VAvatarGroup.vue'
export type { AvatarGroupOverflowSlotProps } from './components/VAvatar/VAvatarGroup.vue'
export { default as VImage } from './components/VImage/VImage.vue'
export type { ImageFit } from './components/VImage/VImage.vue'
export { default as VSpinner } from './components/VSpinner/VSpinner.vue'
export { default as VSkeletonLoader } from './components/VSkeletonLoader/VSkeletonLoader.vue'
export type {
  SkeletonLoaderShape,
  SkeletonLoaderAnimation,
  SkeletonLoaderSize,
} from './components/VSkeletonLoader/VSkeletonLoader.vue'
export { default as VCombobox } from './components/VCombobox/VCombobox.vue'
export type {
  ComboboxOption,
  ComboboxGroup,
  ComboboxSeparator,
  ComboboxItem,
  ComboboxFilter,
  ComboboxSize,
  ComboboxPlacement,
  ComboboxDisplay,
  ComboboxOptionSlotProps,
  ComboboxChipSlotProps,
  ComboboxOverflowSlotProps,
  ComboboxEmptySlotProps,
} from './components/VCombobox/VCombobox.vue'
export { default as VSelect } from './components/VSelect/VSelect.vue'
export type {
  SelectOption,
  SelectGroup,
  SelectSeparator,
  SelectItem,
  SelectSize,
  SelectPlacement,
  SelectDisplay,
  SelectOptionSlotProps,
  SelectChipSlotProps,
  SelectOverflowSlotProps,
} from './components/VSelect/VSelect.vue'
export { default as VLink } from './components/VLink/VLink.vue'
export type { LinkTone, LinkUnderline } from './components/VLink/VLink.vue'
export { default as VBreadcrumb } from './components/VBreadcrumb/VBreadcrumb.vue'
export type { BreadcrumbItem } from './components/VBreadcrumb/VBreadcrumb.vue'
export { default as VSideNavigation } from './components/VSideNavigation/VSideNavigation.vue'
export type { SideNavigationSize } from './components/VSideNavigation/VSideNavigation.vue'
export { default as VSideNavigationItem } from './components/VSideNavigation/VSideNavigationItem.vue'
export { default as VSideNavigationGroup } from './components/VSideNavigation/VSideNavigationGroup.vue'
export { default as VSideNavigationSeparator } from './components/VSideNavigation/VSideNavigationSeparator.vue'
export { default as VChip } from './components/VChip/VChip.vue'
export type { ChipVariant, ChipTone, ChipShape, ChipSize } from './components/VChip/VChip.vue'
export { default as VHotkeys } from './components/VHotkeys/VHotkeys.vue'
export type { HotkeysVariant, HotkeysSize } from './components/VHotkeys/VHotkeys.vue'
export type { HotkeysPlatform } from './components/VHotkeys/platform'
export { default as VDataTable } from './components/VDataTable/VDataTable.vue'
export type {
  DataTableColumn,
  DataTableColumnAlign,
  DataTableCellSlotProps,
  DataTableHeadSlotProps,
  DataTableEmptySlotProps,
  DataTableRange,
  DataTableSort,
  DataTableSortDirection,
  DataTableRowId,
  DataTableParams,
  DataTableProps,
  DataTableVariant,
} from './components/VDataTable/VDataTable.vue'
export { default as VVirtualList } from './components/VVirtualList/VVirtualList.vue'
export type {
  VirtualListAlign,
  VirtualListItemSlotProps,
  VirtualListProps,
} from './components/VVirtualList/VVirtualList.vue'
export { default as VInputOTP } from './components/VInputOTP/VInputOTP.vue'
export type { InputOTPSize, InputOTPFormat } from './components/VInputOTP/VInputOTP.vue'
export { default as VMeter } from './components/VMeter/VMeter.vue'
export type {
  MeterTone,
  MeterSize,
  MeterValuePosition,
  MeterOrientation,
} from './components/VMeter/VMeter.vue'
export { default as VMeterGroup } from './components/VMeterGroup/VMeterGroup.vue'
export type {
  MeterGroupTone,
  MeterGroupSize,
  MeterGroupOrientation,
  MeterGroupItem,
  MeterGroupItemSlotProps,
  MeterGroupValueSlotProps,
} from './components/VMeterGroup/VMeterGroup.vue'
export { default as VProgressCircular } from './components/VProgressCircular/VProgressCircular.vue'
export type {
  ProgressCircularTone,
  ProgressCircularShape,
  ProgressCircularSlotProps,
} from './components/VProgressCircular/VProgressCircular.vue'
export { default as VProgressLinear } from './components/VProgressLinear/VProgressLinear.vue'
export type {
  ProgressLinearTone,
  ProgressLinearShape,
  ProgressLinearSize,
  ProgressLinearValuePosition,
  ProgressLinearOrientation,
  ProgressLinearSlotProps,
} from './components/VProgressLinear/VProgressLinear.vue'
export { default as VRating } from './components/VRating/VRating.vue'
export type { RatingSize, RatingTone } from './components/VRating/VRating.vue'
export { default as VSlider } from './components/VSlider/VSlider.vue'
export type {
  SliderInputs,
  SliderLabel,
  SliderOrientation,
  SliderSize,
  SliderValue,
} from './components/VSlider/VSlider.vue'
export { default as VDialog } from './components/VDialog/VDialog.vue'
export type {
  DialogDividers,
  DialogRole,
  DialogTriggerProps,
} from './components/VDialog/VDialog.vue'
export { default as VDialogAlert } from './components/VDialog/VDialogAlert.vue'
export { default as VDrawer } from './components/VDrawer/VDrawer.vue'
export type { DrawerDividers, DrawerSide, DrawerSize } from './components/VDrawer/VDrawer.vue'
export { default as VCommandPalette } from './components/VCommandPalette/VCommandPalette.vue'
export type {
  CommandPaletteCommand,
  CommandPaletteEmptySlotProps,
  CommandPaletteFilter,
  CommandPaletteGroup,
  CommandPaletteItem,
  CommandPaletteItemSlotProps,
  CommandPaletteSeparator,
  CommandPaletteTriggerProps,
} from './components/VCommandPalette/VCommandPalette.vue'
export { default as VDatePicker } from './components/VDatePicker/VDatePicker.vue'
export type {
  DatePickerSelection,
  DatePickerValue,
  DatePickerRange,
  DatePickerEvent,
  DatePickerMatcher,
  DatePickerDaySlotProps,
} from './components/VDatePicker/VDatePicker.vue'
export { default as VDateInput } from './components/VDateInput/VDateInput.vue'
export type {
  DateInputMode,
  DateInputSize,
  DateInputPlacement,
  DateInputFooterSlotProps,
} from './components/VDateInput/VDateInput.vue'
export { default as VTimePicker } from './components/VTimePicker/VTimePicker.vue'
export type { TimePickerFormat } from './components/VTimePicker/VTimePicker.vue'
/* The type of `allowedHours` and `allowedMinutes`, which both time components take. It is
   declared beside the rules that read it rather than in the SFC, VTimePicker owning both. */
export type { TimePickerAllowed } from './components/VTimePicker/limits'
export { default as VTimeInput } from './components/VTimeInput/VTimeInput.vue'
export type {
  TimeInputMode,
  TimeInputSize,
  TimeInputPlacement,
  TimeInputFooterSlotProps,
} from './components/VTimeInput/VTimeInput.vue'
export { default as VColorPicker } from './components/VColorPicker/VColorPicker.vue'
export type { ColorFormat, ColorSwatch } from './components/VColorPicker/VColorPicker.vue'
export { default as VColorInput } from './components/VColorInput/VColorInput.vue'
export type { ColorInputSize, ColorInputPlacement } from './components/VColorInput/VColorInput.vue'
export { default as VCalendar } from './components/VCalendar/VCalendar.vue'
export type {
  CalendarCell,
  CalendarEvent,
  CalendarEventId,
  CalendarEventLayout,
  CalendarEventSlotProps,
  CalendarEventTimes,
  CalendarFormat,
  CalendarVariant,
  CalendarView,
} from './components/VCalendar/types'
export { default as VFileInput } from './components/VFileInput/VFileInput.vue'
export type {
  FileInputDisplay,
  FileInputSize,
  FileInputChipSlotProps,
  FileInputCounterSlotProps,
} from './components/VFileInput/VFileInput.vue'
/*
 * What `@reject` carries, on VFileInput as on VFilePicker. The two screen a batch through the
 * same rule, so the type is declared beside that rule rather than copied into each of them; the
 * `TimePickerAllowed` arrangement, and what lets one handler serve both.
 */
export type { FileRejectReason, FileRejection } from './utils/file'
export { default as VFilePicker } from './components/VFilePicker/VFilePicker.vue'
export type {
  FilePickerBrowseSlotProps,
  FilePickerPreview,
  FilePickerRemoveSlotProps,
  FilePickerRow,
} from './components/VFilePicker/VFilePicker.vue'
export type { FilePickerKind } from './components/VFilePicker/fileKind'
export { default as VCarousel } from './components/VCarousel/VCarousel.vue'
export type {
  CarouselControls,
  CarouselControlsSlotProps,
  CarouselControlsVisibility,
  CarouselIndicatorSlotProps,
  CarouselIndicatorsSlotProps,
  CarouselEffect,
  CarouselIndicators,
  CarouselOrientation,
} from './components/VCarousel/VCarousel.vue'
export { default as VCarouselItem } from './components/VCarousel/VCarouselItem.vue'
