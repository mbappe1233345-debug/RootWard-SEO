// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Canonical base URL. Until the custom domain is connected, set SITE_URL in the
// Cloudflare Pages build environment to the *.pages.dev address of the project.
// Change it here (or via SITE_URL) once the custom domain is live.
const site = process.env.SITE_URL || 'https://rootward-seo.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
