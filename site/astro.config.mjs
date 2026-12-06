// @ts-check
import { defineConfig } from 'astro/config';

// Served from the custom domain rainyroot.com (root), so no base path.
export default defineConfig({
  site: 'https://rainyroot.com',
  base: '/',
});
