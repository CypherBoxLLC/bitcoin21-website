// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bitcoin21.io',
  trailingSlash: 'always',
  integrations: [sitemap()],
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
