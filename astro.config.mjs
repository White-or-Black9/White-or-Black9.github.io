import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { siteConfig } from './src/site.config.mjs';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: siteConfig.url,
  integrations: [sitemap()],
  adapter: cloudflare()
});