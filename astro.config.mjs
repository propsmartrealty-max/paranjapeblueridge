import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://paranjapeblueridge.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file'
  },
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap({
      filter: (page) =>
        !page.includes('/api/') &&
        !page.includes('/404') &&
        !page.includes('/sovereign-vault') &&
        !page.includes('/thank-you') &&
        !/\/directory\/\d+\/?$/.test(page),
      serialize(item) {
        if (item.url !== 'https://paranjapeblueridge.com/' && item.url.endsWith('/')) {
          item.url = item.url.replace(/\/+$/, '');
        }
        item.lastmod = new Date().toISOString();
        return item;
      },
    }),
  ],
  vite: {
    ssr: {
      noExternal: ['lucide-react', 'clsx', 'tailwind-merge'],
    },
  },
});
