# AcademiaTec En Línea · Demo de componentes accesibles (U2-S3)

Proyecto de demostración de la asignatura **DSOF-P3-02 Desarrollo Web con Enfoque en UX** (ISTCGE), Unidad 2, semana 3: navegación, componentes accesibles y transiciones.

> AcademiaTec es un caso simulado exclusivamente con fines formativos.

**Demo en línea:** https://hidev1102024.github.io/academiatec-ux-demo/ (se publica sola con GitHub Actions en cada push a `main`).

## Qué se muestra

| Sección | Archivo | Idea clave |
|---|---|---|
| 1. Navegación | `src/demos/NavigationDemo.tsx` | Menú adaptable con `aria-expanded`, migas de pan con `aria-current="page"` y búsqueda con sugerencias que anuncia los resultados con `role="status"`. |
| 2. Tooltips | `src/demos/TooltipDemo.tsx`, `src/components/InfoHint.tsx` | Interfaz limpia con ayuda bajo demanda. Botones solo con ícono llevan `aria-label`. En el celular se usa Popover, porque el Tooltip no abre al tocar. Lo esencial nunca se esconde en un tooltip. |
| 3. Acordeón | `src/demos/FaqDemo.tsx` | Preguntas frecuentes con Radix Accordion: botón real, `aria-expanded`, teclado. |
| 3b. Modal | `src/demos/TermsDialogDemo.tsx` | Radix Dialog: Escape cierra, el foco queda dentro y vuelve al botón al cerrar. |
| 4. Microinteracciones | `src/demos/MicroDemo.tsx` | Motion con `reducedMotion="user"`. Comparación de animar `height` frente a `opacity` y `transform`. |

Los componentes de `src/components/ui` siguen el estilo de [shadcn/ui](https://ui.shadcn.com/) sobre Radix. El acordeón de shadcn anima `height` por defecto; aquí se cambió a `opacity` y `transform` para no forzar el recálculo del diseño en cada cuadro.

## Cómo ejecutarlo

Requisitos: Node.js 20 o superior.

```bash
npm install
npm run dev
```

Abra la dirección que muestra la terminal (normalmente `http://localhost:5173`).

## Pruebas sugeridas en clase

1. Recorra toda la página solo con el teclado: `Tab`, `Shift+Tab`, `Enter`, `Espacio` y `Escape`.
2. Active el lector de pantalla (NVDA en Windows o VoiceOver en macOS) y escuche los botones solo con ícono.
3. En DevTools, abra **Rendering → Paint flashing** y compare los dos paneles de la sección 4.
4. Active **Rendering → Emulate CSS media feature prefers-reduced-motion: reduce** y repita las microinteracciones.
5. Use el modo de dispositivo móvil de DevTools para ver el menú adaptable y el Popover.

## Tecnologías

React 19, TypeScript, Vite, Tailwind CSS 4, Radix UI (`radix-ui`), Motion y Lucide.

## Nota para la entrega de la Práctica 2

Este proyecto sirve para explicar los conceptos. La entrega de la Práctica 2 se hace según la guía práctica de la unidad.
