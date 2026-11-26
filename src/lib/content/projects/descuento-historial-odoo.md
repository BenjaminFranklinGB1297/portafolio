---
title: Descuento sugerido por historial de compras en Odoo
date: 2026-11-24
summary: Calcular cuánto ha comprado cada cliente en el último año y sugerir un descuento en la cotización, sin pisar los descuentos que ya existen.
stack: [Odoo 19, Python, XML, PostgreSQL, Docker]
tags: [odoo, ventas, descuentos]
draft: false
---

Código: <a href="https://github.com/BenjaminFranklinGB1297/Odoo_Labs" target="_blank" rel="noopener noreferrer">Odoo Labs en GitHub</a>

## El problema

Los descuentos a clientes frecuentes se decidían de memoria o en una hoja aparte. El vendedor no veía cuánto había comprado el cliente, y dos vendedores podían ofrecer porcentajes distintos al mismo cliente.

## La solución

El módulo calcula cuánto compró el cliente en los últimos 12 meses y, según ese monto, sugiere un nivel de descuento. El vendedor decide cuándo aplicarlo con un botón.

```text
Cotización
┌──────────────────────────────────────┐
│ Cliente: Ferretería Los Andes        │
│ Compras (12 meses):      10 500      │
│ Nivel sugerido:          Oro · 5 %   │
│                                      │
│ [ Apply History Discount ]           │
└──────────────────────────────────────┘
```

### Cómo se calcula el historial

| Paso | Qué se toma |
|---|---|
| 1. Suma | Facturas pagadas del último año |
| 2. Resta | Notas de crédito del mismo periodo |
| 3. Resultado | Historial del cliente |

### Niveles

| Nivel | Compras mínimas (12 meses) | Descuento sugerido |
|---|---|---|
| Plata | 5 000 | 3 % |
| Oro | 10 000 | 5 % |
| Diamante | 20 000 | 8 % |

Se aplica el nivel más alto que el cliente cumple.

## Ejemplo

Un cliente compró 12 000 en facturas pagadas y tiene una nota de crédito de 1 500.

```text
Facturas pagadas     12 000
Notas de crédito     −1 500
                     ──────
Historial            10 500

Plata    5 000   ✓
Oro     10 000   ✓   ← nivel aplicado: 5 %
Diamante 20 000  ✗
```

## Convivencia con otras reglas de Odoo

El módulo solo escribe el descuento de las líneas que todavía no tienen uno. No crea ni cambia listas de precios, promociones ni cupones.

| Situación de la línea | Qué hace el módulo |
|---|---|
| Sin descuento | Aplica el porcentaje sugerido |
| Ya tiene descuento (manual o por otra regla) | La deja como está |
| Todas las líneas tienen descuento | No cambia nada y avisa |

Al aplicar, el chatter registra cuántas líneas cambiaron y cuántas se omitieron.


## Resultado

El vendedor ve el historial del cliente y el nivel sugerido desde la cotización, sin salir del flujo de venta. Un clic aplica el descuento solo a las líneas que lo necesitan, y el registro deja constancia de lo que cambió.

Código: <a href="https://github.com/BenjaminFranklinGB1297/Odoo_Labs" target="_blank" rel="noopener noreferrer">Odoo Labs en GitHub</a>
