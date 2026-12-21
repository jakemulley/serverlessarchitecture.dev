import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import mermaid from 'astro-better-mermaid';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://serverlessarchitecture.dev',
  trailingSlash: 'always',
  integrations: [
    sitemap({ changefreq: 'monthly', priority: 0.8 }),
    mermaid({ experimentalV13: true, injectCSS: false }),
  ],
  markdown: {
    processor: satteri(),
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
