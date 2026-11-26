---
title: Decidir qué construir: del problema al valor
date: 2026-11-20
summary: "Parte 2/2 · Cuestionar, validar y decidir antes de escribir código. Caso Slack: cerrar un juego y convertir el andamio interno en el producto."
tags: [criterio, producto, decisiones]
draft: false
---

<script module>
	export const metadata = {
		title: 'Decidir qué construir: del problema al valor',
		date: '2026-11-20',
		summary:
			'Cuestionar, validar y decidir antes de escribir código. Caso Slack: cerrar un juego y convertir el andamio interno en el producto.',
		tags: ['criterio', 'producto', 'decisiones'],
		draft: false
	};
</script>

<script>
	import NextRead from '#lib/components/blog/NextRead.svelte';
	import FeedbackLoop from '#lib/components/diagrams/FeedbackLoop.svelte';
</script>

Hay una habilidad que casi nunca aparece en los bootcamps y que, sin embargo, decide el éxito de una iniciativa: decir «espera». No para no hacer nada, sino para entender qué problema estamos resolviendo, para quién y con qué coste de equivocarnos.

El artículo anterior defendía que un producto empresarial evoluciona. Este cierra el círculo con la pregunta incómoda: ¿deberíamos construir esto?

## Caso: cerrar el juego y construir el producto que ya usaban

En 2012, Tiny Speck se quedaba sin dinero con Glitch, un juego online que había consumido años de trabajo. Stewart Butterfield y sus tres cofundadores estaban repartidos entre Vancouver, San Francisco y Nueva York. Para trabajar juntos no usaban email: tenían un servidor IRC con canales por tema —`#general`, `#deploys`, `#support-hose`—, un FTP que publicaba archivos en `#files`, logs en una base de datos con búsqueda y scripts que hacían llegar al chat cada alta, compra, despliegue, reseña o tuit.

Era un sistema que solo un nerd podía querer. Texto, clientes configurados a mano, cron jobs, SQL feo y ninguna interfaz amable. Funcionaba lo justo para sostener el juego. Pero cuando Butterfield aceptó que Glitch no tenía negocio, miró aquel pegote y vio lo que el equipo ya había comprobado en carne propia: sin aquel andamio no volverían a trabajar así.

La decisión no fue añadir una función al juego. Fue cerrar el juego. Despidieron a casi todo el equipo, conservaron a un grupo pequeño y en un mes tenían un prototipo de Slack: la misma idea —toda la comunicación de un equipo en un lugar, sincronizada y buscable— reconstruida desde cero, sin IRC como backend y con las integraciones como producto, no como scripts caseros.

> **Lo que cambia:** la herramienta que era un medio se convirtió en el negocio. Un año después, Slack salió al mercado; cinco más tarde, la empresa salía a bolsa. La lección incómoda es que a veces el producto está en el andamio, no en el edificio que querías construir.

