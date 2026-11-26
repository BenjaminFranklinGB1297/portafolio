# Portafolio personal con SvelteKit — Setup y arquitectura (Ubuntu)

> **Estado: concluido.** Este documento describe el proyecto tal como está hoy.
> `npm run lint`, `npm run check` y `npm run build` pasan sin errores.
> Si algo no coincide con el código, manda el código: este archivo es la referencia,
> no una tarea pendiente.

## 1. Arquitectura del sitio

El sitio tiene **cuatro secciones**:

| Sección | Rol | Tipo de contenido |
|---|---|---|
| `/` (Home) | Ejecutivo, 80/20, para reclutadores | Estático |
| `/labs` | Proyectos y experimentos | Markdown por proyecto (caso de estudio) |
| `/blog` | Hub de contenido (alimenta LinkedIn) | Markdown por post |
| `/behind-the-code` | Perfil humano | Estático + galería |

Decisiones clave:

- **No existe `/feedback`.** Los testimonios curados (GAVI y otros) pueden ir más adelante
  como una franja corta en el Home; no son una sección propia.
- **Los comentarios viven dentro de cada post y de cada proyecto.** Se usa el mismo
  componente `Giscus.svelte` en `/blog/[slug]` y en `/labs/[slug]`, porque Giscus mapea por
  ruta (`data-mapping="pathname"`). Cada post y cada proyecto tienen su propio hilo.
- **`/labs` se escribe como caso de estudio**: problema, solución, stack y resultado.
  Al ser Markdown procesado con mdsvex, cuando un proyecto lo amerite se pueden insertar
  componentes de Svelte (diagramas, demos pequeñas) sin cambiar de sistema.
- **Los dos primeros posts de `/blog` forman una serie sobre criterio de ingeniería:**
  evolución del producto y decisión de qué construir. Antes formaban una página estática aparte.
- Posts y proyectos comparten el mismo patrón de carga desde Markdown, pero viven en
  carpetas separadas (`content/posts` y `content/projects`).

Flujo de contenido: escribes el Markdown → se publica en `/blog/slug` o `/labs/slug` →
publicas el resumen en LinkedIn → los comentarios vuelven al post o proyecto.

## 2. Estructura actual del proyecto

```
portafolio/
├── docs/
│   └── setup.md
├── src/
│   ├── app.html
│   ├── app.css                      # Tailwind + tokens de tema (oscuro/azul hielo metálico)
│   ├── app.d.ts
│   ├── lib/
│   │   ├── assets/
│   │   │   ├── favicon.svg
│   │   │   ├── blog/                # Covers SVG locales del listado
│   │   │   └── icons/stack/         # Iconos SVG del Home
│   │   ├── components/
│   │   │   ├── layout/              # Header, Footer
│   │   │   ├── blog/                # Giscus y NextRead
│   │   │   └── diagrams/            # Diagramas Svelte embebidos en Markdown
│   │   ├── content/
│   │   │   ├── posts/               # *.md  (blog)
│   │   │   └── projects/            # *.md  (labs / casos de estudio)
│   │   ├── utils/
│   │   │   ├── posts.ts             # Carga/orden/filtro de posts
│   │   │   └── projects.ts          # Carga/orden/filtro de proyectos
│   │   ├── index.ts
│   │   └── types.ts
│   └── routes/
│       ├── +layout.svelte
│       ├── +layout.ts               # prerender = true
│       ├── +page.svelte             # Home
│       ├── labs/
│       │   ├── +page.svelte         # Listado de proyectos
│       │   ├── +page.ts
│       │   └── [slug]/{+page.ts,+page.svelte}
│       ├── blog/
│       │   ├── +page.svelte         # Listado de posts
│       │   ├── +page.ts
│       │   └── [slug]/{+page.ts,+page.svelte}
│       ├── behind-the-code/+page.svelte
│       └── rss.xml/+server.ts
├── static/
│   ├── robots.txt
│   ├── cv/                          # CV en PDF (opcional)
│   └── images/
│       ├── placeholder.png          # Fallback de miniaturas
│       ├── profile.png              # Foto personal del home
│       ├── blog/<slug>.png          # Miniatura de cada post
│       └── labs/
│           ├── <slug>.png           # Miniatura de cada lab
│           └── <slug>/*.png         # Fotos del anexo
├── vite.config.ts                   # Config de SvelteKit 3 (mdsvex incluido aquí)
├── tsconfig.json
├── package.json
└── .gitignore
```

## 3. Setup en Ubuntu

### 3.1 Prerrequisitos

```bash
sudo apt update && sudo apt install -y git curl build-essential
```

