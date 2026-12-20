import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

export default defineConfig({
  site: 'https://virdly.pages.dev',
  output: 'static',
  integrations: [preact()],
});
