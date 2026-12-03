# Arte Norte

Tienda de arte en línea. React + Vite + React Aria Components.

## Componentes

- Usa siempre los componentes de `src/ui` (se importan desde `./ui`).
- Si falta uno, créalo en `src/ui` sobre `react-aria-components`. Nunca
  escribas desde cero el comportamiento de un control.
- Nunca pongas `onClick` en un `div` o un `span`. Para una acción, `Boton`;
  para ir a otra página, un enlace.

## Estilo

- Solo colores, espacios y tamaños de `src/tokens.css`. Ningún valor suelto
  (`#fff`, `12px`) en los componentes.
- Los estados se estilan con los atributos de React Aria (`data-hovered`,
  `data-focus-visible`, `data-disabled`), no con `:hover` ni `:focus`.
- El foco siempre se ve: `outline: var(--focus-width) solid var(--color-focus)`.

## Texto

- Interfaz en español de España.
- Cada botón dice la acción y sobre qué: «Quitar de la cesta: Arco», no
  «Quitar» ni «Aceptar».
- Los cambios que no mueven el foco (añadir, quitar, error) se anuncian.

## Antes de dar algo por terminado

- `npm run build` termina sin errores.
- Di qué has comprobado y qué no has podido comprobar tú.
