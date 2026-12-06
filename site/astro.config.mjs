// @ts-check
import { defineConfig } from 'astro/config';

// NOTE: while the site lives at rainyroot.github.io/offsec-vault we need the base path.
// When the custom domain rainyroot.dev is connected, change to:
//   site: 'https://rainyroot.dev',
//   base: '/',
export default defineConfig({
  site: 'https://rainyroot.github.io',
  base: '/offsec-vault',
});
