# Sistema agéntico base · Arte Norte

Repositorio del curso en vivo **«Cómo montar un sistema agéntico accesible»**
de weAAAre. Es una tienda de arte ficticia, Arte Norte, sobre la que montamos
paso a paso todo lo que necesita un agente para trabajar como lo haría tu
equipo.

- React + Vite
- [React Aria Components](https://react-aria.adobe.com/): el comportamiento y
  la accesibilidad de cada componente ya vienen hechos
- Tokens en `src/tokens.css`, con los mismos nombres que las variables del
  [Figma de Arte Norte](https://www.figma.com/design/cG4LQeErHQzHR46VSAhTt2)

## Un sistema agéntico son carpetas y archivos de texto

Así queda al final (rama `paso-6-sistema-completo`):

```text
CLAUDE.md                        Reglas de la casa: lo que vale siempre
specs/                           Intención: qué queremos y «hecho cuando»
src/tokens.css                   Componentes: el aspecto (viene de Figma)
src/ui/                          Componentes: el comportamiento (React Aria)
.mcp.json                        Ojos y manos: Figma y la documentación de React Aria
.claude/skills/nuevo-componente  Recetas: cómo se hace lo que se repite
.claude/agents/revisor-…         Orquestación: un segundo agente que revisa
.claude/settings.json            Límites: qué puede hacer sin preguntar
```

Nada de esto es código difícil. Ábrelos: se leen como un documento.

## Las ramas

Cada rama añade una pieza. Puedes saltar a cualquiera.

| Rama | Qué añade | Pieza del sistema |
|---|---|---|
| `main` | Proyecto vacío con tokens y datos | Punto de partida |
| `paso-1-piezas` | `Boton`, `Dialogo` y `CampoCantidad` sobre React Aria | Componentes |
| `paso-2-reglas` | `CLAUDE.md` | Reglas |
| `paso-3-criterios` | Especificación de la cesta con diez criterios | Intención |
| `paso-4-cesta` | La pantalla «Tu cesta» terminada | Resultado |
| `paso-5-recetas` | Skill «nuevo componente» | Recetas |
| `paso-6-sistema-completo` | MCP, permisos y un agente revisor | Ojos y manos, límites, orquestación |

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
