# Changelog

Notable changes to `vectis-ui`. The package follows [Semantic Versioning](https://semver.org/): while the major version is 0, a minor release may change the public API.

## [0.21.2] - 2026-12-29

No public API changes. No migration is required from 0.21.1.

### Fixed

- An option of VCombobox or VSelect takes the height of its content. In a list tall enough to scroll, options on several lines were squashed to the height of the field and overlapped.

**Full diff:** [v0.21.1...v0.21.2](https://github.com/Jypyx/vectis-ui/compare/v0.21.1...v0.21.2)

## [0.21.1] - 2026-12-29

No migration is required from 0.21.0.

### Added

- VCombobox `minSearchLength` keeps the list closed, and `search` silent, until that many characters are typed, for a field that searches online. It also removes the chevron. It defaults to `0`, which opens the list on a click as before.

**Full diff:** [v0.21.0...v0.21.1](https://github.com/Jypyx/vectis-ui/compare/v0.21.0...v0.21.1)

## [0.21.0] - 2026-12-25

### Upgrading from 0.20.x

- **VDialog and VDialogAlert no longer draw a line where content is hidden**, which they did in Chrome and Edge. `dividers="auto"` brings the lines back, in every browser, with more room around the body. The default spacing is unchanged from 640px up.
- **VDrawer lays its header and footer out as bars**: 16px above and below the header, body and footer, 24px on the sides.
- **VDialog, VDialogAlert and VCommandPalette stay in the page while they fade out**, 200ms after `open` turns false. Their slots are still rendered meanwhile: content reading data that closing resets needs a guard, such as `item?.name`. The `query` of VCommandPalette is emptied at the end of the fade.
- **VDateInput, VColorInput and VTimeInput download their picker on the first opening**, and show a spinner until it is there. A test that opens one of these fields must await its picker. The time list of VTimeInput is not concerned.
- **Times on the 24-hour clock are written on two digits**, `09:30` instead of `9:30`, in the time list of VTimeInput and in VCalendar. Searching the list for `9:30` or `930` still finds the time.
- **A date range always has a space on each side of its dash**, in VCalendar and in VDateInput: French goes from `5–11 janvier 2026` to `5 – 11 janvier 2026`.

### Added

- VCopyButton, an icon button that writes its `value` to the clipboard. It announces the copy, shows a check mark for two seconds and emits `copy`, or `error` when the browser refuses or the page is not served over HTTPS. Its announcement is the `copyButton.copied` message.
- VImage, an `<img>` that reserves its room with `ratio`, fills it according to `fit`, and shows its `#fallback` slot when the picture is missing or fails to load, including before hydration. The `ImageFit` type is exported.
- The `content_copy` built-in icon, importable from `vectis-ui/icons`.
- VDialog, VDialogAlert and VCommandPalette fade out when they close, as they fade in when they open. In Safari and Firefox the backdrop still disappears at once.
- VDialog, VDialogAlert and VDrawer take `dividers`. `auto` draws a line under the header or above the footer only while content is hidden past it, now in Safari and Firefox too; `always` keeps both lines and `none` removes them. On VDialog and VDialogAlert, `auto` and `always` also lay the header and footer out as bars, with the spacing of VDrawer. `dividers` defaults to `none` on VDialog and VDialogAlert, and to `auto` on VDrawer. The `DialogDividers` and `DrawerDividers` types are exported.
- VDialog and VDrawer carry `data-overflow-top` and `data-overflow-bottom` while content is hidden at that end.
- The `--vectis-control-size-overlay-padding-*` tokens set the spacing of VDialog and VDrawer.

### Changed

- In a viewport narrower than 640px, VDialog, VDrawer and VCommandPalette take 16px on the sides instead of 24px.
- VDialog and VDrawer keep clear of the safe areas at the top and bottom of the screen.
- VDialog and VDrawer render no header when nothing would fill it.
- A component only brings the English messages it reads, instead of the whole dictionary. Imported alone, VButton goes from 3.9 to 2.2 kB gzip and VSpinner from 2.3 to 0.6 kB.
- Without the picker it now downloads on demand, VColorInput goes from 19.7 to 9.8 kB gzip in an application, VDateInput from 15.2 to 11.6 kB and VTimeInput from 25.1 to 21.8 kB.
- The package no longer declares a Node version in `engines`, which made it refuse to install on Node 22 and 24 under `engine-strict`.

### Fixed

- The page behind an open VDialog, VDrawer or VCommandPalette no longer scrolls. The space of its scrollbar is kept, so the layout does not shift, and dimmed with the page. Meanwhile `<html>` takes an `overflow` and a `background`, which your own styles on that element override.
- A toast or a VSnackbar shown above an open modal can be focused and closed, instead of being inert and closing the modal behind it.
- VDrawer plays its exit when the model closes it, and in Safari and Firefox however it closes.
- A VDrawer reopened right after closing no longer closes again, and takes the focus back in Safari.
- The body of a VDialog or VDrawer that scrolls with nothing focusable inside can be reached by the keyboard in Safari.
- A looping VCarousel no longer rests between two slides in Firefox.
- `spread` takes effect in Safari on VSwitch, VCheckbox and VRadio.
- A `virtual` VCombobox scrolls in Safari, instead of returning to the top of its list.
- VProgressCircular shows its value in Firefox, which drew the ring full.
- Server-rendered times and date ranges hydrate without a mismatch in Firefox and Safari.

**Full diff:** [v0.20.1...v0.21.0](https://github.com/Jypyx/vectis-ui/compare/v0.20.1...v0.21.0)

## [0.20.1] - 2026-11-07

No public API changes. No migration is required from 0.20.0.

### Fixed

- A joined VButtonGroup or VToggle without `bordered` no longer notches its top and bottom borders at each joint, nor clips the corners of a selected item. The row is 1px narrower per joint, since the segments no longer overlap.

**Full diff:** [v0.20.0...v0.20.1](https://github.com/Jypyx/vectis-ui/compare/v0.20.0...v0.20.1)

## [0.20.0] - 2026-11-07

### Upgrading from 0.19.x

- **`--vectis-radius-chip` is no longer declared in `tokens.css`**, nor listed in `tokens.json`. Setting it still rounds chips; CSS that reads `var(--vectis-radius-chip)` no longer gets a value and should read `--vectis-radius-interactive` instead. An interactive radius set on a container now reaches the chips.

### Added

- `--vectis-radius-button` rounds VButton, VIconButton and VButtonGroup apart from fields, for instance as pills beside rectangular inputs. It is unset by default, and buttons fall back to `--vectis-radius-interactive`.
- VStepper's `textPosition="bottom"` centres each title and description under its circle, the steps sharing the width equally. `hideText` keeps only the circles on screen and leaves the text to assistive technology. The `StepperTextPosition` type is exported.
- VStepper draws a step's `icon` in its circle in place of the number. A step that is done or in error keeps its tick or exclamation mark.
- The theme builder sets the button and chip radii, or keeps them on the control radius.

### Changed

- Hovering a VStepper step tints its circle and turns its text to the accent, instead of filling the whole step. The current step shows no hover.
- A VBreadcrumb link turns to the accent on hover. The current page shows no hover.

### Fixed

- A VStepper title too wide for its step ends with an ellipsis instead of running under the connector. In a narrow space, steps no longer shrink into their connectors.
- VInput keeps the first row of chips in place when they wrap onto a second row.
- VDataTable's heading row has the same block padding as the rows.

**Full diff:** [v0.19.1...v0.20.0](https://github.com/Jypyx/vectis-ui/compare/v0.19.1...v0.20.0)

## [0.19.1] - 2026-11-07

No public API changes. No migration is required from 0.19.0.

### Fixed

- VCheckbox, VRadio and VSwitch keep the control on the first line of a label that wraps, instead of centring it against the whole label.
- VSwitch's track is narrower, 36px instead of 40px (`--vectis-control-size-switch-w`): two thumbs wide plus its side padding.

**Full diff:** [v0.19.0...v0.19.1](https://github.com/Jypyx/vectis-ui/compare/v0.19.0...v0.19.1)

## [0.19.0] - 2026-11-06

### Upgrading from 0.18.x

- **The reset sets the font of `body`** to `--vectis-text-family`. Text outside components, previously in the browser's serif, now follows the theme. A `body` font in your own CSS still wins.

### Added

- VBreadcrumb emits `navigate` with the item and the click, from the trail or the menu of folded segments, so a single-page application can call `preventDefault()` and hand the address to its router. A click with a modifier key emits nothing and still opens a new tab.
- A Router section for VButton, VIconButton, VSplitButton, VChip, VAvatar, VCard, VMenuItem, VSideNavigationItem and VBreadcrumb, in Storybook and on the documentation site.

### Fixed

- VIcon's `size` accepts CSS lengths such as `1.5rem`, which were ignored. Numbers and numeric strings are still read as pixels.

**Full diff:** [v0.18.0...v0.19.0](https://github.com/Jypyx/vectis-ui/compare/v0.18.0...v0.19.0)

## [0.18.0] - 2026-11-06

### Upgrading from 0.17.x

- **Nuxt needs `build: { transpile: ['vectis-ui'] }`** in `nuxt.config.ts`. Without it, the production server loads the package with Node, which cannot import the component CSS files, and every page answers 500. Vite server rendering outside Nuxt needs `ssr.noExternal: ['vectis-ui']`.
- **The reset paints `body`** with `--vectis-color-surface` and `--vectis-color-text`. A `body` background or colour in your own CSS still wins.

### Added

- `data-theme="system"` follows the `prefers-color-scheme` preference, from the first paint and without script. The theme builder's exported CSS supports it.

**Full diff:** [v0.17.2...v0.18.0](https://github.com/Jypyx/vectis-ui/compare/v0.17.2...v0.18.0)

## [0.17.2] - 2026-11-06

No public API changes. No migration is required from 0.17.1.

### Fixed

- VDateInput no longer closes its panel when a month or a year is chosen in Chromium: the calendar returns to its days, as in other browsers. The fix lies in the focus handling shared with VTimeInput, VColorInput, VSelect and VCombobox.

**Full diff:** [v0.17.1...v0.17.2](https://github.com/Jypyx/vectis-ui/compare/v0.17.1...v0.17.2)

## [0.17.1] - 2026-10-23

No public API changes. No migration is required from 0.17.0.

### Fixed

- VTabs caps the radius of its tabs at a quarter of their height, so a theme with a large interactive radius no longer turns them into arches.

**Full diff:** [v0.17.0...v0.17.1](https://github.com/Jypyx/vectis-ui/compare/v0.17.0...v0.17.1)

## [0.17.0] - 2026-10-21

### Upgrading from 0.16.x

- **`vectis-ui` requires Vue 3.5.42 or later**, the first release without an XSS in `@vue/server-renderer`.
- **VProgressLinear `thickness` is replaced by `size`** (`xs`, `sm`, `md`, `lg`, `xl`: 2, 4, 8, 12, 20px; `sm` by default), and `valuePosition` defaults to `header` instead of `center`.
- **VMeter no longer writes its value by default.** `hideValue` is removed: pass `showValue` to write it. Its text no longer shrinks at `sm`.
- **Bar tokens are renamed.** `--vectis-control-size-progress-linear-length` becomes `--vectis-control-size-bar-length`, and the `progress-linear-thickness` and `meter-thickness-*` tokens are replaced by `--vectis-control-size-bar-thickness-*`.
- **Modifier classes become data attributes.** `.v-date-picker-day--static` becomes `[data-static]`, `.v-date-picker-view--years` is read from the root's `data-view`, and `.v-dialog-edge--top|bottom` and `.v-drawer-edge--top|bottom` become `[data-edge='top']` and `[data-edge='bottom']`.

### Added

- VMeterGroup shows how a total breaks down, as the parts of one bar with a legend, horizontal or vertical.
- VMeter and VProgressLinear share `size`, `showValue` and `valuePosition` (`header`, `start`, `center`, `end`). VMeter gains `orientation`.
- VSeparator takes a `label`, an `icon` or content in its default slot, placed by `contentPosition`, and gains `variant` (solid, dashed, dotted), `size` and `color`.
- VCombobox `creatable` offers to create a value from the typed text and emits `create`.
- VSideNavigation draws guide lines beside subitems.

### Changed

- VProgressLinear and VMeter tracks use the tone's soft background.

### Fixed

- `toast()` and `snackbar()` drop the message during a server render, where it reached the next requests' pages.
- Five regular expressions no longer take quadratic time on long strings. VDataTable ran one on every sort comparison, so one hostile cell could freeze the page.
- A `url()` passed as a custom colour no longer loads a remote image.
- VDataTable centres its selection checkboxes vertically.

**Full diff:** [v0.16.0...v0.17.0](https://github.com/Jypyx/vectis-ui/compare/v0.16.0...v0.17.0)

## [0.16.0] - 2026-10-15

### Upgrading from 0.15.x

- **The `compact` prop is removed from every component.** Density is now a theme setting: set `--vectis-density-delta: var(--vectis-space-1)` on `:root` for the compact scale (20/28/36/44/52px), or on a container for one region. Every control height and the paddings of VAccordion, VTabs and VDataTable follow it. The `compact` member of the `#chip` and `#overflow` slot props of VCombobox, VSelect and VFileInput is removed too: the field sets the height of the chips it holds, custom ones included.

### Added

- The `--vectis-density-delta` token, and a Density setting in the theme builder.

**Full diff:** [v0.15.0...v0.16.0](https://github.com/Jypyx/vectis-ui/compare/v0.15.0...v0.16.0)

## [0.15.0] - 2026-10-15

### Upgrading from 0.14.x

- **`vectis-ui` declares Node 26 or later in `engines`.** Projects that build or prerender on an older Node get an engine warning on install, or an error with `engine-strict`. The browser floor does not change.

**Full diff:** [v0.14.0...v0.15.0](https://github.com/Jypyx/vectis-ui/compare/v0.14.0...v0.15.0)

## [0.14.0] - 2026-10-14

### Upgrading from 0.13.x

- **VToggle and VPagination draw their items in `outline` by default.** Pass `itemVariant="ghost"` to keep the previous look. VDataTable keeps its pagination in `ghost`.

### Changed

- VNumberInput no longer reads a letter between digits: `1o0` is rejected instead of committed as `10`. Currency, unit and percent symbols around the number are still ignored.
- `formatDisplayRange` writes plain spaces around the range dash, so a prerendered range matches the one the browser hydrates whatever the ICU version.
- A malformed locale tag (`fr_FR`) is ignored with a development warning instead of throwing a `RangeError`, and the locale in force stays.
- VCommandPalette leaves its list of keys out on touch-only devices. A custom `#footer` stays.

### Fixed

- VTimePicker draws its AM/PM toggle in `outline`, as intended.
- VVirtualList and VDataTable keep loading pages when rows are pushed into the same array.
- VHotkeys stays silent in a view kept alive by `<KeepAlive>` when `enabled` turns on while it is hidden.
- VCheckbox, VRadio and VSwitch keep the label beside the control when a grid or flex parent stretches them.
- VColorPicker caps its area radius under a pill theme, like VTextarea.

**Full diff:** [v0.13.0...v0.14.0](https://github.com/Jypyx/vectis-ui/compare/v0.13.0...v0.14.0)

## [0.13.0] - 2026-10-07

### Upgrading from 0.12.x

- **Labels, hints and errors are rendered by VField.** VInput, VTextarea, VCombobox, VDateInput, VTimeInput, VFileInput, VInputGroup, VInputOTP and VSlider compose VField, and VCheckbox, VRadio and VSwitch share its message styles. The per-control classes (`.v-input-label`, `.v-input-hint`, `.v-textarea-label`, `.v-textarea-hint`, `.v-file-input-hint`, `.v-input-group-label`, `.v-input-group-hint`, `.v-input-otp-hint`, `.v-slider-hint`, `.v-checkbox-hint`, `.v-radio-hint`, `.v-switch-hint`, `.v-choice-hint`...) are replaced by `.v-field-label`, `.v-field-hint`, `.v-field-error` and `.v-field-required`.
- **VInput and VTextarea carry their state on the field.** `data-size`, `data-compact`, `data-readonly` and the `v-control` class move from the root to `.v-input-field` and `.v-textarea-field`. VInputGroup and VInputOTP carry their group role and consumer attributes on an inner row, and VSlider its state attributes on `.v-slider-body`.
- **VFileInput `required` no longer reaches the hidden file input.** It adds the asterisk and announces the field as required; the browser no longer validates it, since its message would point at a hidden element. Check the selection before submitting.
- **VSlider, VInputOTP and VProgressLinear render `label` as visible text** above the control. Pass `hideLabel` to keep it for assistive technology only, or `aria-label` on VInputOTP for a name without visible text. VProgressLinear wraps its bar in `.v-progress-linear-field`, which takes `class` and `style`; other attributes still reach the bar.
- **The `outlined` variant is renamed `outline`** on VAccordion, VTabs and VDataTable, without an alias, and paints the page surface instead of the raised one.
- **VDataTable no longer accepts `caption` or the `#title` slot.** Use `title` and `subtitle`, or the `#header` slot. The row holding the title and the search is now `.v-data-table-header`, and `.v-data-table-toolbar` is the row of the new `#toolbar` slot. The frame moves from the root to `.v-data-table-frame`, which wraps the scroller and the footer: the header and the toolbar no longer take its gutter.
- **VTooltip `delay` is renamed `openDelay`.** The tooltip now waits `closeDelay` (100 ms by default) before closing.
- **`pickerIconLabel` is renamed `pickerLabel`** on VDateInput, VTimeInput and VFileInput. VCombobox no longer accepts `hideExpandIcon`.
- **VCombobox list classes follow the shared listbox.** `.v-combobox-option`, `-group`, `-group-label`, `-separator`, `-spacer`, `-text`, `-overflow` and `-overflow-chip` are now `.v-listbox-*`. The `Combobox*` option types remain as aliases of the new `Listbox*` types.
- **VCheckbox and VTreeView draw their box with the internal VCheckMark.** `.v-checkbox-box`, `.v-checkbox-mark`, `.v-checkbox-mark-check`, `.v-checkbox-mark-dash` and `.v-tree-check*` are replaced by `.v-check-mark`, `.v-check-mark-glyph`, `.v-check-mark-tick` and `.v-check-mark-dash`.

### Added

- **Forms:** VField and VFieldset wrap any control with a label, a hint, an error and a required marker. VSelect is a select-only combobox with groups, multiple selection, a clear button and native form participation. VNumberInput formats its value for the locale and steps it from the keyboard or its buttons. VColorPicker and VColorInput choose a colour in hex, rgb, hsl or oklch, with an optional opacity track, swatches and an eyedropper. VRating rates out of a row of icons built on native radios.
- **Feedback and content:** VAlert, VCard, VEmptyState, VMeter and VTimeline.
- **Navigation and actions:** VLink, VStepper, VTreeView, VSplitButton, VContextMenu and VCommandPalette.
- **Overlays and layout:** VDrawer, VHoverCard, VResizable with VResizablePanel, and VVirtualList for long lists rendered in a window.
- Every labelled control gains `error`, which replaces the hint and implies `invalid`, and controls built on VField gain `required`, `hideLabel` and `labelPosition`. VField gains `disabled`, a `group` mode and a `meta` slot.
- VDataTable gains `virtual` for windowed rendering, `hasMore` with a `load-more` event for infinite scroll, `subtitle`, and the `#header` and `#toolbar` slots. Its default empty state uses VEmptyState and says "No results" after a search.
- VCombobox gains `virtual`.
- VCard and VAccordion, VTabs, VDataTable and VCalendar share the `flat`, `outline`, `elevated` and `filled` variants. VCalendar gains `variant`, `outline` by default.
- VSlider gains `formatOptions` and `locale`, applied to its tooltip, number fields and `aria-valuetext`.
- The built-in icons `add`, `remove`, `colorize`, `inbox`, `search_off`, `open_in_new`, `priority_high` and `star`.
- The `--vectis-color-border-on-fill` token, and dimension tokens for the new components.
- Dictionary namespaces `link`, `select`, `commandPalette`, `meter`, `colorPicker`, `colorInput`, `numberInput`, `splitButton`, `rating`, `resizable`, `stepper` and `treeView`, and `dataTable.noResults`.

### Changed

- VButtonGroup's bordered seams follow each segment's variant, and are hidden beside a filled segment. VSplitButton, VPagination and VToggle inherit the change.
- The flat variants of VTabs, VAccordion and VDataTable keep the system radius instead of squaring their corners.
- VCombobox shows a small VEmptyState by default when it has nothing to list.

### Fixed

- VDatePicker mirrors the arrow keys in right-to-left grids.
- A selection checkbox's hidden input inside a scrolling VDataTable no longer stretches the page or scrolls it on focus.
- VHotkeys keeps its default inline padding when attached.

**Full diff:** [v0.12.0...v0.13.0](https://github.com/Jypyx/vectis-ui/compare/v0.12.0...v0.13.0)

## [0.12.0] - 2026-10-05

### Upgrading from 0.11.x

- **VDataTable no longer accepts `responsive`**, and the `DataTableResponsive` type is no longer exported. A narrow table always scrolls horizontally, the previous default. Remove `responsive="scroll"`. Tables using `responsive="stack"` now scroll instead of turning each row into a card, and cells no longer carry `data-label`.
- **VPagination no longer accepts `responsive`.** The row no longer hides pages as its container narrows: set `totalVisible` to the number of pages that fits. The `data-distance`, `data-edge` and `data-controls` attributes are removed, so styles targeting them no longer apply.

### Added

- VPagination `totalVisible` accepts `0`, which renders the controls without page numbers. When a control disables itself while focused, the focus moves to the nearest usable control.

### Changed

- VDataTable's footer pagination shows no page numbers, only the first, previous, next and last controls. Enable `showRange` to show the reader where they are.
- VDataTable's toolbar search field keeps its own width in a narrow table and wraps below the title instead of stretching to the full width.
- VPagination text controls are named by their visible text instead of a duplicate `aria-label`.

**Full diff:** [v0.11.0...v0.12.0](https://github.com/Jypyx/vectis-ui/compare/v0.11.0...v0.12.0)

## [0.11.0] - 2026-10-05

### Upgrading from 0.10.x

- **Joined button rows have no inner dividers by default.** VButtonGroup, VToggle and VPagination join their buttons without a line between them, the look `seamless` used to give. `seamless` is removed without an alias: remove it, and add `bordered` to the rows that should keep a line at every joint. Styles targeting `[data-seamless]` now apply by default. Target `[data-bordered]` for the divided rows.
- **VMenu `triggerProps` include a `style`** that sets the anchor the menu is positioned against. `v-bind="triggerProps"` on a native element, VButton or VIconButton needs no change. A custom trigger component must forward `style` to the element it renders, or the menu loses its position.

### Added

- VButtonGroup, VToggle and VPagination `bordered` draws a line at every joint. It has no effect under `detached`.
- VPagination `edgeControls` adds first and last page controls outside the previous and next ones, leading to the farthest reachable page in each direction. They follow `controls` (icon, text or both), are disabled with the previous or next control on the same side, carry `rel="first"` and `rel="last"` under `href`, and are hidden at the narrowest responsive step. `firstIcon`, `lastIcon`, `firstText` and `lastText` customise them, and the dictionary gains `pagination.first` and `pagination.last`.
- The `first_page` and `last_page` built-in icons, importable from `vectis-ui/icons`.

### Changed

- VPagination `totalVisible` accepts values below 5. With fewer than five slots, the row shows that many consecutive pages around the current one, without the first and last pages or the ellipses. `1` shows the current page alone. Values from 1 to 4 previously rendered five slots.
- VDataTable's footer pagination is detached and shows only the current page, between the first, previous, next and last controls, so its width no longer depends on the page count.

### Fixed

- VMenu panels stay attached to their trigger when a browser extension, such as a password manager, wraps `showPopover`. Submenus opened on hover or from the keyboard, and menus opened through `v-model:open` or `show()`, previously appeared in the top-left corner of the viewport.

**Full diff:** [v0.10.3...v0.11.0](https://github.com/Jypyx/vectis-ui/compare/v0.10.3...v0.11.0)

## [0.10.3] - 2026-09-29

No public API or runtime changes. No migration is required from 0.10.2.

### Changed

- Rewrote the English and French documentation for shorter, clearer component descriptions and consistent coverage of props, slots and events.
- Corrected documentation for selection models, native form validation and keyboard interaction. Simplified example comments without changing their code or styles.
- Storybook uses `vue-component-meta` to extract component API metadata.
- Upgraded the repository package manager to pnpm 12.6.0.

**Full diff:** [v0.10.2...v0.10.3](https://github.com/Jypyx/vectis-ui/compare/v0.10.2...v0.10.3)

## [0.10.2] - 2026-09-28

No public API changes. No migration is required from 0.10.1, and the minimum supported browser versions are unchanged.

### Fixed

- Wrapped controls forward attributes added after an initially empty render, including native form attributes, classes and styles.
- VInputOTP keeps keyboard focus navigation aligned with the rendered fields when its pattern changes.
- VSideNavigationItem preserves nested disclosure grouping when its children slot is added or removed dynamically.

### Changed

- Simplified component state, watchers and internal rendering across dialogs, input groups, navigation, data tables and floating panels while preserving their public contracts.
- VInputGroup no longer inspects child components to warn about missing accessible names in development. Each field still needs its own accessible name.
- The documentation outline uses native anchor navigation and CSS scroll offsets, preserving browser history, modified clicks and reduced-motion preferences.
- Removed unused documentation helpers and consolidated outline behaviour in its consuming component.

**Full diff:** [v0.10.1...v0.10.2](https://github.com/Jypyx/vectis-ui/compare/v0.10.1...v0.10.2)

## [0.10.1] - 2026-09-27

### Changed

- VCheckbox, VRadio and VSwitch set their label in the regular weight (400) instead of medium (500). The text reads as an option to choose rather than as the name of a field.

### Added

- The `choice` text role, read by VCheckbox, VRadio and VSwitch: `--vectis-text-choice-size`, `--vectis-text-choice-weight` and `--vectis-text-choice-leading`. Override `--vectis-text-choice-weight` to set the weight of their labels without changing the other components that use the `label` role.

**Full diff:** [v0.10.0...v0.10.1](https://github.com/Jypyx/vectis-ui/compare/v0.10.0...v0.10.1)

## [0.10.0] - 2026-09-27

### Upgrading from 0.9.x

- **VSlider `inputs` is now a placement**, typed `SliderInputs` (`false | 'ends' | 'top' | 'bottom'`), instead of a boolean. Replace a bare `inputs` or `:inputs="true"` with `inputs="ends"`, which draws the fields at the ends of the track as before. At runtime `true` still renders the fields at the ends and logs a development warning. The TypeScript types reject it.

### Added

- VSlider `inputs="top"` and `inputs="bottom"` give the number fields a row of their own above or below the track, each field at the edge of the value it holds. On a vertical slider they sit on its start and end sides. The fields are rendered in the order they appear on screen, so the tab order follows the layout. The `SliderInputs` type is exported.
- VCombobox `hideExpandIcon` leaves the chevron out, for a combobox used as a search field with suggestions. The list still opens on focus and the spinner still shows while loading.

### Fixed

- VInput with pinned end controls, the arrangement VCombobox and VFileInput use, reserves room for the controls actually rendered. A lone clear cross now takes the end slot.

**Full diff:** [v0.9.1...v0.10.0](https://github.com/Jypyx/vectis-ui/compare/v0.9.1...v0.10.0)

## [0.9.1] - 2026-09-27

### Added

- VPagination `href`, a function returning the address of a page. When it is set, every page and both controls render as links, so a page of results can be opened in a new tab, bookmarked or followed by a crawler. The previous and next links carry `rel="prev"` and `rel="next"`. A disabled page, or a control with no page left, becomes an inert link.
- VPagination `navigate` event, emitted with the page and the click before the model changes. A single-page application can call `preventDefault()` on the event and pass the address to its router. A click with a modifier key held is left to the browser and emits nothing.

**Full diff:** [v0.9.0...v0.9.1](https://github.com/Jypyx/vectis-ui/compare/v0.9.0...v0.9.1)

## [0.9.0] - 2026-09-25

This release improves keyboard interaction, accessibility, native form participation and SSR behaviour across the component library. It also aligns several public names. The renames below ship without compatibility aliases.

### Upgrading from 0.8.x

Renamed types fail typechecking. Renamed props can instead fall through as HTML attributes and silently stop working, so search templates and component bindings for the old names, including their kebab-case forms.

| Component or API                                                   | Before                    | After                   |
| ------------------------------------------------------------------ | ------------------------- | ----------------------- |
| VInput, VTextarea, VDateInput, VTimeInput, VFileInput, VFilePicker | `loadingLabel`            | `loadingText`           |
| VPagination                                                        | `prevLabel` / `nextLabel` | `prevText` / `nextText` |
| VTabs                                                              | `grow`                    | `fullWidth`             |
| VFilePicker                                                        | `browseLabel`             | `browseText`            |
| VSnackbar and `snackbar()` options                                 | `actionLabel`             | `actionText`            |
| Exported type                                                      | `FileKind`                | `FilePickerKind`        |
| VHotkeys `variant` and `HotkeysVariant`                            | `outlined`                | `outline`               |

Other integration changes:

- **VSlider `@input` now receives the value**, a number or a `[start, end]` pair, instead of a native DOM event. Replace handlers reading `event.target.value` with handlers accepting that value. Both thumbs emit it. In range mode, moving a thumb past its sibling now pushes the sibling instead of stopping against it.
- **VDataTable `selectRowLabel(row, index)` receives the index across all pages**, still zero-based, instead of the index within the current page. Changing `perPage` from the parent resets the page to 1. Server-side `update:params` uses the requested page and ignores equivalent parameter updates; changing the response total no longer produces another request. A custom `selectionText` is no longer called for an empty selection.
- **VSkeletonLoader CSS hooks are renamed**: `.v-skeleton` becomes `.v-skeleton-loader`, and `.v-skeleton-item` becomes `.v-skeleton-loader-item`. Update custom selectors and DOM tests that use them. Its private CSS variables and animation names also use the `skeleton-loader` prefix.
- **Chrome and Edge support starts at 134**, up from 125. Safari 26+ and Firefox 147+ remain the documented minimums. Update a custom bundler `cssTarget` accordingly.

### Added

- VPagination `selectedVariant`, VSlider `hint`, VAvatarGroup `label`, and VInput `noTyping`.
- `start` and `end` slots on VTab and VToggleItem, exported slot-prop types, and additional public focus methods and element references.
- Numeric pixel widths in `ToastOptions.width`, alongside CSS length strings.
- A tooltip maximum-width token and dedicated calendar dimension tokens. No generated public token is removed.
- A bilingual Design tokens reference in the documentation.

### Fixed

- Fields preserve consumer ARIA attributes and validation messages. VCombobox follows external values, keeps filtered results during its closing animation, and handles paging, clearing and disabled or read-only transitions consistently.
- VInputOTP participates in native forms, keeps entered codes contiguous and emits `complete` only when the value changes into a full code. File inputs synchronize their native file selection for form submission and emit `remove` when replacing a single file.
- Menus, tabs, navigation, date and time pickers improve keyboard handling and focus management. VTooltip stays available while hovered or focused and can be dismissed with Escape. VDialog includes a fallback for browsers without `closedby` support.
- Toasts and snackbars use persistent live regions, restore focus after dismissal and handle replacement timers and throwing actions. Timers and keyboard listeners respect KeepAlive deactivation.
- VCarousel handles nested slides, external model bounds, focus handoff and SSR lifecycle correctly. VDataTable sorts dates and numeric strings correctly and prevents selection of unavailable rows.
- VCalendar restores per-event hues, validates event dates, handles overnight and midnight boundaries, and stabilizes keyboard moves and drag gestures. It supports day activation and all-day keyboard moves and avoids emitting unchanged drops.
- Forced-colors rendering is improved across the library. Progress values, skeleton line counts, avatar overflow and locale overrides handle invalid or empty values more consistently.
- Published builds retain development warnings. Shared utility and stylesheet changes reduce shipped code and core CSS without changing package entrypoints.

**Full diff:** [v0.8.1...v0.9.0](https://github.com/Jypyx/vectis-ui/compare/v0.8.1...v0.9.0)

## [0.8.1] - 2026-09-16

No change to the library code. The README shown on npm is rewritten: a short introduction, a quick start, browser support, and links to the documentation at <https://vectis-ui.com>, this changelog and the license.

**Full diff:** [v0.8.0...v0.8.1](https://github.com/Jypyx/vectis-ui/compare/v0.8.0...v0.8.1)

## [0.8.0] - 2026-09-16

This release follows a consistency audit of all 66 components. The result is one vocabulary across the library: every prop union has an exported name, no boolean prop defaults to `true`, composed components declare the props, events and methods they used to leave to attribute fallthrough, and names that meant the same thing in two families now match.

Renames ship **without aliases**. Read [Upgrading](#upgrading-from-01x) before you bump.

0.1.0 (`latest`) and 0.1.1-rc.0 (`next`) contain the same library code, so everything below applies to both.

### Upgrading from 0.1.x

Renamed **types** fail `vue-tsc`. Renamed **props** usually do not: Vue passes an unknown prop through as an HTML attribute, so a template that still writes `:closable="false"` compiles, renders, and does nothing. Search your templates for every old name in the tables below. Several booleans also change polarity, so the fix is not always a find-and-replace.

These changes need attention even where the code still compiles:

- **The clear cross is opt-in on every field.** VCombobox, VDateInput, VTimeInput and VFileInput render it only when `clearable` is set, as VInput and VTextarea already did.
- **VPagination is joined by default.** `attached` (off by default) becomes `detached` (off by default), so a bare `<VPagination>` renders one segmented row. Add `detached` to keep separate pills.
- **VCalendar `creatable` defaults to `false`**, and `event-create` now carries `CalendarEventTimes` (the drawn slot) instead of a draft `CalendarEvent`. Build the event yourself from the times.
- **`mode="readonly"` is `mode="picker"`** on VDateInput and VTimeInput. The old value falls back to `input` with a development warning.
- **VSlider forwards its attributes to the range input** (the end thumb) instead of its root, `class` and `style` excepted. `name`, `id`, `required` and `aria-*` now reach a form and a `<label for>`. A `name` on a range slider warns, since two thumbs have no single value to submit.
- **VCarousel `effect="cover"` is removed.** Use `scale`.

### Breaking changes

#### Renamed props

"Inverted" means the new prop turns on what the old one turned off: `:closable="false"` becomes `hide-close`, and the old default needs no attribute at all.

| Component                  | Before                            | After                                             | Note                                           |
| -------------------------- | --------------------------------- | ------------------------------------------------- | ---------------------------------------------- |
| VAccordion                 | `exclusive`                       | `multiple`                                        | Inverted                                       |
| VAccordionItem             | `iconStart`                       | `icon`                                            |                                                |
| VBreadcrumb                | `separator`                       | `separatorIcon`                                   |                                                |
| `BreadcrumbItem`           | `iconStart`                       | `icon`                                            |                                                |
| VCalendar                  | `hourFormat`                      | `format`                                          |                                                |
| VCalendar                  | `showCurrentTime`                 | `hideCurrentTime`                                 | Inverted                                       |
| VCalendar                  | `editable`                        | `readonly`                                        | Inverted                                       |
| VCalendar                  | `autoScroll`                      | `noEdgeScroll`                                    | Inverted                                       |
| VDataTable                 | `perPageLabel`                    | `perPageText`                                     | `*Text` is visible text                        |
| VDataTable                 | `rangeLabel`                      | `rangeText`                                       |                                                |
| VDataTable                 | `selectionLabel`                  | `selectionText`                                   |                                                |
| VDialog                    | `closable`                        | `hideClose`                                       | Inverted                                       |
| VDialog                    | `closeOnBackdrop`                 | `persistentBackdrop`                              | Inverted                                       |
| VDialog                    | `closeOnEscape`                   | `persistentEscape`                                | Inverted                                       |
| VFileInput                 | `attachIcon`                      | `pickerIcon`                                      |                                                |
| VFileInput                 | `droppable`                       | `noDrop`                                          | Inverted                                       |
| VFilePicker                | `showBrowse`                      | `hideBrowse`                                      | Inverted                                       |
| VFilePicker                | `thumbnails`                      | `hideThumbnails`                                  | Inverted                                       |
| VHotkeys                   | `preventDefault`                  | `allowDefault`                                    | Inverted                                       |
| VMenuItem                  | `danger`                          | `tone="danger"`                                   |                                                |
| VPagination                | `attached`                        | `detached`                                        | Inverted, and the default look changes         |
| VPagination                | `variant`                         | `itemVariant`                                     |                                                |
| VPagination                | `showControls`, `controlsDisplay` | `controls`: `false \| 'icon' \| 'text' \| 'both'` | `:show-controls="false"` → `:controls="false"` |
| VPopover                   | `surface`                         | `bare`                                            | Inverted                                       |
| VSideNavigationItem        | `active`                          | `current`                                         | `data-active` → `data-current`                 |
| VTab, VToggleItem          | `icon`                            | `iconStart`                                       | `iconEnd` is new                               |
| VToggle                    | `attached`                        | `detached`                                        | Inverted, same default look                    |
| VToggle                    | `variant`                         | `itemVariant`                                     |                                                |
| `ToastOptions` (`toast()`) | `closable`                        | `hideClose`                                       | Inverted                                       |

#### Changed values and defaults

- `clearable` defaults to `false` on VCombobox, VDateInput, VTimeInput and VFileInput.
- VCalendar `creatable` defaults to `false`.
- `DateInputMode` and `TimeInputMode`: `'readonly'` → `'picker'`.
- `HotkeysVariant`: `'flat'` → `'soft'`, which is also the default.
- `CarouselEffect`: `'cover'` is removed.

#### Slots, events and methods

| Component           | Before                                  | After                                    |
| ------------------- | --------------------------------------- | ---------------------------------------- |
| VAccordionItem      | `#start`                                | `#icon`                                  |
| VSideNavigationItem | `#start`, `#items`                      | `#icon`, `#children`                     |
| VDataTable          | `#header`                               | `#title`                                 |
| VDialog             | `#headerActions`                        | `#header-actions`                        |
| VCalendar           | `#day-header` prop `day`                | `dayText`                                |
| VFileInput          | `#counter` prop `size`                  | `bytes`                                  |
| VFilePicker         | `#remove` prop `label`                  | `removeLabel`                            |
| VCalendar           | `@slot-activate`                        | `@cell-activate`, payload `CalendarCell` |
| VCalendar           | `@event-create` payload `CalendarEvent` | `CalendarEventTimes`                     |
| VPopover            | exposed `hide()`                        | `close()`                                |

#### Types

| Before                                               | After                                                                  |
| ---------------------------------------------------- | ---------------------------------------------------------------------- |
| `VectisMessages`, `VectisMessagesInput`              | `Messages`, `MessagesInput`                                            |
| `VectisIconName`                                     | `IconName`                                                             |
| `DateRange`, `DateMatcher`                           | `DatePickerRange`, `DatePickerMatcher`                                 |
| `SkeletonShape`, `SkeletonAnimation`, `SkeletonSize` | `SkeletonLoaderShape`, `SkeletonLoaderAnimation`, `SkeletonLoaderSize` |
| `ToggleVariant`                                      | `ToggleItemVariant`                                                    |
| `FileInputRejection`, `FilePickerRejection`          | `FileRejection`                                                        |
| `FileInputRejectReason`, `FilePickerRejectReason`    | `FileRejectReason`                                                     |
| `TimePickerStep`                                     | Removed                                                                |

#### Dictionary keys

Only relevant if you override messages with `registerMessages`.

| Before                                                                | After                                                   |
| --------------------------------------------------------------------- | ------------------------------------------------------- |
| `combobox.remove`, `fileInput.remove`, `filePicker.remove`            | `common.remove(name)`                                   |
| `dateInput.open`, `dateInput.label`                                   | `dateInput.openPicker`, `dateInput.pickerLabel`         |
| `fileInput.attach`                                                    | `fileInput.openPicker`                                  |
| `timePicker.selectMinute`                                             | `timePicker.selectMinutes`                              |
| `timePicker.hourStep`, `timePicker.minuteStep`                        | `timePicker.choosingHour`, `timePicker.choosingMinutes` |
| `timePicker.hoursValue`                                               | `timePicker.hourValue`                                  |
| `calendar.newEvent(index)`                                            | `calendar.untitled`                                     |
| `pagination.hiddenPages`, `timeInput.openList`, `timeInput.listLabel` | Removed                                                 |

New keys: `datePicker.label`, `timePicker.label`, `timeInput.meridiemValue`, `timeInput.unavailable`.

#### Tokens and CSS hooks

- Token removed: `--vectis-control-size-time-input-list-max-block`.
- VDataTable classes move from `.v-table-*` to the `.v-data-table-*` prefix (root `.v-data-table`, the `<table>` itself `.v-data-table-table`).
- VInputOTP classes move from `.v-otp*` to `.v-input-otp*`, and `--otp-font-size` to `--input-otp-font-size`.
- VChip: `.v-chip-remove` → `.v-chip-dismiss`.
- VAccordionItem: `.v-accordion-icon` and `.v-accordion-icon-open` → `.v-accordion-chevron` and `.v-accordion-chevron-open`; `.v-accordion-icon-start` → `.v-accordion-icon`.

### Added

#### New component

- **VInputGroup** joins fields and buttons side by side into one bordered object. It carries the row's `label` and `hint`, and its `size`, `compact` and `disabled` reach every segment.

#### Buttons and segmented rows

- VButton: `fullWidth`.
- VButtonGroup sets the row's appearance with `variant`, `tone`, `size`, `compact`, `elevated` and `disabled`. A button keeps its own `tone`, so one segment can still be the destructive one. Also `detached`, `seamless`, `fullWidth` and `label`. An elevated row now rises as one object.
- VToggle: `selectedVariant` (`solid`, `soft`, `ghost`), `seamless`, `fullWidth`, `elevated`.
- VPagination: `elevated`, `seamless`.
- VIconButton: `href`.
- VTab and VToggleItem: `iconEnd`, `iconFilled`. VChip: `iconFilled`, `checkIcon`.
- VTabs: `disabled`.

#### Fields

- VCombobox: `label`, `hint`, `readonly`, `iconStart`, `expandIcon`, `placement`. `display="text"` shows multiple values as one comma-separated line. `max`, `overflowText` and the `#overflow` slot sum up folded values as `+N`. Clicking the chevron closes an open list.
- VDateInput, VTimeInput and VFileInput: `readonly`, `loading`, `iconStart`, `pickerIconLabel`, `clearLabel`, `loadingLabel`.
- VTimeInput: an AM/PM button inside the field on a 12-hour clock, a searchable `list` mode (typing `930` finds 9:30), `min`, `max`, `allowedHours`, `allowedMinutes`, and a `#footer` slot.
- VTimePicker: `min`, `max`, `allowedHours`, `allowedMinutes`, `disabled`, `readonly`, `label`.
- VDatePicker: `disabled`, `readonly`, `label`, and an exposed `reset()`.
- VInput and VTextarea: a `#value-end` slot for a control acting on the value, rendered before the clear cross. VTextarea: `clearVisible`.
- VInputOTP: `readonly`, `hint`.
- All six text fields declare `@clear` and `@click:icon-start` and expose `focus()`, `select()` and `el`. VFileInput emits `remove`.

#### Choice controls, slider and progress

- VCheckbox, VRadio and VSwitch: `label`, `hint`, `readonly`. VSwitch: `invalid`.
- VSlider: `readonly`, `invalid`, `size`, and a declared `change` event fired by either thumb with the whole value.
- VProgressLinear and VProgressCircular: `label`.
- VCheckbox, VRadio, VSwitch, VSlider, VTabs and VToggle expose `focus(options)` and `el`.

#### Overlays, navigation and display

- VPopover: `matchTrigger`, a floor that keeps the panel at least as wide as its anchor.
- VMenu and VDialogAlert expose `show()`, `close()` and `el`. VMenuGroup takes a `#label` slot. VDialogAlert relays `#header-actions`.
- VDialog's `show()` returns a promise that settles once the dialog is open.
- VAccordionItem: `v-model:open`. VSideNavigationItem: `label`.
- VIcon: `mirrored`, which flips a directional glyph in right-to-left pages.
- VBadge: `variant="soft"`, and `ringColor` for the colour behind a `bordered` badge.
- VDataTable: `loadingText`, the `#loading` slot, the `#empty` slot (which receives `search`), and a muted background on the header row.
- VCarousel: a move of more than one page lands at once and plays the effect on arrival. `noJump` restores the full scroll. The `scale` effect is deeper.
- VCalendar: `firstDayOfWeek`, `format`, `disabled`. Events running past midnight for less than a day stay in the time grid. Clicking an event opens it; Space takes hold of it for a keyboard move.
- `width` on VDialog, VDialogAlert and VMenu, and `size` on VIcon and VSpinner, accept a number (pixels).

#### Types and tokens

- Every prop union has an exported name, one per component: `ButtonVariant`, `ChipTone`, `InputSize`, `MenuPlacement`, `ProgressLinearTone` and so on.
- Also exported: `ItemValue`, `CalendarCell`, `CalendarEventLayout`, `CalendarEventSlotProps`, `CalendarFormat`, `DataTableSortDirection`, `DatePickerDaySlotProps`, `PaginationMatcher`, `SliderValue`, `TimePickerAllowed`, `ToastVariant`, and the trigger slot props `DialogTriggerProps`, `MenuTriggerProps`, `TooltipTriggerProps`.
- New tokens: `--vectis-radius-chip` (chips can be rounded apart from other controls), `--vectis-control-size-dialog-width`, `--vectis-control-size-switch-pad`, `--vectis-control-size-badge-ring`, `--vectis-control-size-date-picker-day`.

### Fixed

- A closed popover could keep an invisible box that swallowed clicks, depending on the order your bundler emitted the stylesheets. Seen with VTimeInput beside other controls.
- VBreadcrumb, VDatePicker and VCalendar now mirror their chevrons in right-to-left pages.
- VCombobox, VDateInput and VTimeInput anchor their panel to the field box instead of the whole component, so a hint or label no longer offsets it.
- A VMenu opened through `v-model:open` or `show()` opens under its trigger instead of the viewport corner.
- A VTooltip sharing a button with a VMenu no longer opens when the menu closes, and no longer throws when a command is chosen.
- VCombobox shows the label of the value `0` and removes it on Backspace. A disabled VCombobox shows no dismiss cross on its chips.
- VDatePicker's `select` carries the new value under a parent `v-model`.
- VAvatarGroup with `max: 0` shows every avatar.
- VTabs tab and panel ids no longer collide (`'a b'` and `'a_b'`, `1` and `'1'`).
- VToaster no longer leaves a toast stuck after a placement change, and holds its countdown while a toast has focus.
- VDataTable selects rows keyed by numbers and runs the initial server-side search.
- VIconButton's loading spinner replaces the icon instead of sitting beside it.
- VButtonGroup draws its seams at full length, and nothing paints over them on hover.
- An overlaid VBadge stays above the neighbouring segment of a button group.
- VHotkeys caps stay readable on inverse surfaces such as a tooltip.
- VCheckbox and VRadio let the surface behind an unchecked box show through.
- VSwitch and VSlider thumbs stay white in the dark theme.
- VFilePicker keeps the same height while loading.
- VTextarea, VCalendar and VSkeletonLoader cap the interactive radius on boxes taller than a control.
- VCarousel keeps tracking slides that were replaced.

### Build note

If your build lowers CSS below the supported browsers, `:dir(rtl)` rules are rewritten into a `:lang()` list and stop applying on a page whose `dir` and `lang` disagree. Set `build.cssTarget` to the floor the README documents. See [Browser support](packages/ui/README.md) in the package README.

### Documentation

The documentation site at <https://vectis-ui.com> covers every component in English and French, with live examples and generated API tables.

**Full diff:** [v0.1.1-rc.0...v0.8.0](https://github.com/Jypyx/vectis-ui/compare/v0.1.1-rc.0...v0.8.0)

[0.8.1]: https://github.com/Jypyx/vectis-ui/releases/tag/v0.8.1
[0.8.0]: https://github.com/Jypyx/vectis-ui/releases/tag/v0.8.0
