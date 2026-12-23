export default {
  title: 'Copy button',
  lead: '<code>VCopyButton</code> copies a text to the clipboard: an identifier, a link, a key or a sample of code.',
  examples: {
    feedback: {
      title: 'Success and failure',
      text: 'The icon becomes a check mark for two seconds. <code>copy</code> is emitted once the text is in the clipboard, and <code>error</code> when the browser refuses. The clipboard only exists over HTTPS or on <code>localhost</code>: elsewhere, every click emits <code>error</code>.',
    },
    groups: {
      title: 'In a group',
      text: 'The button attaches to a field in <code>VInputGroup</code> and to other buttons in <code>VButtonGroup</code>.',
    },
  },
  api: {
    VCopyButton: {
      props: {
        value: 'Text to copy.',
        label: 'Accessible name. Say what is copied, such as "Copy the API key".',
        copiedText: 'Text announced to screen readers after a copy. Defaults to the dictionary.',
        variant: 'Visual weight of the button. Inside a button group, the group decides.',
        tone: 'Colour of the button. Defaults to the group, or to <code>neutral</code>.',
        size: 'Size of the button, from the shared control scale.',
        shape: 'Square or circular outline.',
        disabled: 'Disables the button.',
      },
      events: {
        copy: 'The text is in the clipboard. Receives it.',
        error: 'The browser refused to copy. Receives the reason.',
      },
    },
  },
}
