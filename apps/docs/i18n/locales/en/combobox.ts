export default {
  title: 'Combobox',
  lead: '<code>VCombobox</code> searches a list and selects one or more values. Options can be grouped, separated or loaded asynchronously.',
  examples: {
    labelAndHint: {
      title: 'Label and hint',
      text: 'Use <code>label</code> to name the field and <code>hint</code> for help text.',
    },
    sizes: {
      title: 'Sizes',
      text: '<code>size</code> adjusts the field and option rows.',
    },
    states: {
      title: 'States',
      text: 'Use <code>disabled</code>, <code>readonly</code> and <code>invalid</code> for field states, <code>loading</code> during requests, and <code>clearable</code> to clear the selection.',
    },
    placement: {
      title: 'Placement',
      text: '<code>placement</code> sets the preferred panel position. The browser can adjust it to available space.',
    },
    groups: {
      title: 'Groups and separators',
      text: '<code>options</code> accepts options, named groups and separators.',
    },
    multiple: {
      title: 'Multiple selection',
      text: '<code>multiple</code> uses an array for the selection and displays removable chips.',
    },
    creatable: {
      title: 'Creating values',
      text: '<code>creatable</code> adds a last row offering to create the typed text when no option or chosen value has that label. Choosing it adds the text to <code>v-model</code> and emits <code>create</code>, where you can add the matching option. With nothing to show, the list stays hidden, so <code>:options="[]"</code> gives a free tags input.',
    },
    textDisplay: {
      title: 'Values as text',
      text: '<code>display="text"</code> joins selected labels on one line. Deselect options in the list, or remove the last value with Backspace when the search is empty.',
    },
    maxValues: {
      title: 'Visible selection limit',
      text: '<code>max</code> limits visible values while the field is unfocused. Focus reveals all values. Customize the hidden count with <code>overflowText</code> or <code>#overflow</code>.',
    },
    fieldIcon: {
      title: 'Field icon',
      text: '<code>iconStart</code> adds a leading icon, which becomes a button when <code>@click:icon-start</code> is set.',
    },
    icons: {
      title: 'Option icons',
      text: 'Set an option’s <code>icon</code> to display it beside the label.',
    },
    asynchronous: {
      title: 'Asynchronous search',
      text: 'Set <code>:filter="false"</code> for server-filtered options. <code>searchDebounce</code> delays search events.',
    },
    minimumSearch: {
      title: 'Minimum search length',
      text: '<code>minSearchLength</code> keeps the list closed and <code>search</code> silent until that many characters are typed. Use it for an online search, such as a city, a street or a product.',
    },
    infiniteScroll: {
      title: 'Infinite scroll',
      text: '<code>hasMore</code> enables <code>load-more</code> when the list end becomes visible. Append the next page to <code>options</code>.',
    },
    virtual: {
      title: 'Long lists',
      text: '<code>virtual</code> renders only the options near the visible part of the panel, for lists of thousands. Rows are measured as they render, so a custom <code>#option</code> may vary in height.',
    },
    customOption: {
      title: 'Custom options',
      text: 'Use <code>#option</code> to customize option content.',
    },
    customChip: {
      title: 'Custom chips',
      text: 'Use <code>#chip</code> to customize selected chips and connect their remove action.',
    },
  },
  api: {
    VCombobox: {
      props: {
        required: 'Adds an asterisk after the label and passes <code>required</code> to the field.',
        hideLabel: 'Hides the label visually while keeping it as the accessible name.',
        labelPosition: 'Places the label above the field or beside it.',
        options: 'Options, named groups or separators. Each option has a value and label.',
        multiple: 'Allows multiple selection. Use an array for <code>v-model</code>.',
        display:
          'Multiple-selection display: removable chips or comma-separated text. Single selection always uses text.',
        max: 'Visible selection count while unfocused. Focus shows all values. Omitted or zero shows all values. Applies only with <code>multiple</code>.',
        overflowText:
          'Formats the count of values hidden by <code>max</code>. Receives the hidden count.',
        label:
          'Visible label. Without a visible name, provide <code>aria-label</code> or <code>aria-labelledby</code>.',
        error:
          'Error message shown in place of the hint. Sets <code>aria-invalid</code>, is linked through <code>aria-describedby</code> and is announced when it appears.',
        hint: 'Help text linked through <code>aria-describedby</code>.',
        size: 'Field and option size. The field inherits a size set by <code>VInputGroup</code>.',
        placeholder: 'Placeholder shown when the field is empty.',
        disabled: 'Disables interaction.',
        readonly:
          'Prevents typing and selection changes. Keeps focus and copying available; hides clear actions and prevents opening the list.',
        invalid:
          'Sets <code>aria-invalid</code> and the error style. Does not block form submission by itself.',
        iconStart:
          'Leading icon before selected values. A <code>@click:icon-start</code> listener makes it a button requiring <code>iconStartLabel</code>.',
        iconStartLabel: 'Accessible name of the start icon button.',
        expandIcon:
          'Decorative chevron. Clicking it closes an open list; focus on the field opens the list.',
        clearable: 'Adds an action to clear both selection and search.',
        clearLabel: 'Accessible name of the clear button. Defaults to the library dictionary.',
        emptyText:
          'Title of the default <code>VEmptyState</code>, also announced to screen readers. Keep it consistent with custom <code>#empty</code> content.',
        creatable:
          'Offers to create the typed text as a new value when it matches no option or chosen value. The list stays hidden instead of showing an empty state, and the chevron is removed while there are no options.',
        filter:
          'Built-in accent-insensitive filtering, disabled filtering, or a custom function receiving the option and trimmed query.',
        searchDebounce:
          'Delay in milliseconds before emitting a typed search. Zero emits immediately.',
        minSearchLength:
          'Characters to type before the list appears and <code>search</code> is emitted. Zero opens the list on a click. Any other value removes the chevron.',
        loading:
          'Shows a field spinner and a panel loading state: full panel with no options, or list footer with existing options.',
        loadingText:
          'Loading text announced to screen readers. Keep it consistent with custom <code>#loading</code> content.',
        hasMore: 'Enables requests for another page when the list end becomes visible.',
        virtual:
          'Renders only the rows near the visible part of the panel, for lists of thousands. Options then carry their position in the list.',
        placement: 'Preferred panel position relative to the field.',
        vModel:
          'Selected string or number, or an array with <code>multiple</code>. Defaults to an empty string.',
      },
      events: {
        search:
          'Emits the search term after <code>searchDebounce</code>, or immediately on opening. Never emitted below <code>minSearchLength</code>. Consecutive duplicate terms are skipped.',
        loadMore: 'Requests the next page when the list end becomes visible.',
        clear: 'Emitted after clearing selection and search.',
        create:
          'Emitted with the typed text after it is added to the value. Add the matching option, or replace the value with your own identifier.',
        clickIconStart: 'Emitted when the start icon button is activated.',
      },
      slots: {
        option: 'Option content. Receives the option, index, active state and selected state.',
        chip: 'Selected chip. Receives value, label, optional option, <code>remove</code> and chip size. Connect the remove action.',
        overflow: 'Hidden selection count. Receives <code>count</code> and chip size.',
        empty: 'Empty-state content. Receives the search query; also set <code>emptyText</code>.',
        loading: 'Initial loading content. Also set <code>loadingText</code>.',
        valueEnd: 'Content before the clear action and expand icon.',
        start: 'Content after <code>iconStart</code>, without replacing it.',
      },
    },
  },
}
