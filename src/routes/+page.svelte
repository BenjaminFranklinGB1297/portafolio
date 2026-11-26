<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import type { AssetPath } from '$app/types';
	import { getProjects } from '#lib/utils/projects';
	import python from '#lib/assets/icons/stack/python.svg';
	import django from '#lib/assets/icons/stack/django.svg';
	import postgresql from '#lib/assets/icons/stack/postgresql.svg';
	import sqlite from '#lib/assets/icons/stack/sqlite.svg';
	import svelte from '#lib/assets/icons/stack/svelte.svg';
	import typescript from '#lib/assets/icons/stack/typescript.svg';
	import tailwindcss from '#lib/assets/icons/stack/tailwindcss.svg';
	import docker from '#lib/assets/icons/stack/docker.svg';
	import linux from '#lib/assets/icons/stack/linux.svg';
	import git from '#lib/assets/icons/stack/git.svg';
	import githubactions from '#lib/assets/icons/stack/githubactions.svg';
	import aws from '#lib/assets/icons/stack/aws.svg';

	const stack = [
		{
			label: 'Backend',
			items: [
				{ name: 'Python', icon: python },
				{ name: 'Django', icon: django }
			]
		},
		{
			label: 'Datos',
			items: [
				{ name: 'PostgreSQL', icon: postgresql },
				{ name: 'SQLite', icon: sqlite }
			]
		},
		{
			label: 'Frontend',
			items: [
				{ name: 'Svelte', icon: svelte },
				{ name: 'TypeScript', icon: typescript },
				{ name: 'Tailwind CSS', icon: tailwindcss }
			]
		},
		{
			label: 'Infraestructura',
			items: [
				{ name: 'Docker', icon: docker },
				{ name: 'Linux', icon: linux },
				{ name: 'Git', icon: git },
				{ name: 'GitHub Actions', icon: githubactions },
				{ name: 'AWS', icon: aws }
			]
		}
	];

	const snapshot = [
		{ label: 'Rol', value: 'Full Stack Developer' },
		{ label: 'Foco', value: 'Sistemas empresariales' },
		{ label: 'Base', value: 'Python · Django · SvelteKit · Odoo' }
	];

	const featured = getProjects()[0];
	const profile = asset('images/profile.png' as AssetPath);
</script>

<svelte:head>
	<title>Franklin Erik | Full Stack Developer</title>
	<meta
		name="description"
		content="Franklin Erik, Full Stack Developer especializado en sistemas empresariales: Python, Django, PostgreSQL y SvelteKit, del requerimiento a producción."
	/>
</svelte:head>

