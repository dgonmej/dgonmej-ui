---
name: ui-component
description: Crear o modificar componentes Lit de dgonmej-ui (dgonmej-ui-*) con la estetica moderna estilo Apple del proyecto - tokens, gradientes, materiales translucidos, animaciones suaves, modo oscuro y accesibilidad. Usar al anadir un componente nuevo, redisenar uno existente o ajustar sus estilos.
---

# ui-component

Guia para construir componentes de dgonmej-ui. La direccion visual esta en la skill global `ui-design` y las reglas de tokens en `CLAUDE.md`; esta skill es el proceso.

## 1. Antes de escribir codigo

- Tener claro que problema resuelve, donde se usara (web, movil, ambos) y que estados tiene (reposo, hover, pulsado, foco, deshabilitado, cargando, vacio, error).
- Reutilizar patrones de `src/components/` (p. ej. el carrusel compone `dgonmej-ui-button`).
- Si faltan tokens, anadirlos a `src/tokens/tokens.css` con variante oscura.

## 2. Implementar

Partir de `reference/component-template.js`. Reglas:
- Archivo `src/components/<nombre>/dgonmej-ui-<nombre>.js`, clase `DgonmejUi<Nombre>`, `customElements.define('dgonmej-ui-<nombre>', ...)`.
- API publica en `static properties`; datos complejos como propiedades JS, no atributos. `reflect: true` en estados que afecten al estilo (`disabled`, `selected`, `open`).
- Estilos en `static styles` usando siempre `var(--ui-*, fallback)`. Combinar con los compartidos de `src/shared/styles.js` (`hostBase`, `material`, `srOnly`): ``static styles = [hostBase, css`...`]``.
- Iconos con `renderIcon(name)` de `src/shared/icons.js`; si falta uno, anadirlo alli (rejilla 24, trazo 2).
- Si es un control de formulario: `static formAssociated = true` y `ElementInternals.setFormValue()`.
- Si el disparador puede ser un `dgonmej-ui-button`, el estado ARIA se pasa por sus propiedades (`expanded`, `haspopup`, `label`), no como atributos en el host.
- Eventos `CustomEvent('ui-<accion>', { detail, bubbles: true, composed: true })`. Documentarlos en el JSDoc de la clase.
- Semantica nativa primero (`<button>`, `<ul>`, `<table>`); si no, `role`, `tabindex` y manejo de teclado (Enter/Espacio, flechas en listas y carruseles).
- Exponer `::part()` en las piezas que el consumidor pueda querer personalizar.
- Incluir siempre: `:focus-visible`, `@media (hover: hover)`, `@media (prefers-reduced-motion: reduce)` y fallback de `backdrop-filter` si se usa.

## 3. Integrar

- Exportarlo en `src/index.js`.
- Anadir una seccion en `demo/index.html` con todas sus variantes y estados, y registrar sus eventos en el log de la demo.
- Actualizar el README si cambia la API publica.

## 4. Verificar

En la preview `dgonmej-ui-demo` (`/demo/`, oscuro con `data-theme="dark"`), repasar lo que afecte al cambio de `reference/checklist.md`.
