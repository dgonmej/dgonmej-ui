// Junta la documentación (Astro, dist-site) con la demo y el playground (Vite, dist-demo).
// Las rutas no se pisan: la demo ocupa / y /playground.html; la documentación, /componentes/, /empezar/ y /en/.
import { cpSync, existsSync, rmSync } from 'node:fs';

if (!existsSync('dist-demo/index.html')) throw new Error('Falta dist-demo: ejecuta antes npm run build:demo');
// force: false deja intactos los archivos que ya están (los de demo/public, que Astro también copia)
cpSync('dist-site', 'dist-demo', { recursive: true, force: false });
rmSync('dist-site', { recursive: true });
console.log('Documentación copiada en dist-demo');