Instala Node con **nvm** (evita problemas de permisos y permite cambiar de versión):

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
source ~/.bashrc
nvm install --lts
nvm use --lts
node -v && npm -v
```

### 3.2 Crear el proyecto

```bash
npx sv create portafolio
```

Respuestas usadas:

- Template: **SvelteKit minimal**
- Type checking: **TypeScript**
- Add-ons: **eslint**, **tailwindcss** (con `@tailwindcss/typography`), **mdsvex**
- Package manager: **npm**

Dependencias extra de contenido:

```bash
npm install -D rehype-slug rehype-autolink-headings rehype-pretty-code shiki
```

### 3.3 Desarrollo

```bash
npm run dev          # http://localhost:5173
npm run dev -- --open
```

## 4. Configuración base (SvelteKit 3)

> **Importante:** SvelteKit 3 ya **no usa `svelte.config.js`**. La configuración
> (adapter, preprocess de mdsvex, extensiones) va dentro de `sveltekit()` en
> `vite.config.ts`. Y `$lib` fue reemplazado por `#lib`.

### 4.1 `vite.config.ts`

```ts
import { mdsvex } from 'mdsvex';
import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';

const mdsvexOptions = {
	extensions: ['.md'],
	rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: 'wrap' }]]
} as unknown as import('mdsvex').MdsvexOptions;

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter(),
			preprocess: [mdsvex(mdsvexOptions)],
			extensions: ['.svelte', '.md']
		})
	]
});
```

> El `as unknown as` evita un choque de tipos entre las versiones de `unist` que usan
> `mdsvex` y `rehype-*`. No cambia el comportamiento en tiempo de ejecución.

Si el portafolio será 100% estático, cambia `@sveltejs/adapter-auto` por
`@sveltejs/adapter-static`. En Vercel/Netlify, `adapter-auto` funciona sin cambios.

### 4.2 Alias `#lib`

El alias se define en `package.json` (lo genera el proyecto):

```json
"imports": {
  "#lib": "./src/lib/index.ts",
  "#lib/*": "./src/lib/*"
}
```

Y en `tsconfig.json` para que TypeScript también lo resuelva:

```json
"paths": {
  "#lib": ["./src/lib/index.ts"],
  "#lib/*": ["./src/lib/*"]
}
```

Usa `#lib/...` en todos los imports. **`$lib` ya no existe.**

### 4.3 `src/app.css` (Tailwind 4 + tema oscuro/azul hielo metálico)

```css
@import 'tailwindcss';
@plugin '@tailwindcss/typography';

@theme {
  --color-bg: #0b0d10;
  --color-surface: #14181d;
  --color-border: #232a32;
  --color-text: #e6e8eb;
  --color-heading: #f6f1e7;
  --color-muted: #8b949e;
  --color-accent: #A7C4D8;
  --color-accent-highlight: #E3EFF7;
  --color-accent-shadow: #6B8BA4;
  --color-accent-deep: #526D82;
  --color-accent-soft: rgb(167 196 216 / 0.12);
  --color-on-accent: #0b0d10;
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}

@utility metallic {
  background-image: linear-gradient(
    135deg,
    var(--color-accent-shadow) 0%,
    var(--color-accent) 30%,
    var(--color-accent-highlight) 50%,
    var(--color-accent) 70%,
    var(--color-accent-deep) 100%
  );
}

html { background: var(--color-bg); color: var(--color-text); }
```

### 4.4 `src/routes/+layout.svelte`

```svelte
<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Header from '#lib/components/layout/Header.svelte';
	import Footer from '#lib/components/layout/Footer.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Header />
<main class="mx-auto max-w-5xl px-4 py-10">
	{@render children()}
</main>
<Footer />
```

### 4.5 `src/routes/+layout.ts`

```ts
export const prerender = true;
```

## 5. Sistema de contenido (blog y labs)

### 5.1 Tipos — `src/lib/types.ts`

```ts
export type PostMeta = {
  title: string;
  date: string;
  summary: string;
  tags: string[];
  draft?: boolean;
};

export type Post = PostMeta & { slug: string };

export type ProjectMeta = {
  title: string;
  date: string;
  summary: string;
  stack: string[];
  tags?: string[];
  draft?: boolean;
};

export type Project = ProjectMeta & { slug: string };
```

### 5.2 Carga de posts — `src/lib/utils/posts.ts`

