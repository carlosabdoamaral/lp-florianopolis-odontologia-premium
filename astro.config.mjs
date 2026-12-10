// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://carlosabdoamaral.github.io',
  base: '/lp-florianopolis-odontologia-premium',
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'always' },
  image: { responsiveStyles: false },
});
