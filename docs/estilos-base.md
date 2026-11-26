# Estilos base del portafolio — dirección visual y sistema de diseño

> **Estado: propuesta pendiente de implementar.** Este documento define *cómo debe verse*
> el sitio. Hoy el código sigue el tema oscuro/azul hielo metálico descrito en `docs/setup.md`; cuando
> haya divergencia entre ambos, manda este documento para la capa visual y `setup.md`
> para arquitectura. No implica cambios de código hasta su implementación.

## 1. Dirección y principios

La referencia no es una tienda premium ni una página de lujo editorial: es un portafolio
técnico para reclutadores. Del *quiet luxury* se conservan solo dos cosas: el minimalismo
y una paleta de materiales nobles. El énfasis está en la modernidad.

| Principio | Traducción visual |
|---|---|
| Modernidad | Líneas limpias, jerarquía clara, densidad controlada, sin decoración heredada. |
| Elegancia | Tipografía bien escalada, contraste medido, mucho espacio en blanco, acento único. |
| Profesionalismo | Consistencia, legibilidad y estado visible de interacción en todo componente. |
| Minimalismo | Un elemento interesante por sección; si no aporta jerarquía o significado, se quita. |
| Elementos únicos | Detalles pequeños y repetibles: regla de acento, índices mono, divisores hairline. |
| Animación sutil | El movimiento confirma una acción o guía la mirada; nunca entretiene. |

**No son parte del estilo:** gradientes vistosos, glows, blobs, parallax, bounce/spring,
tarjetas con sombras apiladas, más de una fuente display, ni animaciones en bucle.

## 2. Color y temas

Se definen **dos temas completos** con selector explícito: `dark` y `light`. El estado
inicial se resuelve en este orden: `localStorage` → `prefers-color-scheme` → `dark`.
El valor se aplica como `data-theme` en `<html>` antes del primer pintado.

### 2.1 Tokens semánticos

Los nombres que ya usa el código (`bg`, `surface`, `border`, `text`, `muted`, `accent`)
se conservan para no romper clases existentes. Se añaden solo los que faltan.

| Token | Dark (base actual refinada) | Light (marfil/grafito) | Uso |
|---|---|---|---|
| `--color-bg` | `#0c0d0f` | `#f7f5f0` | Fondo de página |
| `--color-surface` | `#15171a` | `#fffdf8` | Cards, bloques, inputs |
| `--color-surface-2` | `#1c1f23` | `#efece4` | Hover, franjas, código |
| `--color-border` | `#2a2d31` | `#dcd8cd` | Hairlines y bordes por defecto |
| `--color-border-strong` | `#3a3e43` | `#c2bcae` | Bordes en hover/activo |
| `--color-text` | `#f2f0ea` | `#1c1d1a` | Texto de cuerpo |
| `--color-heading` | `#f6f1e7` | `#1c1d1a` | Titulares h1/h2/h3 y encabezados del prose |
| `--color-muted` | `#a19f98` | `#64645e` | Metadata, descripciones, labels |
| `--color-accent` | `#A7C4D8` | `#3F5F73` | Acentos, links, foco |
| `--color-accent-highlight` | `#E3EFF7` | `#E3EFF7` | Brillo del degradado metálico |
| `--color-accent-shadow` | `#6B8BA4` | `#6B8BA4` | Sombra media del degradado |
| `--color-accent-deep` | `#526D82` | `#526D82` | Profundidad del degradado |
| `--color-accent-soft` | `rgb(167 196 216 / 0.12)` | `rgb(63 95 115 / 0.10)` | Fondos de acento discreto |
| `--color-on-accent` | `#0b0d10` | `#fffdf8` | Texto sobre acento sólido |

El acento es **azul hielo metálico**: `#A7C4D8` en dark (10.68:1 sobre `#0b0d10`) y
`#3F5F73` en light (6.23:1 sobre `#f7f5f0`). El efecto metálico se construye con un
degradado de `#6B8BA4` → `#A7C4D8` → `#E3EFF7` → `#A7C4D8` → `#526D82`, disponible
como `@utility metallic` en `app.css`. El degradado se reserva para reglas, marcos y
estados hover; el texto y el foco permanecen en color liso para conservar contraste.

### 2.2 Implementación de tokens en Tailwind 4

- Declarar los tokens del tema dark dentro de `@theme` en `src/app.css` (Tailwind genera
  utilidades como `bg-surface`, `border-border`, `text-accent` a partir de esos nombres).
- Sobrescribir los mismos custom properties en un bloque posterior
  `[data-theme='light'] { --color-bg: …; }`. Las utilidades compilan a `var(--color-*)`,
  así que el override alcanza a todo el árbol sin clases condicionales por componente.
