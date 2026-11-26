---
title: Compatibilidad de vehículos en productos de Odoo
date: 2026-11-24
summary: Relacionar productos con marca, modelo y versión de vehículos, con validaciones que evitan datos contradictorios.
stack: [Odoo 19, Python, PostgreSQL, XML, Docker]
tags: [odoo, catálogo, automotriz]
draft: false
---

Código: <a href="https://github.com/BenjaminFranklinGB1297/Odoo_Labs" target="_blank" rel="noopener noreferrer">Odoo Labs en GitHub</a>

## El problema

La compatibilidad de un producto suele guardarse como texto libre: "Toyota Corolla 2018, 2019, quizá 2021…". Funciona hasta que hay que buscar, filtrar o mantener la información. Además, un mismo modelo cambia de motor, transmisión y años, así que hace falta precisión por versión.

## La solución

Un catálogo de tres niveles conectado directamente con el producto:

```text
Marca → Modelo → Versión

Toyota
└── Corolla
    ├── 1.8 XLi · Automático · 2014–2018
    └── 2.0 XEi · Automático · 2019–2022
```

Cada producto declara su compatibilidad por modelo, y para cada modelo elige una de dos opciones:

| Opción | Significado | Ejemplo |
|---|---|---|
| **All Versions** | Sirve para todas las versiones del modelo | Filtro de aire en todo el Corolla |
| **Versiones específicas** | Sirve solo para las versiones elegidas | Filtro de aceite solo para el 1.8 XLi |

## Ejemplos de productos

**FA-001 · Filtro de aire**

| Modelo | Compatible con |
|---|---|
| Toyota Corolla | Todas las versiones |

**FO-001 · Filtro de aceite**

| Modelo | Compatible con |
|---|---|
| Toyota Corolla | Solo 1.8 XLi |
| Toyota Hilux | Solo 2.4 D-4D |

**BU-001 · Bujía**

| Modelo | Compatible con |
|---|---|
| Hyundai Tucson | Solo 1.6 Turbo |
| Kia Sportage | Solo 2.0 LX |
| Volkswagen Jetta | Solo 1.4 TSI |

Un producto puede tener varios modelos, pero solo una línea por modelo: FO-001 no puede tener dos líneas de Corolla.

## Reglas que evitan errores

```text
¿La versión pertenece al modelo elegido?      → si no, no se guarda
¿All Versions activado y versiones elegidas?  → si sí, no se guarda
¿All Versions apagado y sin versiones?        → si sí, no se guarda
¿Dos líneas del mismo producto y modelo?      → si sí, no se guarda
```

Estas reglas se validan al guardar, así que no dependen de que el usuario recuerde revisarlas.

## Años: mejora futura

Hoy el año va dentro del nombre de la versión, como en el ejemplo de arriba. Eso permite leerlo, pero no filtrar por año. La mejora pendiente es añadir a cada versión un año inicial y un año final para poder buscar por año.

## Resultado

La compatibilidad pasa de texto libre a datos estructurados por marca, modelo y versión. Un producto puede cubrir modelos completos o solo versiones concretas, y las combinaciones contradictorias se bloquean al guardar.

Código: <a href="https://github.com/BenjaminFranklinGB1297/Odoo_Labs" target="_blank" rel="noopener noreferrer">Odoo Labs en GitHub</a>
