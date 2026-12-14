# Prompt 02 — Comparación crítica de implementaciones

## 1. Prompt enviado a Codex

Quiero que realices una revisión crítica de tu implementación actual de calcularMora() y propongas una segunda alternativa.

No modifiques ningún archivo del proyecto.

Compara ambas soluciones considerando:

1. Precisión monetaria: ¿conviene redondear la mora a dos decimales o mantener el resultado sin redondear?
2. Orden de validaciones: ¿deberíamos validar el abono antes de comprobar si existen días vencidos?
3. Cobertura: ¿qué pruebas adicionales recomendarías para NaN, Infinity y -Infinity?
4. Compatibilidad: ¿ambas alternativas conservan el comportamiento anterior?

Presenta las ventajas y desventajas de cada alternativa y recomienda una, justificando técnicamente tu decisión.

No realices cambios, commits ni modificaciones de archivos. Solo quiero el análisis para comparar las dos propuestas.

## 2. Respuesta del agente

Codex recomendó mantener la implementación original.

Sus principales argumentos fueron:

- La fórmula actual conserva el resultado matemático sin redondearlo.
- El redondeo debería realizarse dentro de `calcularMora()` únicamente si se establece que su resultado representa el importe final que se registra o cobra.
- La validación del abono antes de comprobar los días vencidos permite detectar datos inválidos incluso cuando no corresponde aplicar mora.
- Ambas alternativas pueden conservar la compatibilidad con las llamadas de dos argumentos.

También recomendó agregar pruebas para `NaN`, `Infinity` y `-Infinity`, utilizando tanto escenarios con días vencidos como sin ellos.

## 3. Nuestra evaluación

Analizamos la recomendación y coincidimos con mantener la implementación original.

Consideramos que introducir redondeo en esta etapa no es necesario porque el alcance de la funcionalidad consiste en calcular la mora sobre el saldo pendiente y no en registrar una transacción financiera.

También consideramos correcto validar el abono independientemente de los días vencidos, ya que los datos deben cumplir las reglas de entrada.

Aceptamos la recomendación de ampliar la cobertura de pruebas para valores especiales.

## 4. Decisión de ingeniería

Elegimos mantener la primera implementación porque satisface los requisitos establecidos con menor complejidad.

La comparación permitió comprender que una solución debe seleccionarse por su adecuación a los requisitos y no simplemente por incorporar más operaciones o técnicas.

**Principios considerados:** KISS, robustez, testing y diseño por contrato.