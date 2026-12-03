# Sistema agéntico base · Arte Norte

Repositorio del curso en vivo **«Cómo montar un sistema agéntico accesible»**
de weAAAre. Es una tienda de arte ficticia, Arte Norte, sobre la que montamos
paso a paso todo lo que necesita un agente para trabajar como lo haría tu
equipo.

- React + Vite
- [React Aria Components](https://react-spectrum.adobe.com/react-aria/): el
  comportamiento y la accesibilidad de cada componente ya vienen hechos
- Tokens propios en `src/tokens.css`

## Las ramas

Cada rama añade una pieza del sistema. Puedes saltar a cualquiera.

| Rama | Qué añade | Pieza del sistema |
|---|---|---|
| `main` | Proyecto vacío con tokens y datos | Punto de partida |
| `paso-1-piezas` | `Boton`, `Dialogo` y `CampoCantidad` sobre React Aria | Piezas |
| `paso-2-reglas` | `CLAUDE.md` con las reglas de la casa | Reglas |
| `paso-3-criterios` | Especificación de «Quitar de la cesta» con criterios | Intención |
| `paso-4-cesta` | La pantalla «Tu cesta» terminada | Resultado |
| `paso-5-recetas` | Skill «nuevo componente» | Recetas |

## Cómo usarlo con Claude Code

1. Abre Claude → pestaña **Code** → sesión nueva en tu carpeta de proyectos.
2. Escríbele:

   ```text
   Clona aquí el repositorio https://github.com/weAAAre/sistema-agentico-base,
   instala lo que haga falta y ábreme la página en el navegador.
   ```

3. Para cambiar de paso: «Cámbiame a la rama paso-2-reglas».

Las peticiones que usamos en clase están en [PETICIONES.md](PETICIONES.md).

## Por tu cuenta

```bash
npm install
```

```bash
npm run dev
```