```ts
import type { Post, PostMeta } from '#lib/types';

export function getPosts(): Post[] {
  const files = import.meta.glob('/src/lib/content/posts/*.md', { eager: true });

  return Object.entries(files)
    .map(([path, mod]) => {
      const slug = path.split('/').pop()!.replace('.md', '');
      const metadata = (mod as { metadata: PostMeta }).metadata;
      return { slug, ...metadata } as Post;
    })
    .filter((post) => !post.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
```

### 5.3 Carga de proyectos — `src/lib/utils/projects.ts`

Mismo patrón, leyendo `/src/lib/content/projects/*.md` y devolviendo `Project[]`.

```ts
import type { Project, ProjectMeta } from '#lib/types';

export function getProjects(): Project[] {
  const files = import.meta.glob('/src/lib/content/projects/*.md', { eager: true });

  return Object.entries(files)
    .map(([path, mod]) => {
      const slug = path.split('/').pop()!.replace('.md', '');
      const metadata = (mod as { metadata: ProjectMeta }).metadata;
      return { slug, ...metadata } as Project;
    })
    .filter((project) => !project.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}
```

### 5.4 Formato de un post — `src/lib/content/posts/mi-post.md`

```markdown
---
title: Arquitectura multi-tenant para un marketplace de autopartes
date: 2026-10-21
summary: Cómo separé catálogos y marcas con Django Ninja y PostgreSQL.
tags: [arquitectura, django, automotriz]
draft: false
---

## El problema

Contenido en **Markdown**, con código resaltado:
```

### 5.5 Formato de un proyecto — `src/lib/content/projects/mi-proyecto.md`

```markdown
---
title: Marketplace multi-tenant de autopartes
date: 2026-10-21
summary: Catálogos y marcas aislados por tenant con Django Ninja y PostgreSQL.
stack: [Django, Django Ninja, PostgreSQL, Docker]
tags: [arquitectura, automotriz]
draft: false
---

## Problema
## Solución
## Stack
## Resultado
```

Al ser mdsvex, dentro del Markdown puedes importar y usar componentes de Svelte
(diagramas interactivos, demos pequeñas, etc.).

### 5.6 Listado — `/blog` y `/labs`

`src/routes/blog/+page.ts`:

```ts
import { getPosts } from '#lib/utils/posts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ data }) => ({ ...data, posts: getPosts() });
```

`src/routes/labs/+page.ts`:

```ts
import { getProjects } from '#lib/utils/projects';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ data }) => ({ ...data, projects: getProjects() });
```

Ambos listados tienen un `+page.server.ts` que usa `getListingCovers(kind)` para leer
`static/images/blog/` y `static/images/labs/` durante el prerender. El load universal propaga
ese resultado con `{ ...data, ... }`. Para añadir una miniatura solo copia un PNG con el slug
exacto (`static/images/blog/mi-post.png`, `static/images/labs/mi-lab.png`); si no existe, se
usa `static/images/placeholder.png`. Las dos listas comparten las mismas dimensiones: 64×96 px
en móvil y 80×144 px desde `sm`, con `object-cover`.

Las páginas `+page.svelte` listan el contenido y enlazan con
`resolve('/blog/[slug]', { slug })` o `resolve('/labs/[slug]', { slug })` (regla
`svelte/no-navigation-without-resolve` de ESLint).

### 5.7 Post individual

`src/routes/blog/[slug]/+page.ts`:

```ts
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
  try {
    const post = await import(`../../../lib/content/posts/${params.slug}.md`);
    return { content: post.default, meta: post.metadata };
  } catch {
    error(404, 'Post no encontrado');
  }
};
```

`src/routes/blog/[slug]/+page.svelte`:

```svelte
<script lang="ts">
  import Giscus from '#lib/components/blog/Giscus.svelte';
  import BackLink from '#lib/components/layout/BackLink.svelte';
  import type { PageData } from './$types';

  let { data }: { data: PageData } = $props();
  const Content = $derived(data.content);
</script>

<svelte:head>
  <title>{data.meta.title}</title>
  <meta name="description" content={data.meta.summary} />
</svelte:head>

<div class="border-b border-border pb-10">
  <BackLink route="/blog" label="Volver al blog" />
  <h1>{data.meta.title}</h1>
  <p>{data.meta.summary}</p>
</div>

<article class="prose max-w-none py-12 sm:py-16">
  <Content />
</article>

<Giscus />
```

`/labs/[slug]` usa exactamente el mismo patrón: carga
`../../../lib/content/projects/${params.slug}.md`, muestra el `stack`, añade el anexo
fotográfico y termina con `<Giscus />`. Ambos detalles usan `BackLink.svelte` para volver a
su listado con el mismo estilo; en labs se pasa `route="/labs"`.

### 5.8 Anexo fotográfico en labs

