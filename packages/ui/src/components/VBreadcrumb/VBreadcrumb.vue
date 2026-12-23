<script setup lang="ts">
// @ssr @core
/**
 * Mark the matching link aria-current without disabling it. CSS hides the first separator so
 * SSR needs no child registry.
 */

import { computed } from 'vue'

import VIcon from '../VIcon/VIcon.vue'
import { iconProps } from '../VIcon/iconProps'
import { chevron_right as chevronRightIcon } from '../VIcon/icons/chevron_right'
import { more_horiz as moreHorizIcon } from '../VIcon/icons/more_horiz'
import type { IconSource } from '../VIcon/types'
import VIconButton from '../VIconButton/VIconButton.vue'
import VMenu from '../VMenu/VMenu.vue'
import VMenuItem from '../VMenu/VMenuItem.vue'

import { useAriaLabel } from '../../composables/useAriaLabel'
import { breadcrumb as breadcrumbMessages } from '../../i18n/en/breadcrumb'
import { useMessages } from '../../i18n/state'

export interface BreadcrumbItem {
  /** The text shown for this segment. */
  label: string
  /**
   * Where the segment leads. It is also the value compared with `currentPath` to
   * decide which segment is the current page.
   */
  href: string
  /**
   * An icon placed before the label: an icon name, or an explicit render
   * (`{ src: '/logo.svg' }`, `{ component }`…). A string is always a name.
   */
  icon?: IconSource
}

interface BreadcrumbProps {
  /** The segments of the trail, ordered from the most general down to the deepest. */
  items: BreadcrumbItem[]
  /**
   * The name screen readers announce for this navigation. It falls back to the
   * wording of the DS dictionary, in the current language.
   */
  label?: string
  /** The address of the page being displayed. */
  currentPath?: string
  /**
   * The icon drawn between two segments: an icon name, or an explicit render,
   * exactly like an item's `icon`. It is mirrored in a right-to-left page.
   */
  separatorIcon?: IconSource
  /**
   * The length past which the trail folds: only the first segment, an "…" button and the last
   * two remain, the button opening a menu that lists the hidden segments alone.
   */
  maxItems?: number
  /**
   * The name screen readers announce for the "…" button. It falls back to the
   * wording of the DS dictionary.
   */
  ellipsisLabel?: string
}

const props = withDefaults(defineProps<BreadcrumbProps>(), {
  label: undefined,
  currentPath: undefined,
  separatorIcon: () => chevronRightIcon,
  maxItems: undefined,
  ellipsisLabel: undefined,
})

const emit = defineEmits<{
  /**
   * A segment was followed, from the trail or from the menu of folded segments, with the click
   * that followed it. A single-page application calls `preventDefault()` on the event and hands
   * `item.href` to its router instead of letting the browser load the page.
   */
  navigate: [item: BreadcrumbItem, event: MouseEvent]
}>()

// @core
// A click with a modifier (Ctrl or Cmd, Shift, Alt) or another button opens the link elsewhere:
// the page on screen stays, so it is left to the browser and emits nothing. Routers make the
// same test before taking a click over.
function follow(item: BreadcrumbItem, event: MouseEvent) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  emit('navigate', item, event)
}

const m = useMessages({ breadcrumb: breadcrumbMessages })
const ariaLabel = useAriaLabel(() => props.label ?? m.value.breadcrumb.label)
const resolvedEllipsisLabel = computed(() => props.ellipsisLabel ?? m.value.breadcrumb.ellipsis)

/**
 * Drops the query, the hash and a trailing slash, so that `/docs`, `/docs/` and a router's full
 * path `/docs?tab=2#intro` compare as the same page; the root `/` is left alone.
 */
