import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://wallzhihu.blog',
  output: 'static',
  build: {
    format: 'preserve'
  },
  integrations: [
    tailwind({
      applyBaseStyles: true,
    }),
    sitemap({
      filter: (page) => !page.includes('/404') && !page.includes('/404.html'),
      changefreq: 'weekly',
      priority: 0.8,
      lastmod: new Date('2026-11-28')
    })
  ]
});
