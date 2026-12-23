import type { Messages } from '../types'

export const pagination: Messages['pagination'] = {
  label: 'Pagination',
  first: 'First page',
  previous: 'Previous page',
  next: 'Next page',
  last: 'Last page',
  page: (page) => `Page ${page}`,
}
