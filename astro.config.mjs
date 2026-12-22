import { defineConfig } from 'astro/config';

/**
 * Library documentation (UI-08, UI-09): one page per component, in Spanish and in English.
 * It lives alongside the Vite demo and playground: `npm run build:site` builds both and merges the output
 * into dist-demo (what is uploaded to ui.dgonmej.com).
 */
export default defineConfig({
  site: 'https://ui.dgonmej.com',
  srcDir: './site',
  // Favicons, robots.txt and social image: the same as the demo (when merging, they are not duplicated)
  publicDir: './demo/public',
  outDir: './dist-site',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Same folder as the demo: nginx serves it with immutable caching
    assets: 'assets',
  },
  vite: {
    build: {
      // The CSP of ui.dgonmej.com is script-src 'self': no inline scripts
      assetsInlineLimit: 0,
      target: 'es2022',
    },
  },
});
