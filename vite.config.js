import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.js'),
      formats: ['es'],
      fileName: () => 'dgonmej-ui.js',
    },
    rollupOptions: {
      // Lit is not bundled: it is a dependency and whoever installs the library resolves it,
      // so a site that also uses Lit doesn't load it twice.
      external: [/^lit(\/|$)/, /^@lit\//],
    },
  },
});
