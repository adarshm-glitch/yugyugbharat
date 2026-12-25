import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://yugyugbharat.netlify.app',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap({ i18n: { defaultLocale: 'hi', locales: { hi: 'hi-IN', en: 'en-IN' } } })],
});
