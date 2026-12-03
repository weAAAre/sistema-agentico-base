---
name: nuevo-componente
description: Crea un componente nuevo del sistema de Arte Norte en src/ui sobre React Aria Components. Úsala cuando haga falta un control que todavía no existe en src/ui (casilla, interruptor, selector, pestañas, aviso…).
---

# Crear un componente nuevo

## 1. Comprueba que hace falta

Mira `src/ui/index.js`. Si ya existe una pieza que sirve, úsala y no crees
otra.

## 2. Elige la base en React Aria

Busca el componente equivalente en `react-aria-components` (por ejemplo
`Checkbox`, `Switch`, `Select`, `Tabs`, `TextField`). Si no hay equivalente,
para y pregunta antes de escribir el comportamiento a mano.

## 3. Escribe la pieza

- `src/ui/Nombre.jsx` y `src/ui/Nombre.css`, con el nombre en español.
- Empieza el archivo con un comentario: para qué sirve, sus propiedades y qué
  resuelve ya React Aria (teclado, foco, lo que anuncia el lector).
- Todo control necesita un nombre: una etiqueta visible, o `etiqueta` con
  `etiquetaOculta`. Sin nombre no se da por terminado.
- Solo tokens de `src/tokens.css`. Los estados, con `data-hovered`,
  `data-focus-visible`, `data-selected` y `data-disabled`.
- El foco se ve siempre: `outline: var(--focus-width) solid var(--color-focus)`.

## 4. Regístrala

Añade la exportación a `src/ui/index.js`.

## 5. Enséñala y di qué has comprobado

- Añade un ejemplo de uso a la pantalla que la necesita.
- `npm run build` sin errores.
- Termina con dos listas: lo que has comprobado tú y lo que tiene que probar
  una persona con teclado y con lector de pantalla.
