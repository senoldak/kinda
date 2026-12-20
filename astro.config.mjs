import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  site: 'https://kinda.pages.dev',
  output: 'static',
  integrations: [preact()],
  adapter: cloudflare()
});
