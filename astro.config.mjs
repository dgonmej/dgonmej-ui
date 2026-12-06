import { defineConfig } from 'astro/config';

/**
 * Documentación de la librería (UI-08, UI-09): una página por componente, en español y en inglés.
 * Convive con la demo y el playground de Vite: `npm run build:site` compila los dos y junta la salida
 * en dist-demo (lo que se sube a ui.dgonmej.com).
 */
export default defineConfig({
  site: 'https://ui.dgonmej.com',
  srcDir: './site',
  // Favicons, robots.txt e imagen social: los mismos que la demo (al juntar, no se duplican)
  publicDir: './demo/public',
  outDir: './dist-site',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Misma carpeta que la demo: nginx la sirve con caché inmutable
    assets: 'assets',
  },
  vite: {
    build: {
      // La CSP de ui.dgonmej.com es script-src 'self': nada de scripts en línea
      assetsInlineLimit: 0,
      target: 'es2022',
    },
  },
});
