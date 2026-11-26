<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate } from '#lib/utils/dates';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<svelte:head>
	<title>Labs</title>
	<meta name="description" content="Proyectos y experimentos escritos como casos de estudio." />
</svelte:head>

<h1 class="mb-2 text-3xl font-semibold text-heading">Labs</h1>
<p class="mb-8 max-w-2xl text-muted">
	Proyectos y experimentos escritos como casos de estudio: problema, solución, stack y
	resultado.
</p>

{#if data.projects.length === 0}
	<div class="rounded border border-border bg-surface/40 px-5 py-8 text-sm text-muted">
		Todavía no hay proyectos publicados.
	</div>
{:else}
	<ul class="divide-y divide-border border-y border-border">
		{#each data.projects as project, index (project.slug)}
			<li>
				<a
					href={resolve('/labs/[slug]', { slug: project.slug })}
					class="group flex items-center gap-4 border-l-2 border-transparent py-5 pl-4 transition-colors duration-150 hover:border-accent/60 hover:bg-surface/60 focus-visible:border-accent/60 focus-visible:bg-surface/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none sm:gap-6 sm:pl-5"
				>
					<div class="h-24 w-24 shrink-0 overflow-hidden rounded border border-border bg-bg sm:h-30 sm:w-30">
						<img
							src={data.covers[project.slug] ?? data.placeholder}
							alt=""
							class="size-full object-cover opacity-80 transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
						/>
					</div>

					<div class="min-w-0 flex-1">
						<div class="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted sm:text-xs">
							<span>{String(index + 1).padStart(2, '0')}</span>
							<span class="h-px w-6 bg-border" aria-hidden="true"></span>
							<span>{formatDate(project.date)}</span>
						</div>
						<h2 class="mt-2 text-base font-semibold leading-snug tracking-tight text-heading transition-colors duration-150 group-hover:text-accent sm:text-lg">
							{project.title}
						</h2>
						<p class="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{project.summary}</p>
						<ul class="mt-3 flex flex-wrap gap-2">
							{#each project.stack as item (item)}
								<li class="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted">
									{item}
								</li>
							{/each}
						</ul>
					</div>

					<span aria-hidden="true" class="hidden shrink-0 font-mono text-lg text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none sm:inline">→</span>
				</a>
			</li>
		{/each}
	</ul>
{/if}
