---
title: El software empresarial no se termina: evoluciona
date: 2026-11-18
summary: "Parte 1/2 · Un producto sobrevive cuando alguien puede cambiarlo sin perder lo que sabe. Caso ASML: borrar 500.000 líneas para salvar el conocimiento que había dentro."
tags: [producto, arquitectura, negocio]
draft: false
---

<script module>
	export const metadata = {
		title: 'El software empresarial no se termina: evoluciona',
		date: '2026-11-18',
		summary:
			'Un producto sobrevive cuando alguien puede cambiarlo sin perder lo que sabe. Caso ASML: borrar 500.000 líneas para salvar el conocimiento que había dentro.',
		tags: ['producto', 'arquitectura', 'negocio'],
		draft: false
	};
</script>

<script>
	import NextRead from '#lib/components/blog/NextRead.svelte';
	import SoftwareLifecycle from '#lib/components/diagrams/SoftwareLifecycle.svelte';
</script>

Hay sistemas que cumplen quince años y todavía sostienen la operación de una empresa. También hay aplicaciones construidas con el stack de moda que mueren a los dieciocho meses. La explicación favorita suele ser la tecnología. Casi siempre es una coartada.

Que siga encendido no significa que siga siendo bueno. A veces solo significa que nadie se ha atrevido a tocarlo. La pregunta interesante no es cuánto tiempo lleva vivo, sino qué aprendió mientras tanto y cuánto cuesta modificarlo hoy.

Es el primero de dos artículos sobre criterio de ingeniería. Antes de hablar de *cómo* construir, conviene ponerse de acuerdo sobre *qué* estamos construyendo.

## Caso: borrar 500.000 líneas para salvar el sistema

En 2011, un equipo de tres desarrolladores de ASML recibió una tarea que parecía razonable: refactorizar el controlador de secuenciación de una máquina. Medio millón de líneas, interfaces externas bien definidas y, por dentro, espagueti. Ivo ter Horst lo describió sin anestesia: estaba demasiado enredado para aislar las partes que había que tocar.

Intentaron dividirlo en piezas con interfaces internas. No existían. Las externas definían la sintaxis, pero no el comportamiento; y el comportamiento vivía en la memoria de los expertos y en trazas de ejecución de máquinas reales.

Ahí aparece el giro que casi nadie se atreve a escribir en una retrospectiva: borrar aquel código era un suicidio, pero dejarlo era una condena. Ter Horst lo resumió mejor que cualquier consultor: «Puede ser legacy code, pero ahí está todo el valor; borrarlo es arriesgado».

No empezaron a reescribir. Empezaron a entrevistar expertos, leer trazas y convertir el comportamiento en modelos. Después generaron la implementación desde esos modelos, con verificación formal y una capa anti-corrupción para detectar desviaciones de los componentes vecinos. Tres personas, no un ejército: añadir desarrolladores solo habría añadido gente esperando respuestas.

> **Lo que cambió:** hubo un *delete* masivo sin bugs nuevos, comportamientos inesperados que obligaron a escribir requisitos que nadie había escrito y un salto de escala: incorporarse al sistema pasó de seis meses a uno. Años después, el diseño sigue en pie y las peticiones nuevas se pueden estimar en vez de adivinar. Los clientes notaron la parte aburrida: los bugs desaparecieron.

