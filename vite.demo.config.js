import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { copyFileSync, mkdirSync } from 'node:fs';

/**
 * Builds the demo and the playground as a static site (ui.dgonmej.com).
 * Unlike the library, Lit is included here: it is a final page.
 */
export default defineConfig({
  root: resolve(__dirname, 'demo'),
  base: '/',
  plugins: [
    {
      // The sample assets (avatar, audio and cover) are used in component attributes that
      // Vite doesn't process: they are copied as is
      name: 'copiar-recursos-demo',
      closeBundle() {
        const out = resolve(__dirname, 'dist-demo');
        mkdirSync(resolve(out, 'audio'), { recursive: true });
        for (const f of ['avatar.png', 'audio/sample.m4a', 'audio/cover.jpg']) copyFileSync(resolve(__dirname, 'demo', f), resolve(out, f));
      },
    },
  ],
  build: {
    // The demo uses top-level await (current browsers)
    target: 'es2022',
    outDir: resolve(__dirname, 'dist-demo'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'demo/index.html'),
        playground: resolve(__dirname, 'demo/playground.html'),
      },
    },
  },
});