Las fotos se suben a `static/images/labs/<slug>/`, donde `<slug>` es el mismo nombre del
`.md` en `src/lib/content/projects/`. Se sirven en `/images/labs/<slug>/...`. Usa archivos
`.webp` con nombres `NN-descripcion.webp` (p. ej. `01-catalogo.webp`) para que el orden sea
predecible. La carpeta puede contener también `.png` o `.jpg`.

`src/routes/labs/[slug]/+page.server.ts` lee esa carpeta durante el prerender, ordena los
archivos y devuelve `photos` con `src`, `alt` y `caption`. Como el lab también tiene un
`+page.ts` universal, ese load propaga los datos con `{ ...data, content, meta }`.
El pie de foto se deriva del nombre:
se quita el prefijo numérico, se reemplazan guiones por espacios y se capitaliza la primera
letra. Si la carpeta no existe o está vacía, no se muestra nada.

`PhotoAppendix.svelte` pinta las fotos al final del lab, entre el contenido y `<Giscus />`,
en un carrusel `not-prose`: una foto principal, flechas, contador y una tira horizontal de
miniaturas. Al pulsar la foto principal se abre un `<dialog>` a pantalla completa. En el
visor se navega con las flechas del ratón, `←`, `→` o `Esc`, y se cierra con el botón ✕,
la tecla `Esc` o un clic fuera de la imagen. El foco vuelve al botón que abrió el visor y
el scroll del cuerpo queda bloqueado mientras está abierto. No hace falta editar el `.md`
para añadir fotos nuevas.

### 5.9 Comentarios (blog y labs)

`Giscus.svelte` ya no inyecta el script de Giscus: muestra solo una nota discreta
`Comentarios próximamente`. Así se evita el error `giscus is not installed on this repository`
mientras el repositorio de comentarios no esté configurado.

Para reactivarlos, crea un repo público con Discussions activadas, instala la app en
<https://github.com/apps/giscus> y genera los valores en <https://giscus.app/es>. Después
reemplaza `TU_USUARIO`, `TU_REPO_ID`, `TU_CATEGORY_ID` y la categoría por los reales antes de
volver a inyectar `https://giscus.app/client.js`. Con `data-mapping="pathname"`, cada ruta
tiene su propio hilo.

### 5.10 RSS — `src/routes/rss.xml/+server.ts`

Genera el feed desde `getPosts()`. Solo cambia `site` por tu dominio real:

```ts
const site = 'https://tudominio.com';
```

## 6. Páginas estáticas

- **Home** (`src/routes/+page.svelte`): hero ejecutivo con foto personal desde
  `static/images/profile.png`, resumen profesional, bloque de stack por capas con iconos SVG
  locales y un proyecto destacado desde `getProjects()`.
- **`/blog`**: hub con cabecera editorial, cards con miniatura PNG por slug, metadata en mono
  y bloque `NextRead` al final de cada artículo para continuar la lectura.
- **`/labs`**: mismo formato de card con miniatura PNG por slug y anexo fotográfico en el
  detalle.
- **`/behind-the-code`**: perfil humano, galería, lecturas, etc.

## 7. Scripts y verificación

```bash
npm run dev        # desarrollo
npm run build      # build de producción + prerender
npm run preview    # probar el build localmente
npm run check      # svelte-check (tipos)
npm run lint       # eslint
```

Antes de dar un cambio por terminado:

```bash
npm run lint && npm run check && npm run build
```

## 8. Deploy

1. Sube el repo a GitHub.
2. Importa el repo en **Vercel** o **Netlify** (detectan SvelteKit con `adapter-auto`).
3. Configura el dominio.
4. Cada `git push` a `main` despliega automáticamente.

## 9. Checklist final

- [x] Config de SvelteKit 3 en `vite.config.ts` (sin `svelte.config.js`).
- [x] Alias `#lib` en `package.json` y `tsconfig.json` (`$lib` eliminado).
- [x] Tailwind 4 + tema oscuro/azul hielo metálico y layout con Header/Footer.
- [x] Blog Markdown con listado, miniatura PNG, post individual, nota de comentarios y RSS.
- [x] Labs Markdown con listado, miniatura PNG, detalle, stack y anexo fotográfico.
- [x] Home ejecutivo con foto personal y `/behind-the-code` como placeholder.
- [x] `/feedback` eliminado; testimonios quedan para el Home (opcional).
- [x] `lint`, `check` y `build` pasan sin errores.

Con esto no necesitas volver a este documento para arrancar: el proyecto ya está
funcionando. Úsalo solo como referencia de arquitectura.