- `html { background: var(--color-bg); color: var(--color-text); }` se mantiene y se
  complementa con `color-scheme: dark` / `light` según tema (afecta a scrollbars y controles).
- Evitar `dark:` de Tailwind: la fuente de verdad es `data-theme`, no `prefers-color-scheme`
  directo. Así el selector del usuario gana siempre.

### 2.3 Selector de tema

- Script mínimo en `src/app.html` que lee `localStorage['theme']`, aplica
  `document.documentElement.dataset.theme` y deja la página lista antes del pintado.
- Componente `ThemeToggle.svelte` (Svelte 5, runes) en el Header: alterna `dark`/`light`,
  persiste en `localStorage` y actualiza `data-theme` mediante `$effect`.
- Etiqueta accesible (`aria-label="Cambiar tema"`), icono simple y `title` con el destino.
- Nota: el repo ya usa `eslint-disable-next-line svelte/no-dom-manipulating` para acceso
  al DOM en `Giscus.svelte`; aplicar el mismo patrón si el lint lo exige.

## 3. Tipografía

`Inter` y `JetBrains Mono` ya están declarados en `@theme`, pero **no se cargan**: hoy el
navegador cae a `system-ui`. Parte de la implementación es servirlos realmente
(recomendado: `@fontsource-variable/inter` + `@fontsource-variable/jetbrains-mono`,
importados desde `app.css`; alternativa: woff2 propios en `static/fonts`).

| Rol | Fuente | Tamaño | Peso | Leading | Tracking |
|---|---|---|---|---|---|
| H1 / hero | Sans | `clamp(2.25rem, 5vw, 3.75rem)` | 600 | 1.05 | `-0.03em` |
| H2 | Sans | `clamp(1.5rem, 3vw, 2.25rem)` | 600 | 1.15 | `-0.02em` |
| H3 | Sans | `1.125–1.25rem` | 600 | 1.3 | `-0.01em` |
| Cuerpo | Sans | `1–1.0625rem` | 400 | 1.6 | normal |
| Small / metadata | Sans | `0.875rem` | 400 | 1.5 | normal |
| Eyebrow / índice | Mono | `0.6875–0.75rem` | 500 | 1.4 | `0.12em`, uppercase |
| Código | Mono | `0.875em` | 400 | 1.6 | normal |

- Máximo ~65 caracteres por línea en párrafos (`max-w-prose`).
- Un solo peso semibold para titulares; negrita solo en contadores o etiquetas cortas.
- El mono se reserva para metadata, stacks, fechas y códigos: es el sello técnico del sitio.

## 4. Espaciado y layout

- Escala base 4px: `1/4px`, `2/8px`, `3/12px`, `4/16px`, `6/24px`, `8/32px`,
  `12/48px`, `16/64px`, `24/96px`. Usar la escala de Tailwind; no valores arbitrarios.
- Contenedor: `mx-auto max-w-5xl px-4 sm:px-6 lg:px-8` (se mantiene el `max-w-5xl` actual).
- Ritmo vertical: `py-12` en móvil y `py-16/24` en desktop por sección; `py-10` inicial
  del `<main>` se puede conservar en móvil y subir a `lg:py-16`.
- Gaps: `gap-2/3` entre chips, `gap-4/6` dentro de cards, `gap-8/12` entre bloques.
- Alinear todo a la misma rejilla; nada de `margin-left` mágicos ni centrados aislados.

## 5. Superficies, bordes y detalles

- **Bordes**: 1px sólido `border-border`; en hover `border-border-strong`. Sin dobles bordes.
- **Radios**: `rounded` (4px) en chips e inputs, `rounded-lg` (8px) en cards; `rounded-full`
  solo en puntos de estado. Evitar `rounded-2xl`/`3xl`.
- **Sombras**: ninguna por defecto. Si hace falta separación del fondo en light, una sola
  sombra muy plana (`0 1px 2px rgb(0 0 0 / 0.04)`). Nunca glows ni sombras coloreadas.
- **Detalles únicos** (elegir uno o dos por sección, repetirlos de forma consistente):
  - Regla de acento metálica de 32×1px sobre el eyebrow de cada sección.
  - Índice mono `01 —`, `02 —` antes del título de sección.
  - Divisor hairline `h-px bg-border` que ocupa el ancho restante junto al título.
  - Patrón de puntos o rejilla al 2–3% de opacidad solo en el hero, nunca en el cuerpo.

## 6. Movimiento

