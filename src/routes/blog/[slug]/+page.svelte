<script lang="ts">
	import Giscus from '#lib/components/blog/Giscus.svelte';
	import BackLink from '#lib/components/layout/BackLink.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const Content = $derived(data.content);

	const formatDate = (date: string) =>
		new Intl.DateTimeFormat('es', { day: '2-digit', month: 'long', year: 'numeric' })
			.format(new Date(date))
			.toUpperCase();
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta name="description" content={data.meta.summary} />
</svelte:head>

<div class="border-b border-border pb-10">
	<BackLink route="/blog" label="Volver al blog" />

	<p class="mt-10 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">
		<span class="h-px w-8 bg-accent metallic" aria-hidden="true"></span>
		Nota de ingeniería
	</p>

	<h1 class="mt-6 max-w-3xl text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-heading">
		{data.meta.title}
	</h1>

	<p class="mt-5 max-w-2xl text-base leading-relaxed text-muted">{data.meta.summary}</p>

	<div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
		<span class="font-mono text-xs uppercase tracking-[0.14em] text-muted">{formatDate(data.meta.date)}</span>
		<ul class="flex flex-wrap gap-2">
			{#each data.meta.tags as tag (tag)}
				<li class="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted">
					{tag}
				</li>
			{/each}
		</ul>
	</div>
</div>

<article class="prose max-w-none py-12 sm:py-16">
	<Content />
</article>

<Giscus />
