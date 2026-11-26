<script lang="ts">
	import SocialIcon from './SocialIcon.svelte';

	const year = new Date().getFullYear();
</script>

<footer class="border-t border-border">
	<div
		class="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between"
	>
		<p>&copy; {year} — Portafolio</p>
		<ul class="flex items-center gap-2" aria-label="Contacto">
			<li>
				<a
					href="https://github.com/BenjaminFranklinGB1297"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="GitHub"
					class="group inline-flex size-9 items-center justify-center rounded border border-border text-muted transition-colors duration-150 hover:border-accent/50 hover:bg-accent-soft hover:text-accent focus-visible:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
				>
					<SocialIcon name="github" />
				</a>
			</li>
			<li>
				<a
					href="https://wa.me/51967078023"
					target="_blank"
					rel="noopener noreferrer"
					aria-label="WhatsApp"
					class="group inline-flex size-9 items-center justify-center rounded border border-border text-muted transition-colors duration-150 hover:border-accent/50 hover:bg-accent-soft hover:text-accent focus-visible:bg-accent-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
				>
					<SocialIcon name="whatsapp" />
				</a>
			</li>
		</ul>
	</div>
</footer>
