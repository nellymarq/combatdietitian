// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://combatdietitian.com',
  // One URL per page (2026-11-30). Internal links and every /api route
  // (incl. the Stripe webhook, which must never 308 — Stripe does not
  // follow webhook redirects) already use the no-slash form; '/about/'
  // now 308s to '/about', and canonicals + sitemap match. Previously both
  // forms served 200 with a slash canonical, which Search Console reported
  // as "Alternate page with proper canonical tag".
  trailingSlash: 'never',
  output: 'server',
  adapter: vercel(),
  integrations: [
    react(),
    sitemap({
      // Academy app/auth pages are not search content (also noindex'd via
      // Layout). The /academy landing page stays in the sitemap.
      filter: (page) => !/\/academy\/.+/.test(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
