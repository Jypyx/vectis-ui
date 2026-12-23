import { configure } from 'storybook/test'

// Without a GPU, WebKit on Linux can go over a second without drawing a frame while a page loads.
// A panel that fades in stays transparent until the next one, past the default wait of a second.
configure({ asyncUtilTimeout: 5000 })
