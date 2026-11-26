<script lang="ts">
	import Giscus from '#lib/components/blog/Giscus.svelte';
	import PhotoAppendix from '#lib/components/labs/PhotoAppendix.svelte';
	import BackLink from '#lib/components/layout/BackLink.svelte';
	import { formatDate } from '#lib/utils/dates';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const Content = $derived(data.content);
</script>

<svelte:head>
	<title>{data.meta.title}</title>
	<meta name="description" content={data.meta.summary} />
</svelte:head>

<div class="mb-10 border-b border-border pb-6">
	<BackLink route="/labs" label="Volver a labs" />
</div>

<article class="prose prose-invert max-w-none">
	<h1>{data.meta.title}</h1>
	<p class="not-prose mt-4 font-mono text-xs uppercase tracking-[0.14em] tabular-nums text-muted">
		{formatDate(data.meta.date, 'long')}
	</p>
	<ul class="not-prose mt-3 flex flex-wrap gap-2">
		{#each data.meta.stack as item (item)}
			<li class="rounded border border-border px-2 py-0.5 font-mono text-xs text-muted">
				{item}
			</li>
		{/each}
	</ul>
	<Content />
</article>

{#if data.photos.length > 0}
	<PhotoAppendix photos={data.photos} />
{/if}

<Giscus />
