<script lang="ts">
	import { resolve } from '$app/paths';

	let { route, label }: { route: '/blog' | '/labs'; label: string } = $props();
</script>

<a
	href={resolve(route)}
	class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors duration-150 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
>
	<span aria-hidden="true">←</span>
	{label}
</a>
