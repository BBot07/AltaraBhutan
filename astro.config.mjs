// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Production URL (used for canonical URLs, Open Graph images and the sitemap).
  site: 'https://altarabhutan.com',

  // One address per page: no trailing slash (/about, never /about/). wrangler.jsonc "html_handling" matches this.
  trailingSlash: 'never',

  // Server output: pages render on demand by default. Static pages opt in with `export const prerender = true;`.
  output: 'server',
  // Photos are plain files in /public (Altara's original assets), so no image binding is needed.
  adapter: cloudflare({ imageService: 'passthrough' }),

  integrations: [
    // Keep private/admin routes out of the sitemap, and the listings that /sitemap-tours.xml already carries.
    sitemap({
      // sitemap-index.xml lists sitemap-0.xml (static pages) and sitemap-tours.xml (database pages).
      customSitemaps: ['https://altarabhutan.com/sitemap-tours.xml'],
      // A <lastmod> on every URL: the date of the build that last produced the page.
      lastmod: new Date(),
      filter: (page) => !page.includes('/admin') && !['/tours', '/gallery', '/moments', '/festival-tours', '/festival-calendar'].includes(new URL(page).pathname.replace(/\/$/, '')),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
