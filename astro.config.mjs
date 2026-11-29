import { defineConfig } from 'astro/config';

// https://astro.build/config
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
import preact from "@astrojs/preact";

// Clients, team and coverage content comes from Sanity at build time
import cmsContent from "./src/lib/cms.mjs";

// https://astro.build/config
export default defineConfig({
  server: {
    port: 4321,
    host: true,
    strictPort: true,
  },
  site: 'https://concrete.media/',
  // The sitemap lists only real pages: no unused blog template pages, and no Coverage tab pages
  // (they point Google to /results/ as the main page).
  integrations: [
    sitemap({
      filter: (page) => !/\/blog\//.test(page) && !/\/results\/.+/.test(page),
    }),
    preact(),
  ],
  scopedStyleStrategy: "where",
  vite: {
    plugins: [cmsContent()],
  },
  build: {
    inlineStylesheets: 'always',
  },
});