Fuente: [ASML — Have you ever wanted to press ‘delete’ on half a million lines of legacy code?](https://medium.com/@ASMLcompany/have-you-ever-wanted-to-press-delete-on-half-a-million-lines-of-legacy-code-96a76fdbc076)

## Un proyecto termina; un producto no

Un proyecto entrega. Un producto aprende. En el primero, el despliegue es la meta y se cierra la tabla de tareas. En el segundo, el despliegue es el principio: la primera versión sale a comprobarse y el mantenimiento deja de ser un castigo para convertirse en el trabajo real.

En CRM y ERP lo veo con claridad. El formulario, el listado y el dashboard se entregan rápido. Lo que decide si el producto sobrevive es menos visible: cómo se modela una oportunidad, dónde vive una regla de negocio, qué ocurre cuando la empresa cambia su proceso de facturación. Eso envejece bien o se oxida.

<SoftwareLifecycle />

## Cinco etapas, no una línea recta

La vida de un producto no avanza en fases limpias; se solapan. El diagrama sirve para no confundirlas, no para imprimirlo y montar una ceremonia alrededor.

**Nacer:** entender el problema antes de escribir código. No «digitalizar ventas», sino averiguar por qué se pierde una oportunidad y qué información falta para no perderla.

**Validar:** poner la solución ante alguien que la use de verdad. El primero que carga un archivo con acentos o un cliente con tres direcciones separa un prototipo de un producto.

**Madurar:** añadir funciones, sí, pero también ordenar procesos y descubrir que la vida real es más aburrida y más enredada que el taller de requisitos.

**Evolucionar:** cambiar la arquitectura sin cambiar el negocio, pagar deuda técnica y aceptar que lo que funcionaba ayer hoy estorba.

**Declinar o renovar:** reconocer que una parte del sistema —o el sistema entero— debe transformarse, migrarse o dejar de existir. Negarse a cerrar lo que ya no aporta no es lealtad; es deuda con intereses.

La flecha que vuelve de «declinar» a «nacer» no es decorativa. Cada renovación obliga a reformular el problema, no solo a reescribir el código.

## Lo que sostiene la longevidad

Después de ver sistemas en producción, la lista de factores que predicen supervivencia es sorprendentemente poco tecnológica.

- **Razón económica:** alguien sigue pagando porque el producto sigue resolviendo algo que importa. Sin eso, la mejor arquitectura del mundo es un repositorio abandonado con buena documentación.
- **Valor operativo:** reduce tiempo, errores o incertidumbre en una operación real. Si nadie nota su ausencia, su presencia tampoco aporta mucho.
- **Coste de cambio:** no se mide por lo moderno del stack, sino por lo que cuesta modificar una regla, añadir un campo o integrar un servicio. Una codebase elegante que hay que reconstruir en cada cambio es frágil, no sólida.
- **Memoria:** el producto aprende de sus usuarios y de su comportamiento en producción. Si el único registro del funcionamiento real es la memoria de quien lo escribió, no tenemos un sistema: tenemos un acto de fe.

Falta lo que siempre se menciona primero: lenguaje, framework, número de microservicios. La tecnología habilita; no garantiza. ASML no ganó por elegir MDE, sino por preguntar antes qué hacía realmente el sistema que iba a borrar.

## La arquitectura es una hipótesis

Toda decisión de arquitectura apuesta a que ciertos cambios serán frecuentes y otros raros. El problema empieza cuando esa apuesta se olvida y se convierte en dogma.

La calidad no se mide por la elegancia del diagrama, sino por el coste de equivocarse. En un marketplace multi-tenant, aislar los datos por `tenant_id` en una sola capa de consultas permite corregir una regla en un sitio. Si la misma regla se reparte entre treinta funciones, añadir una marca nueva obliga a revisar treinta sitios. Eso es arquitectura: no estética, sino factura.

## Retirar también es decisión de ingeniería

Cuando el coste de cambio ya no se justifica por el valor generado, cuando no queda nadie que entienda el dominio modelado o cuando cada integración nueva exige un parche especial, mantener el sistema «porque todavía funciona» es confundir funcionamiento con valor.

ASML no habría salvado nada empeñándose en arreglar línea por línea. Cambió la forma de producir código. Decidir qué se apaga, qué se migra por partes y qué se reemplaza es parte del trabajo, y hacerlo a tiempo es más barato que hacerlo tarde.

El software empresarial no se termina el día que se entrega. Se mantiene vivo mientras puede cambiar sin perder su identidad operativa: qué problema resuelve, para quién y con qué coste. Quien solo piensa en el despliegue construye un proyecto. Quien piensa en el despliegue, el uso y el cambio construye un producto.

<NextRead slug="decidir-que-construir" eyebrow="Siguiente lectura · 02/02" title="Decidir qué construir: del problema al valor" />
