# Peticiones de la clase

Cada petición es pequeña y se lanza sobre la rama indicada. Cópiala tal cual
en Claude Code. Después de cada una, prueba el resultado **solo con teclado**
(Tab, Mayús+Tab, Intro, Espacio, Escape, flechas).

## 0 · Sin sistema

**Dónde:** una carpeta vacía, fuera de este repositorio.

```text
Hazme la pantalla «Tu cesta» de una tienda de arte: lista de productos,
un botón para quitar cada uno con confirmación y un selector de cantidad.
```

Qué mirar: ¿el diálogo atrapa el foco? ¿Escape lo cierra? ¿El botón de quitar
dice de qué producto? Repite la petición en otra carpeta: ¿sale igual?

## 1 · Componentes

**Dónde:** rama `main`.

```text
Crea en src/ui el componente Dialogo sobre react-aria-components.
Usa solo los tokens de src/tokens.css. Enséñamelo en App.jsx con un botón
que lo abra.
```

Qué mirar: el foco se queda dentro, Escape cierra y el foco vuelve al botón.
Nadie se lo ha pedido: venía en la pieza.

Resultado preparado: rama `paso-1-piezas`.

## 2 · Reglas

**Dónde:** rama `paso-1-piezas`. Primero **sin** `CLAUDE.md`:

```text
Añade a App.jsx un aviso que se pueda cerrar y un enlace a «Seguir comprando».
```

Qué mirar: ¿ha usado `Boton`? ¿Ha puesto colores a mano? ¿Cómo se llama el
botón de cerrar?

Ahora cambia a `paso-2-reglas` (ya tiene `CLAUDE.md`) y lanza **la misma
petición**. Compara.

## 3 · Intención y criterios

**Dónde:** rama `paso-3-criterios`. Primero pide el plan:

```text
Lee specs/quitar-de-la-cesta.md y dime cómo lo harías.
No escribas archivos todavía.
```

Y después:

```text
Adelante. Al terminar, repasa los criterios uno a uno y dime cuáles has
comprobado y cómo, y cuáles no has podido comprobar.
```

Qué mirar: la lista final. ¿Qué criterios dice que no puede comprobar solo?

Resultado preparado: rama `paso-4-cesta`.

## 4 · Ojos y manos (MCP)

**Dónde:** rama `paso-6-sistema-completo` (ya trae `.mcp.json`). La primera
vez, Claude Code te pedirá permiso para usar los servidores y que inicies
sesión en Figma.

Con la documentación de React Aria:

```text
Necesito un interruptor para «Avísame cuando haya obra nueva».
Consulta la documentación de React Aria antes de escribirlo.
```

Con Figma:

```text
Monta la pantalla «Tu cesta · vacía» de este Figma con los componentes
de src/ui:
https://www.figma.com/design/cG4LQeErHQzHR46VSAhTt2?node-id=282-428
```

Qué mirar: no adivina las propiedades, las consulta. Y usa los mismos tokens
que el diseño porque se llaman igual.

## 5 · Recetas

**Dónde:** rama `paso-5-recetas` o posterior.

```text
Necesito un componente Casilla para aceptar las condiciones de compra.
```

Qué mirar: no le has dicho cómo se crea un componente aquí. Lo sabe por la
skill `nuevo-componente`.

## 6 · Orquestación: uno construye, otro revisa

**Dónde:** rama `paso-6-sistema-completo`.

```text
Pide al agente revisor-accesibilidad que revise src/Cesta.jsx contra
specs/quitar-de-la-cesta.md. Enséñame su tabla y no arregles nada todavía.
```

Y después:

```text
Arregla solo lo de «Para arreglar». Lo de «Para una persona» déjamelo
como lista de pruebas.
```

Qué mirar: quien revisa no es quien ha construido, y no puede tocar
archivos. Lo que solo puede probar una persona queda escrito.

## Para casa

1. Añade cinco reglas de tu producto al `CLAUDE.md`. Cada una se tiene que
   poder comprobar con un sí o un no.
2. Pídele una pantalla nueva.
3. Trae a la sesión 2 **una cosa que haya hecho mal**.
