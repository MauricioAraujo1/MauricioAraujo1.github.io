// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Domínio de produção (VPS): usado em canonical, hreflang e nas URLs absolutas das imagens og.
  site: 'https://araujow.tech',
  i18n: {
    locales: ['pt', 'en'],
    defaultLocale: 'pt',
    routing: { prefixDefaultLocale: false },
  },
});
