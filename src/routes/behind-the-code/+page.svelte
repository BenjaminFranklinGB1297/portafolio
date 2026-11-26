<script lang="ts">
	import { asset } from '$app/paths';
	import type { AssetPath } from '$app/types';

	const cover = asset('images/behind-the-code/ofice.png' as AssetPath);

	const passions = [
		{
			title: 'Backend que se testea',
			description: 'APIs claras, límites bien definidos y pruebas que permiten cambiar sin miedo.'
		},
		{
			title: 'Procesos de negocio',
			description: 'Entender procesos operativos, patrones y problemas antes de escribir la primera línea.'
		},
		{
			title: 'Odoo ERP',
			description: 'Customizaciones que respetan el modelo de negocio en lugar de pelear contra él.'
		},
		{
			title: 'IA con datos reales',
			description: 'RAG y agentes útiles cuando se conectan a la operación, no cuando prometen demasiado.'
		},

		{
			title: 'Aprender en público',
			description: 'Publicar experimentos pequeños, medibles y reutilizables.'
		},
		{
			title: 'Gym y calistenia',
			description: 'Mantenerme fuerte y saludable para estar lúcido durante mis proyectos y siempre.'
		}
	];

	const photos = [
		{
			src: asset('images/behind-the-code/1960-chevrolet-corvette.png' as AssetPath),
			alt: 'Imagen complementaria',
			caption: '01 — En contexto'
		}
	];
</script>

<svelte:head>
	<title>Behind the code</title>
	<meta
		name="description"
		content="La persona detrás del código: biografía, intereses profesionales y fotografías."
	/>
</svelte:head>

<section class="border-b border-border pb-10 sm:pb-12">

	<h1 class="mt-6 max-w-3xl text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-heading">
		Behind the <span class="text-accent">code.</span>
	</h1>

	<p class="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
		Ingeniería, procesos y personas. Una mirada a quien escribe el código que sostiene la operación.
	</p>
</section>

<section class="border-b border-border py-14 sm:py-20">
	<div class="flex items-center gap-3">
		<span class="h-px w-8 bg-accent metallic" aria-hidden="true"></span>
		<h2 class="font-mono text-xs uppercase tracking-[0.18em] text-accent">01 — Biografía</h2>
		<span class="h-px flex-1 bg-border" aria-hidden="true"></span>
	</div>

	<div class="mt-9 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
		<div>
			<figure class="max-w-sm">
				<div class="metallic rounded-lg p-px">
					<div class="rounded-[8px] bg-surface p-1">
						<img
							src={cover}
							alt="Imagen de portada"
							class="aspect-[3/4] w-full rounded-md bg-bg object-cover"
						/>
					</div>
				</div>
				<figcaption class="mt-3 px-1 font-mono text-xs text-muted">
					Imagen de portada.
				</figcaption>
			</figure>

			<dl class="mt-8 space-y-6 font-mono text-xs">
				<div>
					<dt class="uppercase tracking-[0.16em] text-muted">Nombre</dt>
					<dd class="mt-1.5 leading-relaxed text-text">Franklin Erik</dd>
				</div>
				<div>
					<dt class="uppercase tracking-[0.16em] text-muted">Origen</dt>
					<dd class="mt-1.5 leading-relaxed text-text">Ingeniería mecatrónica</dd>
				</div>
				<div>
					<dt class="uppercase tracking-[0.16em] text-muted">Trabajo</dt>
					<dd class="mt-1.5 leading-relaxed text-text">Sistemas empresariales, de extremo a extremo</dd>
				</div>
				<div>
					<dt class="uppercase tracking-[0.16em] text-muted">Herramientas</dt>
					<dd class="mt-1.5 leading-relaxed text-text">Python · Django · PostgreSQL · Docker · Odoo</dd>
				</div>
				<div>
					<dt class="uppercase tracking-[0.16em] text-muted">Dirección</dt>
					<dd class="mt-1.5 leading-relaxed text-text">IA aplicada a operaciones reales</dd>
				</div>
			</dl>
		</div>

		<div class="max-w-prose space-y-5 text-base leading-relaxed text-muted">
			<p>
				Estudié Ingeniería Mecatrónica y fue allí donde descubrí mi verdadera pasión: 
				la programación y la inteligencia artificial, un interés que nació cuando OpenAI 
				aún era una organización abierta.
			</p>
			<p>
				Sé que construir sistemas mecatrónicos complejos no es tarea fácil, 
				pero es un proceso fascinante. Hoy dedico mi energía a perfeccionar mis habilidades 
				en desarrollo de software e IA porque estoy convencido de que es un pilar o nucleo
				de la robótica moderna. Mi meta es llevar este conocimiento al mundo físico: desde robots 
				conectados a la nube hasta sistemas capaces de interpretar su entorno mediante visión artificial y procesamiento de lenguaje.
			</p>
			<p>
				"Unir los puntos" de Steve Jobs. 
				Confío en que todo lo que aprendo y construyo hoy en el mundo del software es la preparación exacta para los desafíos tecnológicos que lideraré mañana.
			</p>
		</div>
	</div>
</section>

<section class="border-b border-border py-14 sm:py-20">
	<div class="flex items-center gap-3">
		<span class="h-px w-8 bg-accent metallic" aria-hidden="true"></span>
		<h2 class="font-mono text-xs uppercase tracking-[0.18em] text-accent">02 — Lo que me apasiona</h2>
		<span class="h-px flex-1 bg-border" aria-hidden="true"></span>
	</div>

	<ul class="mt-9 grid gap-x-12 gap-y-7 sm:grid-cols-2">
		{#each passions as passion, index (passion.title)}
			<li class="flex gap-4 border-t border-border pt-4">
				<span class="metallic mt-2 size-1.5 shrink-0 rounded-full" aria-hidden="true"></span>
				<div>
					<p class="font-mono text-xs uppercase tracking-[0.16em] text-muted">
						{String(index + 1).padStart(2, '0')}
					</p>
					<h3 class="mt-1.5 text-base font-medium text-heading">{passion.title}</h3>
					<p class="mt-1.5 text-sm leading-relaxed text-muted">{passion.description}</p>
				</div>
			</li>
		{/each}
	</ul>
</section>

<section class="py-14 sm:py-20">
	<div class="flex items-center gap-3">
		<span class="h-px w-8 bg-accent metallic" aria-hidden="true"></span>
		<h2 class="font-mono text-xs uppercase tracking-[0.18em] text-accent">03 — Galería</h2>
		<span class="h-px flex-1 bg-border" aria-hidden="true"></span>
	</div>

	<div class="mt-9 grid gap-4 sm:grid-cols-2">
		{#each photos as photo (photo.caption)}
			<figure class="rounded-lg border border-border bg-surface p-2 transition-colors duration-150 hover:border-accent/50">
				<img
					src={photo.src}
					alt={photo.alt}
					loading="lazy"
					decoding="async"
					class="aspect-[4/3] w-full rounded-md bg-bg object-cover"
				/>
				<figcaption class="px-1 pb-1 pt-3 font-mono text-xs text-muted">{photo.caption}</figcaption>
			</figure>
		{/each}
	</div>
</section>
