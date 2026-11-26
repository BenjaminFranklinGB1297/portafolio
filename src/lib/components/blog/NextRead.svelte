<script lang="ts">
	import { resolve } from '$app/paths';

	let {
		slug,
		eyebrow,
		title,
		kind = 'blog'
	}: { slug: string; eyebrow: string; title: string; kind?: 'blog' | 'labs' } = $props();

	const href = $derived(
		kind === 'labs' ? resolve('/labs/[slug]', { slug }) : resolve('/blog/[slug]', { slug })
	);
</script>

<aside class="not-prose mt-14 border-t border-border pt-8">
	<p class="font-mono text-xs uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
	<a
		{href}
		class="group mt-4 flex items-start justify-between gap-6 rounded-lg border border-border bg-surface p-6 transition-[border-color,transform] duration-150 hover:-translate-y-0.5 hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
	>
		<span class="text-xl font-semibold leading-snug tracking-tight text-heading transition-colors duration-150 group-hover:text-accent">
			{title}
		</span>
		<span aria-hidden="true" class="font-mono text-lg text-muted transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none">→</span>
	</a>
</aside>
