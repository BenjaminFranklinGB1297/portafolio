<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const formatDate = (date: string) =>
		new Intl.DateTimeFormat('es', { day: '2-digit', month: 'short', year: 'numeric' })
			.format(new Date(date))
			.replace('.', '')
			.toUpperCase();
</script>

<svelte:head>
	<title>Blog · Criterio de ingeniería</title>
	<meta
		name="description"
		content="Notas sobre producto, arquitectura y criterio de ingeniería para sistemas empresariales."
	/>
</svelte:head>

<section class="border-b border-border pb-12 sm:pb-16">
	<p class="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
		<span class="h-px w-8 bg-accent metallic" aria-hidden="true"></span>
		Escrito desde la práctica 
	</p>

	<h1 class="mt-6 max-w-2xl text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-heading">
		Código, criterio y las decisiones que quedan detrás.
	</h1>

	<p class="mt-5 max-w-2xl text-base leading-relaxed text-muted">
		Cuando un sistema empresarial deja de ser un prototipo y empieza a sostener una operación.
	</p>
</section>

<section class="py-12 sm:py-16">
	{#if data.posts.length === 0}
		<p class="text-muted">Todavía no hay posts publicados.</p>
	{:else}
		<ul class="divide-y divide-border border-y border-border">
			{#each data.posts as post, index (post.slug)}
				<li>
					<a
						href={resolve('/blog/[slug]', { slug: post.slug })}
						class="group flex items-center gap-4 border-l-2 border-transparent py-5 pl-4 transition-colors duration-150 hover:border-accent/60 hover:bg-surface/60 focus-visible:border-accent/60 focus-visible:bg-surface/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none sm:gap-6 sm:pl-5"
					>
						<div class="h-24 w-24 shrink-0 overflow-hidden rounded border border-border bg-bg sm:h-28 sm:w-36">
							<img
								src={data.covers[post.slug] ?? data.placeholder}
								alt=""
								class="size-full object-cover opacity-80 transition-transform duration-200 group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
							/>
						</div>

						<div class="min-w-0 flex-1">
							<div class="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] tabular-nums text-muted sm:text-xs">
								<span>{String(index + 1).padStart(2, '0')}</span>
								<span class="h-px w-6 bg-border" aria-hidden="true"></span>
								<span>{formatDate(post.date)}</span>
								<span class="hidden text-text/60 sm:inline">· {post.tags.join(' / ')}</span>
							</div>

							<h2 class="mt-2 text-base font-semibold leading-snug tracking-tight text-heading transition-colors duration-150 group-hover:text-accent sm:text-lg">
								{post.title}
							</h2>

							<p class="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{post.summary}</p>
						</div>

						<span aria-hidden="true" class="hidden shrink-0 font-mono text-lg text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transition-none sm:inline">→</span>
					</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>
