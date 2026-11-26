<script lang="ts">
	const quadrants = [
		{ x: 120, y: 50, title: 'Hazlo ya', note: 'alto valor · baja complejidad', highlight: true },
		{ x: 390, y: 50, title: 'Aísla y justifica', note: 'complejidad esencial bien acotada', highlight: false },
		{ x: 120, y: 240, title: 'Hazlo si es barato', note: 'valor bajo · coste casi nulo', highlight: false },
		{ x: 390, y: 240, title: 'No lo construyas', note: 'complejidad sin retorno', highlight: false }
	];
</script>

<figure class="not-prose my-8">
	<svg
		viewBox="0 0 720 500"
		class="w-full"
		role="img"
		aria-labelledby="matrix-title matrix-desc"
		xmlns="http://www.w3.org/2000/svg"
	>
		<title id="matrix-title">Matriz valor frente a complejidad</title>
		<desc id="matrix-desc">
			Cuatro decisiones según el valor aportado y la complejidad introducida: hacerlo ya,
			aislarlo y justificarlo, hacerlo solo si es barato, o no construirlo.
		</desc>
		<defs>
			<marker id="matrix-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
				<path d="M 0 0 L 10 5 L 0 10 z" class="fill-current text-muted" />
			</marker>
		</defs>

		{#each quadrants as quadrant (quadrant.title)}
			<rect
				x={quadrant.x}
				y={quadrant.y}
				width="270"
				height="190"
				class={quadrant.highlight ? 'fill-current text-accent opacity-10' : 'fill-current text-surface'}
			/>
			<text x={quadrant.x + 135} y={quadrant.y + 96} text-anchor="middle" class="fill-current text-[15px] font-semibold text-text">
				{quadrant.title}
			</text>
			<text x={quadrant.x + 135} y={quadrant.y + 124} text-anchor="middle" class="fill-current font-mono text-[11px] text-muted">
				{quadrant.note}
			</text>
		{/each}

		<rect x="120" y="50" width="540" height="380" rx="8" fill="none" class="stroke-border" stroke-width="1" />
		<line x1="120" y1="240" x2="660" y2="240" class="stroke-border" stroke-width="1" />
		<line x1="390" y1="50" x2="390" y2="430" class="stroke-border" stroke-width="1" />

		<line x1="120" y1="458" x2="660" y2="458" class="stroke-current text-muted" stroke-width="1" marker-end="url(#matrix-arrow)" />
		<text x="390" y="486" text-anchor="middle" class="fill-current font-mono text-[11px] text-muted">
			COMPLEJIDAD QUE INTRODUCE →
		</text>
		<text x="44" y="240" text-anchor="middle" transform="rotate(-90 44 240)" class="fill-current font-mono text-[11px] text-muted">
			VALOR QUE APORTA ↑
		</text>
		<text x="128" y="452" class="fill-current font-mono text-[10px] text-muted">baja</text>
		<text x="636" y="452" text-anchor="end" class="fill-current font-mono text-[10px] text-muted">alta</text>
	</svg>
	<figcaption class="mt-3 text-sm text-muted">
		La complejidad esencial se gestiona; la accidental se elimina antes de pagar intereses sobre ella.
	</figcaption>
</figure>
