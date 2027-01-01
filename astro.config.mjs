// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rename, rmdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Cloudflare answers a missing address with the nearest 404.html, so the English one must sit at
// dist/en/404.html. Astro only writes the root 404 that way; this moves the English one there.
const englishNotFound = {
  name: 'english-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const en = fileURLToPath(new URL('en/', dir));
      await rename(`${en}404/index.html`, `${en}404.html`);
      await rmdir(`${en}404`);
    },
  },
};

export default defineConfig({
  site: 'https://bitcoin21.io',
  trailingSlash: 'always',
  // The two pages the order form answers with are not for search engines.
  // Neither is the English 404 page.
  integrations: [
    sitemap({ filter: (page) => !/\/consulting\/order\/(result|problem)\/$/.test(page) && !/\/en\/404\/$/.test(page) }),
    englishNotFound,
  ],
  devToolbar: { enabled: false },
  markdown: {
    // Highlighting writes colours inline, which the security policy blocks.
    syntaxHighlight: false,
  },
  build: {
    // Keep every stylesheet in its own file, so the strict
    // Content-Security-Policy in public/_headers needs no 'unsafe-inline'.
    inlineStylesheets: 'never',
  },
  vite: {
    build: { assetsInlineLimit: 0 },
  },
});