- **Duraciones**: 120–150 ms para color/borde/foco; 180–200 ms para transform;
  280–300 ms para entradas de sección. Nada por encima de 300 ms.
- **Easing**: `cubic-bezier(0.4, 0, 0.2, 1)` para cambios de estado;
  `cubic-bezier(0.2, 0.7, 0.2, 1)` para entradas. Sin `bounce`, `elastic` ni spring.
- **Propiedades permitidas**: `opacity`, `transform` (`translateY` de 6–8px como máximo),
  `color`, `background-color`, `border-color`. Prohibido animar `width`, `height`, `top`,
  `margin` o filtros costosos.
- **Stagger**: hasta 4 elementos, 50–60 ms entre ellos. Si hay más, se agrupan sin stagger.
- **Hooks**: Tailwind `transition-[color,background-color,border-color,opacity,transform]
  duration-150 ease-out motion-reduce:transition-none` para interacción; `fade`/`fly` de
  `svelte/transition` con `duration: 180–300` para entrada/salida.
- **Reduced motion**: respetar `prefers-reduced-motion: reduce` con regla global que anule
  transiciones y animaciones. El contenido debe verse y funcionar igual sin movimiento.

## 7. Recetas de componentes

Clases de referencia, a adaptar con los tokens del apartado 2. Mantienen la forma de las
clases actuales (`rounded border border-border bg-surface p-4`).

| Elemento | Receta base |
|---|---|
| Header | `sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-sm`, interior `mx-auto max-w-5xl px-4` |
| Link de nav | `text-sm text-muted transition-colors duration-150 hover:text-text`; activo `text-text decoration-accent underline-offset-8` |
| Hero | Eyebrow mono + regla de acento, `h1`, lede `max-w-2xl text-muted`, CTA al final |
| Título de sección | `flex items-baseline gap-3` con índice mono, `h2` y divisor `h-px flex-1 bg-border` |
| Card | `group rounded-lg border border-border bg-surface p-6 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-border-strong` |
| Metadata de card | `font-mono text-xs text-muted` |
| Chip / tag | `rounded border border-border px-2 py-0.5 font-mono text-xs text-muted` |
| CTA primario | `inline-flex items-center gap-2 rounded border border-accent px-4 py-2 text-sm font-medium text-accent transition-colors duration-150 hover:bg-accent hover:metallic hover:text-on-accent` |
| Foco | `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent` en todo elemento interactivo |
| Prose (blog/labs) | Artículo `prose max-w-none` con `--tw-prose-*` sobreescrito desde tokens; retirar dependencia de `prose-invert` al ser los tokens los que cambian con el tema |

El toggle de tema se integra en el Header con el mismo tratamiento que los links de nav.
`Giscus.svelte` hoy solo muestra una nota discreta de comentarios; si se reactiva Giscus, debe
recibir el tema activo en `data-theme` en lugar de dejarlo fijo en `dark`.

## 8. Accesibilidad

- Contraste mínimo AA: 4.5:1 para texto normal, 3:1 para texto grande y controles.
- Foco visible siempre; el hover nunca es la única pista de interactividad.
- `lang="es"` en `src/app.html` (hoy está `en`, con contenido en español).
- Revisar el `<meta name="text-scale" content="scale" />` actual: no aporta y debe retirarse.
- El selector de tema no depende del color: icono + etiqueta accesible.
- Landmarks semánticos (`header`, `main`, `footer`) y orden de encabezados sin saltos.

## 9. Orden de implementación sugerido

1. Tokens y overrides de tema en `src/app.css`; limpieza de `src/routes/layout.css`
   (hoy importa Tailwind y no se usa en ningún lugar).
2. Script anti-FOUC y `lang` en `src/app.html`.
3. `ThemeToggle.svelte` y su integración en `Header.svelte`.
4. Carga real de Inter y JetBrains Mono.
5. Aplicación de recetas a Header, Footer, Home, listado/posts de `/blog` y cards de `/labs`.
   `/blog` y `/labs` ya usan cards con miniaturas PNG por slug; `NextRead` sigue en los posts.
6. Customización de `prose` en `app.css` ya aplicada; comentarios como nota discreta hasta
   configurar Giscus con valores reales.
7. Utilidades de motion y regla global de `prefers-reduced-motion`.
8. Verificación manual: alternar tema, recargar (persistencia), forzar tema del SO,
   activar "reducir movimiento" y revisar foco con teclado.

## 10. Verificación

```bash
npm run check
npm run lint
npm run build
```

Además de los tres comandos: comprobar contraste de los tokens con un checker AA,
y revisar que ningún componente use colores literales (`#hex`) fuera de `app.css`.
