<script lang="ts">
	const nodes = [
		{ x: 360, y: 50, label: 'Observar' },
		{ x: 490, y: 125, label: 'Cuestionar' },
		{ x: 490, y: 275, label: 'Hipótesis' },
		{ x: 360, y: 350, label: 'Construir' },
		{ x: 230, y: 275, label: 'Medir' },
		{ x: 230, y: 125, label: 'Aprender' }
	];

	const links = [
		{ x1: 393, y1: 69, x2: 457, y2: 106 },
		{ x1: 490, y1: 165, x2: 490, y2: 235 },
		{ x1: 457, y1: 294, x2: 393, y2: 331 },
		{ x1: 327, y1: 331, x2: 263, y2: 294 },
		{ x1: 230, y1: 235, x2: 230, y2: 165 },
		{ x1: 263, y1: 106, x2: 327, y2: 69 }
	];
</script>

<figure class="not-prose my-8">
	<svg
		viewBox="0 0 720 420"
		class="w-full"
		role="img"
		aria-labelledby="feedback-title feedback-desc"
		xmlns="http://www.w3.org/2000/svg"
	>
		<title id="feedback-title">Ciclo de decisión orientado a valor</title>
		<desc id="feedback-desc">
			Seis pasos en bucle: observar, cuestionar, formular una hipótesis, construir, medir y
			aprender. El valor es el centro del ciclo.
		</desc>
		<defs>
			<marker id="feedback-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
				<path d="M 0 0 L 10 5 L 0 10 z" class="fill-current text-accent" />
			</marker>
		</defs>

		{#each links as link (link.x1)}
			<line
				x1={link.x1}
				y1={link.y1}
				x2={link.x2}
				y2={link.y2}
				class="stroke-current text-accent"
				stroke-width="1"
				marker-end="url(#feedback-arrow)"
			/>
		{/each}

		<circle cx="360" cy="200" r="78" class="fill-current text-surface stroke-border" stroke-width="1" />
		<text x="360" y="194" text-anchor="middle" class="fill-current text-lg font-semibold tracking-[0.12em] text-accent">
			VALOR
		</text>
		<text x="360" y="218" text-anchor="middle" class="fill-current font-mono text-[10px] text-muted">
			se mide, no se asume
		</text>

		{#each nodes as node (node.label)}
			<circle cx={node.x} cy={node.y} r="40" class="fill-current text-surface stroke-border" stroke-width="1" />
			<text x={node.x} y={node.y} text-anchor="middle" dominant-baseline="central" class="fill-current font-mono text-[11px] font-semibold text-text">
				{node.label}
			</text>
		{/each}
	</svg>
	<figcaption class="mt-3 text-sm text-muted">
		El alcance se decide con Must / Should / Could / Won't; la mejora continua decide qué vuelve a entrar en el ciclo.
	</figcaption>
</figure>