<section class="relative overflow-hidden border-b border-border">
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 opacity-[0.03] [background-image:linear-gradient(to_right,var(--color-text)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-text)_1px,transparent_1px)] [background-size:64px_64px]"
	></div>
	<div
		aria-hidden="true"
		class="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,var(--color-accent-soft),transparent_60%)] opacity-60"
	></div>

	<div class="relative grid gap-12 pb-16 pt-16 sm:pb-20 sm:pt-24 lg:grid-cols-[1.5fr_0.8fr] lg:items-end lg:gap-16">
		<div>
			<p class="rise flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
				<span class="h-px w-8 bg-accent metallic" aria-hidden="true"></span>
				Franklin Erik · Full Stack Developer
			</p>

			<h1 class="rise mt-7 max-w-3xl text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-heading [animation-delay:50ms]">
				Construyo el software que sostiene una <span class="text-accent">operación.</span>
			</h1>

			<p class="rise mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg [animation-delay:100ms]">
				Desarrollo soluciones empresariales a medida con tecnologías modernas: APIs con Python y Django, PostgreSQL, SvelteKit, Docker y Cloud.

				Desarrollo y Customización de software empresarial dentro del ecosistema Odoo.

				Actualmente, desarrollo soluciones basadas en IA: RAG, agentes inteligentes e integración de LLMs.
			</p>

			<div class="rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:150ms]">
				<a
					href={resolve('/labs')}
					class="group inline-flex items-center gap-2 rounded border border-accent px-5 py-2.5 text-sm font-medium text-accent transition-colors duration-150 hover:bg-accent hover:metallic hover:text-on-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
				>
					Ver proyectos
					<span aria-hidden="true" class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
				</a>
				<a
					href={resolve('/blog/[slug]', { slug: 'decidir-que-construir' })}
					class="inline-flex items-center gap-2 rounded border border-border px-5 py-2.5 text-sm text-muted transition-colors duration-150 hover:border-accent/50 hover:bg-accent-soft hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
				>
					Mi enfoque
				</a>
			</div>
		</div>

		<div class="space-y-6">
			<img
				src={profile}
				alt="Retrato del autor"
				class="aspect-square w-full rounded-lg border border-border bg-surface object-cover"
			/>
			<aside class="border-l border-border pl-6" aria-label="Resumen profesional">
				<div class="mb-5 h-px w-8 bg-accent metallic" aria-hidden="true"></div>
				<dl class="space-y-5 font-mono text-xs">
					{#each snapshot as item (item.label)}
						<div>
							<dt class="uppercase tracking-[0.16em] text-muted">{item.label}</dt>
							<dd class="mt-1.5 leading-relaxed text-text">{item.value}</dd>
						</div>
					{/each}
				</dl>
			</aside>
		</div>
	</div>
</section>

<section class="border-b border-border py-14 sm:py-20">
	<div class="flex items-center gap-3">
		<span class="h-px w-8 bg-accent metallic" aria-hidden="true"></span>
		<h2 class="font-mono text-xs uppercase tracking-[0.18em] text-accent">01 — Stack</h2>
		<span class="h-px flex-1 bg-border" aria-hidden="true"></span>
	</div>

	<div class="mt-9 grid gap-x-12 gap-y-8 sm:grid-cols-2">
		{#each stack as group (group.label)}
			<div>
				<h3 class="text-sm font-medium text-heading">{group.label}</h3>
				<ul class="mt-3 flex flex-wrap gap-2">
					{#each group.items as item (item.name)}
						<li class="inline-flex items-center gap-2 rounded border border-border bg-surface px-3 py-2 text-sm text-muted transition-colors duration-150 hover:border-accent/50 hover:bg-accent-soft hover:text-text">
							<img src={item.icon} alt="" class="size-4" />
							<span>{item.name}</span>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<section class="py-14 sm:py-20">
	<div class="flex items-center gap-3">
		<span class="h-px w-8 bg-accent metallic" aria-hidden="true"></span>
		<h2 class="font-mono text-xs uppercase tracking-[0.18em] text-accent">02 — Proyectos</h2>
		<span class="h-px flex-1 bg-border" aria-hidden="true"></span>
	</div>

	{#if featured}
		<a
			href={resolve('/labs/[slug]', { slug: featured.slug })}
			class="group relative mt-9 block rounded-lg border border-border bg-surface p-6 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
		>
			<span class="metallic pointer-events-none absolute inset-x-6 top-0 h-px opacity-60" aria-hidden="true"></span>
			<div class="flex items-start justify-between gap-6">
				<div>
					<p class="font-mono text-xs uppercase tracking-[0.16em] text-muted">
						{featured.date.slice(0, 10)} · Caso de estudio
					</p>
					<h3 class="mt-3 text-xl font-semibold tracking-tight text-heading transition-colors duration-150 group-hover:text-accent">
						{featured.title}
					</h3>
					<p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{featured.summary}</p>
				</div>
				<span aria-hidden="true" class="font-mono text-lg text-muted transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
			</div>

			<ul class="mt-5 flex flex-wrap gap-2">
				{#each featured.stack as item (item)}
					<li class="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted">
						{item}
					</li>
				{/each}
			</ul>
		</a>
	{/if}

	<a
		href={resolve('/labs')}
		class="mt-7 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
	>
		Ver todos los proyectos →
	</a>
</section>

<style>
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(8px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}

	.rise {
		animation: rise 300ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
	}

	@media (prefers-reduced-motion: reduce) {
		.rise {
			animation: none;
		}
	}
</style>