Fuente: [Johnny Rodgers — The death of Glitch, the birth of Slack](https://buildingslack.com/the-death-of-glitch-the-birth-of-slack/)

## Cuestionar antes de automatizar

En una integración de CRM para una red de talleres apareció una petición razonable: «queremos que el sistema cierre la oportunidad en cuanto se confirme la entrega». Sobre el papel, precioso. Una regla, un evento, un estado nuevo y todo el mundo contento.

El problema real estaba detrás: la entrega se confirmaba tarde porque el parte de trabajo llegaba en papel desde el almacén. El dato no existía cuando el sistema quería cerrar la oportunidad. Automatizar el cierre habría cerrado antes una mentira. Más rápido, igual de mentira.

La solución fue capturar el dato cuando el parte se genera. Cambió una pantalla, no una arquitectura, y el tiempo de respuesta comercial bajó de nueve días a dos. Nadie dio una charla sobre transformación digital. Simplemente preguntamos por qué la información llegaba tarde.

Cuestionar no es desconfiar por sistema de lo que pide el negocio. Es aceptar que quien describe el síntoma no siempre tiene la causa a la vista. La ingeniería que ejecuta la frase literal del requisito está automatizando la reunión, no resolviendo el problema.

## Output no es outcome

Doce tickets, tres despliegues y una demo impecable son output. Que los clientes dejen de abandonar la compra o bajen las quejas es outcome. Si la respuesta es «digitalizar el proceso», sigues pensando en tareas.

Elige un dato honesto —menos errores al facturar, más ventas cerradas— y desconfía de cualquier panel que solo sirva para demostrar que el equipo trabajó mucho.

## Hipótesis antes que soluciones

Una hipótesis útil tiene tres patas: la causa que suponemos, el cambio mínimo que vamos a probar y la señal que nos dirá si acertamos. Sin la tercera, solo tenemos una opinión con dueño.

<FeedbackLoop />

**Observar:** datos y conversación, en ese orden y sin saltarse la segunda. Los datos dicen que una etapa pierde oportunidades; la conversación dice que el comercial no confía en el dato de stock. Las dos cosas son ciertas.

**Cuestionar:** separar causa y síntoma. ¿Falta información, falta confianza en la información o un proceso que penaliza a quien la actualiza? La respuesta cambia la solución.

**Formular una hipótesis:** comprometerla por escrito. «Si mostramos el origen del dato en la vista de oportunidad, el comercial lo actualizará más y el tiempo de respuesta bajará». Ahora podemos equivocarnos de forma útil.

**Construir:** entregar el trozo mínimo que permite comprobarla. No media plataforma: una capacidad concreta con un coste concreto.

**Medir:** volver a la señal elegida antes de construir. Sin comparación, cualquier mejora parece evidente a posteriori.

**Aprender:** mantener, ajustar o descartar con evidencia en la mano. Descartar una idea propia con datos es una habilidad profesional, no un drama.

## La ambigüedad se gestiona, no se esconde

Los requisitos ambiguos no se arreglan rellenándolos con suposiciones en silencio. Eso solo traslada el problema al final del proyecto, donde sale más caro y con menos tiempo para corregirlo.

Cuando una petición no está clara, presento dos o tres alternativas con su coste, su riesgo y su grado de reversibilidad. Sincronizar con una llamada directa es simple y frágil; hacerlo mediante una cola es robusto y más caro de operar; exportar un archivo puede ser la mejor decisión si el volumen es bajo. Después dejo una nota corta: contexto, opciones, decisión y consecuencia esperada. No treinta páginas. Un párrafo que evite que la misma discusión reaparezca con distinta gente.

## Alcance: di qué no se hace

La priorización no es una lista ordenada por quien grita más fuerte. Es una conversación sobre coste de oportunidad: cada «sí» consume el tiempo que no se gasta en otra cosa.

MoSCoW sirve si obliga a decir «Won't» en voz alta. Un alcance sin un «no» explícito es una lista de deseos con fecha de entrega, y una lista de deseos con fecha de entrega es la receta más fiable para llegar tarde y haber hecho menos de lo importante. El triángulo coste-tiempo-alcance no desaparece por trabajar en iteraciones: solo se vuelve más visible. Lo que no se mueve es la calidad mínima que hace el resultado utilizable; si se sacrifica, el triángulo deja de describir un proyecto y empieza a describir un accidente.

El primer chequeo de realidad llega cuando alguien intenta colar un «Could» dentro del «Must» porque «es pequeñito». Los pequeñitos, sumados, son el proyecto.

## Mejora continua sin ruido

La mejora continua bien entendida es pequeña, medible y sostenida. Mal entendida es cambiar algo cada semana para parecer ágil. No son lo mismo.

Toda mejora necesita dueño, señal y salida. Dueño para que alguien responda si funcionó. Señal para no discutir con opiniones. Salida para poder volver atrás si empeora. Bajo esas reglas, mejorar no siempre significa añadir: a veces es borrar un campo, retirar un paso o cambiar una pregunta en el formulario. Un sistema que se toca cada semana sin hipótesis detrás se vuelve inestable, y la inestabilidad se paga en confianza. Esa pérdida no aparece en ningún dashboard, pero acaba apareciendo en la adopción.

Decidir qué construir no es una fase previa a la ingeniería. Es ingeniería aplicada al problema más caro de todos: equivocarse de problema.

La tecnología importa. La arquitectura importa. Pero el criterio —saber cuándo escribir código y cuándo no— importa más. Un ingeniero senior no se distingue por conocer más patrones, sino por saber cuál no hace falta hoy y por decirlo antes de que el equipo empiece a dibujar recuadros.

<NextRead slug="compatibilidad-vehicular-odoo" kind="labs" eyebrow="Siguiente lectura · Caso práctico" title="Compatibilidad de vehículos en productos de Odoo" />
