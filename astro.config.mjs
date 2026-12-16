import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://fgnb9527.top',
  integrations: [sitemap()],
});
