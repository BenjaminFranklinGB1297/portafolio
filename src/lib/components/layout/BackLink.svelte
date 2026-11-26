<script lang="ts">
	import { resolve } from '$app/paths';

	let { route, label }: { route: '/blog' | '/labs'; label: string } = $props();
</script>

<a
	href={resolve(route)}
	class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
>
	<span aria-hidden="true" class="inline-block transition-transform duration-150 group-hover:-translate-x-0.5 group-focus-visible:-translate-x-0.5 motion-reduce:transition-none">←</span>
	{label}
</a>
