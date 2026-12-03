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

## 1 · Piezas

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

Qué mirar: ¿ha usado `Boton`? ¿Ha puesto colores a mano?

Ahora cambia a `paso-2-reglas` (ya tiene `CLAUDE.md`) y lanza **la misma
petición**. Compara.

## 3 · Intención y criterios

**Dónde:** rama `paso-3-criterios`.

```text
Implementa specs/quitar-de-la-cesta.md.
Al terminar, repasa los criterios uno a uno y dime cuáles has comprobado
y cómo, y cuáles no has podido comprobar.
```

Qué mirar: la lista final. ¿Qué criterios dice que no puede comprobar solo?

Resultado preparado: rama `paso-4-cesta`.

## 4 · Ojos y manos (MCP)

**Dónde:** rama `paso-3-criterios`, con el MCP de Figma conectado.

```text
Monta la pantalla «Tu cesta» de este Figma con los componentes de src/ui:
ENLACE-AL-FRAME
```

Qué mirar: compara con la cesta de la petición 0. El modelo es el mismo.
Lo que ha cambiado es el sistema.

## 5 · Recetas

**Dónde:** rama `paso-5-recetas`.

```text
Necesito un componente Casilla para aceptar las condiciones de compra.
```

Qué mirar: no le has dicho cómo se crea un componente aquí. Lo sabe por la
skill `nuevo-componente`.

## Para casa

1. Añade cinco reglas de tu producto al `CLAUDE.md`. Cada una se tiene que
   poder comprobar con un sí o un no.
2. Pídele una pantalla nueva.
3. Trae a la sesión 2 **una cosa que haya hecho mal**.
