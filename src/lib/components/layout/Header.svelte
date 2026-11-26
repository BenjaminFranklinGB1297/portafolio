<script lang="ts">
	import { resolve } from '$app/paths';

	const links = [
		{ href: resolve('/'), label: 'Home' },
		{ href: resolve('/labs'), label: 'Labs' },
		{ href: resolve('/blog'), label: 'Blog' },
		{ href: resolve('/behind-the-code'), label: 'Behind the code' }
	];
</script>

<header class="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur">
	<nav
		class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4"
		aria-label="Principal"
	>
		<a
			href={resolve('/')}
			class="font-mono text-sm font-semibold tracking-tight text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
		>
			Portafolio
		</a>
		<ul class="flex flex-wrap items-center gap-4 text-sm text-muted">
			{#each links as link (link.href)}
				<li>
					<a
						href={link.href}
						class="underline-offset-4 transition-colors duration-150 hover:text-text hover:underline hover:decoration-accent/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
					>{link.label}</a>
				</li>
			{/each}
		</ul>
	</nav>
</header>
