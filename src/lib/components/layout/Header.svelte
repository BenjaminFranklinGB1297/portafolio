<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';

	const links = [
		{ route: '/', href: resolve('/'), label: 'Home' },
		{ route: '/labs', href: resolve('/labs'), label: 'Labs' },
		{ route: '/blog', href: resolve('/blog'), label: 'Blog' },
		{ route: '/behind-the-code', href: resolve('/behind-the-code'), label: 'Behind the code' }
	];

	const isActive = (route: string) =>
		route === '/'
			? page.route.id === '/'
			: page.route.id === route || (page.route.id?.startsWith(`${route}/`) ?? false);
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
		<ul class="flex flex-wrap items-center gap-4 text-sm">
			{#each links as link (link.href)}
				<li>
					<a
						href={link.href}
						aria-current={isActive(link.route) ? 'page' : undefined}
						class="underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none {isActive(link.route)
							? 'text-accent underline decoration-accent/60'
							: 'text-muted hover:text-text hover:underline hover:decoration-accent/60'}"
					>{link.label}</a>
				</li>
			{/each}
		</ul>
	</nav>
</header>