function normalize(path: string): string {
  const bare = path.replace(/[?#].*$/, '')
  return bare.length > 1 && bare.endsWith('/') ? bare.slice(0, -1) : bare
}

const normalizedCurrent = computed(() =>
  props.currentPath === undefined ? undefined : normalize(props.currentPath),
)

// @a11y
// This is what feeds `aria-current="page"`, the only marker telling assistive technology
// where the trail ends, the folded segments of the menu included.
function isCurrent(item: BreadcrumbItem): boolean {
  return normalizedCurrent.value !== undefined && normalize(item.href) === normalizedCurrent.value
}

const truncated = computed(
  () => props.maxItems !== undefined && props.items.length > Math.max(props.maxItems, 3),
)
/** The segments folded into the menu: everything between the first and the last two. */
const hiddenItems = computed(() => (truncated.value ? props.items.slice(1, -2) : []))
/**
 * The segments actually rendered in the list; when the trail is folded, the first one followed
 * by the last two.
 */
const visibleItems = computed(() =>
  truncated.value ? [props.items[0] as BreadcrumbItem, ...props.items.slice(-2)] : props.items,
)
</script>

<template>
  <nav class="v-breadcrumb" :aria-label="ariaLabel">
    <ol class="v-breadcrumb-list">
      <template v-for="(item, index) in visibleItems" :key="item.href">
        <li v-if="truncated && index === 1" class="v-breadcrumb-item v-breadcrumb-ellipsis">
          <VIcon class="v-breadcrumb-separator" v-bind="iconProps(separatorIcon)" mirrored />
          <VMenu>
            <template #trigger="{ triggerProps }">
              <VIconButton
                size="sm"
                :label="resolvedEllipsisLabel"
                :icon="moreHorizIcon"
                v-bind="triggerProps"
              />
            </template>
            <VMenuItem
              v-for="hidden in hiddenItems"
              :key="hidden.href"
              :href="hidden.href"
              :label="hidden.label"
              :icon-start="hidden.icon"
              :selected="isCurrent(hidden)"
              :aria-current="isCurrent(hidden) ? 'page' : undefined"
              @click="follow(hidden, $event)"
            />
          </VMenu>
        </li>
        <li class="v-breadcrumb-item">
          <VIcon class="v-breadcrumb-separator" v-bind="iconProps(separatorIcon)" mirrored />
          <a
            class="v-breadcrumb-link"
            :href="item.href"
            :aria-current="isCurrent(item) ? 'page' : undefined"
            @click="follow(item, $event)"
          >
            <VIcon v-if="item.icon" v-bind="iconProps(item.icon)" />
            {{ item.label }}
          </a>
        </li>
      </template>
    </ol>
  </nav>
</template>

<style>
@layer vectis.components {
  /* The icon context is set here rather than through `.v-control`, which is the usual
     route: a trail has no `size` prop and no height to speak of, so the size scale would
     bring a table of five steps to pick one value from. */
  .v-breadcrumb {
    --vectis-icon-size: var(--vectis-icon-size-sm);
    --vectis-icon-opsz: 20;
  }

  .v-breadcrumb-list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: var(--vectis-space-2);
    margin: 0;
    padding: 0;
    list-style: none;
    font-family: var(--vectis-text-family);
    font-size: var(--vectis-text-body-md-size);
  }

  .v-breadcrumb-item {
    display: inline-flex;
    align-items: center;
    gap: var(--vectis-space-2);
    color: var(--vectis-color-text-muted);
  }

  /*
   * Every item renders its own leading separator and the first one is hidden here, which keeps
   * the template free of an index test. Delete this rule and the trail opens on a stray
   * chevron; both child combinators are load-bearing too, so wrapping an item or the list in
   * anything puts that chevron straight back.
   */
  .v-breadcrumb-list > .v-breadcrumb-item:first-child > .v-breadcrumb-separator {
    display: none;
  }

  .v-breadcrumb-separator {
    color: var(--vectis-color-text-subtle);
  }

  /* The corner is only ever seen on the focus ring, which follows it. It is the control
     radius capped at half a line, the row recipe of VSideNavigationItem with the line
     standing in for a control height the link does not have: a label that wraps keeps
     the corner of a one-line one under a pill override. */
  .v-breadcrumb-link {
    display: inline-flex;
    align-items: center;
    gap: var(--vectis-space-1);
    color: var(--vectis-color-text-muted);
    text-decoration: none;
    border-radius: min(var(--vectis-radius-interactive), 0.5lh);
    transition: color var(--vectis-duration-fast) var(--vectis-ease-default);
  }

  /* The accent, as on any link that inherits its colour. The current page offers nothing to go
     to: it shows no hover. */
  .v-breadcrumb-link:hover:not([aria-current='page']) {
    color: var(--vectis-color-accent-text);
    text-decoration: underline;
  }

  .v-breadcrumb-link:focus-visible {
    outline: var(--vectis-focus-ring-width) solid var(--vectis-focus-ring-color);
    outline-offset: var(--vectis-focus-ring-offset);
  }

  .v-breadcrumb-link[aria-current='page'] {
    color: var(--vectis-color-text);
    font-weight: var(--vectis-text-label-weight);
  }

  @media (prefers-reduced-motion: reduce) {
    .v-breadcrumb-link {
      transition: none;
    }
  }
}
</style>
