// Merges the documentation (Astro, dist-site) with the demo and the playground (Vite, dist-demo).
// The paths don't overlap: the demo takes / and /playground.html; the documentation, /componentes/, /empezar/ and /en/.
import { cpSync, existsSync, rmSync } from 'node:fs';

if (!existsSync('dist-demo/index.html')) throw new Error('Falta dist-demo: ejecuta antes npm run build:demo');
// force: false leaves the files already there untouched (those from demo/public, which Astro also copies)
cpSync('dist-site', 'dist-demo', { recursive: true, force: false });
rmSync('dist-site', { recursive: true });
console.log('Documentación copiada en dist-demo');
