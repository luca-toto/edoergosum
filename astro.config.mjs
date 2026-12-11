// @ts-check
import { defineConfig } from 'astro/config';

// Bei eigener Domain: site auf die Domain setzen und base entfernen.
export default defineConfig({
  site: 'https://luca-toto.github.io',
  base: '/edoergosum',
});
