import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://serverlessarchitecture.dev',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap({ changefreq: 'monthly', priority: 0.8 })],
  vite: {
    plugins: [tailwindcss()]
  }
})
