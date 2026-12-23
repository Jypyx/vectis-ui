import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import vue from '@vitejs/plugin-vue'
import { playwright } from 'vite-plus/test/browser-playwright'
import { defineConfig } from 'vite-plus'

/**
 * Separate jsdom logic, browser play functions and pure benchmarks; see AGENTS.md for
 * validation commands.
 */

/*
 * Apply coverage thresholds only to the merged unit/browser run; either project alone
 * intentionally covers only part of the library.
 */
const partialRun =
  process.env.VITEST_STORYBOOK === 'true' ||
  process.argv.some((arg) => arg === '--project' || arg.startsWith('--project='))

/* The engine the stories run in: chromium, firefox or webkit. */
const storyBrowser = (process.env.VECTIS_BROWSER || 'chromium') as 'chromium' | 'firefox' | 'webkit'

export default defineConfig({
  test: {
    /* Root-level coverage merges the selected projects; test:coverage selects both test layers. */
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,vue}'],
      exclude: [
        'src/**/*.test.ts',
        'src/**/*.stories.ts',
        'src/**/*.bench.ts',
        'src/stories/**',
        'src/index.ts',
        'src/components/VIcon/icons.ts',
      ],
      reporter: ['text', 'html', 'lcov', 'json-summary'],
      /* Raise coverage thresholds with improved coverage; do not lower them to hide failures. */
      thresholds: partialRun
        ? undefined
        : {
            statements: 90,
            branches: 88,
            functions: 90,
            lines: 90,
          },
    },
    projects: [
      {
        plugins: [vue()],
        test: {
          name: 'unit',
          environment: 'jsdom',
          include: ['src/**/*.test.ts', 'scripts/**/*.test.ts'],
          /* Allow compilation headroom when unit workers and Chromium share the coverage run. */
          testTimeout: 20_000,
          setupFiles: ['./vitest.setup.ts'],
          globals: true,
        },
      },
      {
        /* Benchmark pure modules in Node so DOM setup does not distort timings. */
        plugins: [vue()],
        test: {
          name: 'bench',
          environment: 'node',
          include: [],
          benchmark: {
            include: ['src/**/*.bench.ts'],
            // Module-runner export getters add a constant per-call cost to every compared row;
            // native ESM is not an option while sources use extensionless relative imports.
            suppressExportGetterWarnings: true,
          },
        },
      },
      {
        // Repeat vue() because projects do not inherit root plugins. storybookTest applies
        // preview annotations itself.
        plugins: [vue(), storybookTest({ configDir: '.storybook' })],
        test: {
          name: 'storybook',
          setupFiles: storyBrowser === 'webkit' ? ['.storybook/webkit.setup.ts'] : [],
          browser: {
            enabled: true,
            headless: true,
            /*
             * Emulate each colour scheme so system-theme stories and axe run against the chosen
             * theme. Contrast needs separate light and dark runs.
             */
            provider: playwright({
              contextOptions: {
                colorScheme: process.env.VECTIS_THEME === 'dark' ? 'dark' : 'light',
              },
            }),
            // One engine per run, so that CI can spread them over jobs.
            instances: [{ browser: storyBrowser }],
          },
        },
      },
    ],
  },
})
