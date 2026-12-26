import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

const locales = Object.fromEntries(
  fs.readdirSync(new URL('./src/languages/', import.meta.url)).map((f) => [f.replace('.json', ''), JSON.parse(fs.readFileSync(new URL(`./src/languages/${f}`, import.meta.url), 'utf8')).language.locale]),
);

export default defineConfig({
  site: 'https://yugyugbharat.netlify.app',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' },
  integrations: [sitemap({ i18n: { defaultLocale: 'hi', locales } })],
});
