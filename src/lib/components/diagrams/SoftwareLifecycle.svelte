<script lang="ts">
	const stages = [
		{ x: 24, title: 'Nacer', detail: 'problema real' },
		{ x: 184, title: 'Validar', detail: 'primer uso' },
		{ x: 344, title: 'Madurar', detail: 'procesos' },
		{ x: 504, title: 'Evolucionar', detail: 'arquitectura' },
		{ x: 664, title: 'Declinar o renovar', detail: 'decisión' }
	];
</script>

<figure class="not-prose my-8">
	<svg
		viewBox="0 0 820 270"
		class="w-full"
		role="img"
		aria-labelledby="lifecycle-title lifecycle-desc"
		xmlns="http://www.w3.org/2000/svg"
	>
		<title id="lifecycle-title">Ciclo de vida de un software empresarial</title>
		<desc id="lifecycle-desc">
			Cinco etapas: nacer, validar, madurar, evolucionar y declinar o renovar. El uso real
			realimenta la evolución del producto.
		</desc>
		<defs>
			<marker id="lifecycle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
				<path d="M 0 0 L 10 5 L 0 10 z" class="fill-current text-muted" />
			</marker>
		</defs>

		{#each stages as stage, index (stage.title)}
			<rect
				x={stage.x}
				y="56"
				width="132"
				height="68"
				rx="8"
				class="fill-current text-surface stroke-border"
			/>
			<text x={stage.x + 14} y="76" class="fill-current font-mono text-[10px] text-accent">
				{String(index + 1).padStart(2, '0')}
			</text>
			<text x={stage.x + 66} y="88" text-anchor="middle" class="fill-current text-[13px] font-semibold text-text">
				{stage.title}
			</text>
			<text x={stage.x + 66} y="108" text-anchor="middle" class="fill-current font-mono text-[10px] text-muted">
				{stage.detail}
			</text>

			{#if index < stages.length - 1}
				<line
					x1={stage.x + 132}
					y1="90"
					x2={stages[index + 1].x - 8}
					y2="90"
					class="stroke-current text-muted"
					stroke-width="1"
					marker-end="url(#lifecycle-arrow)"
				/>
			{/if}
		{/each}

		<path
			d="M 730 124 L 730 198 L 570 198 L 570 132"
			fill="none"
			class="stroke-current text-accent"
			stroke-width="1"
			marker-end="url(#lifecycle-arrow)"
		/>
		<text x="650" y="216" text-anchor="middle" class="fill-current font-mono text-[10px] text-accent">
			USO REAL Y RETROALIMENTACIÓN
		</text>

		<text x="410" y="252" text-anchor="middle" class="fill-current font-mono text-[11px] text-muted">
			Lo que sostiene la longevidad: negocio · valor operativo · capacidad de cambio · feedback · innovación
		</text>
	</svg>
	<figcaption class="mt-3 text-sm text-muted">
		Un producto no se termina al desplegarse: el uso real es la entrada que permite evolucionar.
	</figcaption>
</figure>
