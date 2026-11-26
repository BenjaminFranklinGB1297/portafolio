<script lang="ts">
	import type { LabPhoto } from '#lib/types';

	let { photos }: { photos: LabPhoto[] } = $props();

	let activeIndex = $state(0);
	let dialog = $state<HTMLDialogElement | null>(null);
	let thumbnails: HTMLButtonElement[] = $state([]);
	let lastTrigger: HTMLElement | null = null;
	let previousOverflow = '';

	const current = $derived(photos[activeIndex]);

	function select(index: number) {
		activeIndex = index;
		thumbnails[index]?.scrollIntoView({ block: 'nearest', inline: 'center' });
	}

	function go(step: number) {
		if (photos.length === 0) return;
		select((activeIndex + step + photos.length) % photos.length);
	}

	function open(index: number, trigger: HTMLElement) {
		if (!dialog) return;
		select(index);
		lastTrigger = trigger;
		previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		dialog.showModal();
	}

	function close() {
		dialog?.close();
	}

	function handleDialogClose() {
		document.body.style.overflow = previousOverflow;
		lastTrigger?.focus();
		lastTrigger = null;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (!dialog?.open) return;
		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			go(-1);
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			go(1);
		}
	}

	function closeOnBackdrop(event: MouseEvent) {
		if (event.target === event.currentTarget) close();
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<aside class="not-prose mt-14 border-t border-border pt-8" aria-labelledby="lab-photos-title">
	<h2 id="lab-photos-title" class="font-mono text-xs uppercase tracking-[0.18em] text-accent">
		Anexo fotográfico
	</h2>
	<p class="mt-2 text-xs text-muted">
		{photos.length} {photos.length === 1 ? 'foto' : 'fotos'}
	</p>

	<figure class="mt-6">
		<button
			type="button"
			onclick={(event) => open(activeIndex, event.currentTarget)}
			aria-label={`Ampliar ${current.caption}`}
			class="group relative block w-full overflow-hidden rounded-lg border border-border bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent pointer-events-auto"
		>
			<img
				src={current.src}
				alt={current.alt}
				class="mx-auto max-h-[65vh] w-full object-contain transition-transform duration-200 group-hover:scale-[1.01] motion-reduce:transition-none"
			/>
			<span
				class="absolute bottom-3 right-3 rounded bg-bg/85 px-2 py-1 font-mono text-xs text-muted"
			>
				{activeIndex + 1} / {photos.length}
			</span>
		</button>
		<figcaption class="mt-3 flex flex-wrap items-center justify-between gap-3">
			<span class="text-sm text-text">{current.caption}</span>
			<span class="flex gap-2">
				<button
					type="button"
					onclick={() => go(-1)}
					aria-label="Foto anterior"
					class="rounded border border-border px-3 py-1 text-sm text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent pointer-events-auto"
				>
					←
				</button>
				<button
					type="button"
					onclick={() => go(1)}
					aria-label="Foto siguiente"
					class="rounded border border-border px-3 py-1 text-sm text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent pointer-events-auto"
				>
					→
				</button>
			</span>
		</figcaption>
	</figure>

	<div
		class="mt-4 flex snap-x gap-3 overflow-x-auto pb-2"
		role="group"
		aria-label="Miniaturas de fotos"
	>
		{#each photos as photo, index (photo.src)}
			<button
				type="button"
				bind:this={thumbnails[index]}
				onclick={() => select(index)}
				aria-label={`Ver ${photo.caption}`}
				aria-current={index === activeIndex ? 'true' : undefined}
				class="shrink-0 snap-center overflow-hidden rounded border bg-surface transition-[border-color,opacity] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent pointer-events-auto {index ===
				activeIndex
					? 'border-accent opacity-100'
					: 'border-border opacity-60 hover:opacity-100'}"
			>
				<img
					src={photo.src}
					alt=""
					loading="lazy"
					decoding="async"
					class="h-16 w-28 object-cover"
				/>
			</button>
		{/each}
	</div>
</aside>

<dialog
	bind:this={dialog}
	onclose={handleDialogClose}
	onclick={closeOnBackdrop}
	aria-label={`Visor de fotos: ${current.caption}`}
	class="m-0 h-[100dvh] max-h-none w-screen max-w-none border-0 bg-transparent p-0"
>
	<div
		class="pointer-events-none relative flex h-full w-full flex-col items-center justify-center px-4 py-14 sm:px-16"
	>
		<button
			type="button"
			onclick={close}
			aria-label="Cerrar visor"
			class="absolute right-4 top-4 rounded-full border border-border bg-surface/90 px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent pointer-events-auto sm:right-8 sm:top-8"
		>
			✕
		</button>
		<button
			type="button"
			onclick={() => go(-1)}
			aria-label="Foto anterior"
			class="absolute left-2 top-1/2 size-10 -translate-y-1/2 rounded-full border border-border bg-surface/90 text-text transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent pointer-events-auto sm:left-8"
		>
			←
		</button>
		<img
			src={current.src}
			alt={current.alt}
			class="pointer-events-auto max-h-[76dvh] max-w-[92vw] rounded-lg border border-border bg-surface object-contain shadow-2xl"
		/>
		<button
			type="button"
			onclick={() => go(1)}
			aria-label="Foto siguiente"
			class="absolute right-2 top-1/2 size-10 -translate-y-1/2 rounded-full border border-border bg-surface/90 text-text transition-colors hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent pointer-events-auto sm:right-8"
		>
			→
		</button>
		<p
			class="pointer-events-auto absolute bottom-5 left-1/2 max-w-[90vw] -translate-x-1/2 truncate rounded bg-surface/90 px-3 py-1.5 text-xs text-muted"
		>
			{current.caption} · {activeIndex + 1} / {photos.length}
		</p>
	</div>
</dialog>

<style>
	dialog::backdrop {
		background: rgb(11 13 16 / 0.95);
	}
</style>
