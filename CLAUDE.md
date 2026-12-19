# dgonmej-ui

Librería de Web Components con Lit (Shadow DOM, tokens `--ui-*`, prefijo `dgonmej-ui-`, eventos `ui-*`). Detalle en `README.md`.

- Local: `npm run dev` (:5173, ruta `/demo/`) y `npm run dev:docs` (:4340). Comprobar: `npm run build`, `npm run build:site`, `npm run test:e2e`.
- Para crear o modificar un componente: skill `ui-component`. Dirección visual: skill global `ui-design`.
- Todo valor visual sale de `src/tokens/tokens.css` con `var(--ui-*, fallback)`. Nada de colores, tamaños, radios ni duraciones sueltos en los componentes.
- Si falta un token, se añade a `tokens.css` con su variante oscura (tanto en `[data-theme="dark"]` como en `prefers-color-scheme: dark`); no se inventa en el componente.
- Los fallbacks de `var()` deben coincidir con el valor claro del token, para que la librería funcione sin importar `tokens.css`.
- Familias de tokens: `--ui-color-*`, `--ui-gradient-*`, `--ui-material-*`, `--ui-space-*`, `--ui-font-*`, `--ui-radius-*`, `--ui-shadow-*`, `--ui-ease-*`, `--ui-duration-*`.
- Despliegue: la web (ui.dgonmej.com), a mano (skill `deploy`); el paquete de npm lo publica Diego.
