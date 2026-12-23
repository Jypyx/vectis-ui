import type { Messages } from '../types'

export const dataTable: Messages['dataTable'] = {
  empty: 'No data',
  noResults: 'No results',
  loading: 'Loading data…',
  searchLabel: 'Search the table',
  searchPlaceholder: 'Search…',
  perPage: 'Rows per page',
  perPageValue: (label, value) => `${label}: ${value}`,
  selectAll: 'Select all',
  selectRow: (index) => `Select row ${index}`,
  // The plural is chosen right here, in the message itself. That one line is the whole
  // of the design system's handling of plurals, and it is meant to be.
  selection: (count) => `${count} item${count === 1 ? '' : 's'} selected`,
  range: ({ start, end, total }) => `${start}–${end} of ${total}`,
  pagination: 'Table pagination',
}
