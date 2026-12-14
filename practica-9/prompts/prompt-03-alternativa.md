# Prompt 03 — Implementación alternativa con redondeo

## 1. Prompt enviado a Codex

Gracias por el análisis. Para completar nuestra comparación, presenta ahora el código JavaScript completo de la segunda alternativa de calcularMora(monto, diasVencidos, abono = 0).

Esta alternativa debe:
- Redondear el resultado de la mora a dos decimales.
- Mantener las validaciones de monto, días y abono.
- Conservar la compatibilidad con las llamadas de dos argumentos.
- Explicar las diferencias respecto a tu primera implementación.

No modifiques archivos, no ejecutes cambios y no realices commits. Solamente presenta el código alternativo y explica sus ventajas y desventajas.

## 2. Respuesta del agente

Codex presentó una segunda implementación utilizando `BigInt` y una función auxiliar llamada `descomponerDecimal()`.

La propuesta realiza las operaciones decimales mediante enteros de precisión arbitraria y convierte el resultado final a dos decimales.

La regla de redondeo propuesta consiste en redondear hacia arriba cuando el resultado cae exactamente a medio centavo.

Ejemplo presentado por Codex:

- Primera alternativa: `calcularMora(10.25, 1)` devuelve `0.5125`.
- Segunda alternativa: `calcularMora(10.25, 1)` devuelve `0.51`.

También explicó que la segunda alternativa conserva las validaciones y la compatibilidad con las llamadas anteriores.

## 3. Nuestra evaluación

Analizamos ambas propuestas y decidimos no incorporar la segunda implementación al proyecto.

Aunque el uso de `BigInt` permite controlar las operaciones decimales y establecer una política explícita de redondeo, también introduce una mayor complejidad en el código.

Consideramos que esta complejidad no está justificada por los requisitos actuales, ya que no se solicitó registrar importes monetarios ni establecer una política de redondeo a centavos.

La primera implementación resulta más sencilla, comprensible y suficiente para el alcance de nuestra funcionalidad.

## 4. Decisión de ingeniería

Aceptamos la primera alternativa y rechazamos la segunda para esta práctica.

No consideramos que la propuesta con `BigInt` sea incorrecta. Simplemente determinamos que no representa la mejor solución para el problema actual.

Si en el futuro la aplicación necesita registrar pagos y manejar importes monetarios con precisión de centavos, podríamos establecer una política de redondeo y evaluar una implementación especializada.

**Principios considerados:** KISS, mantenibilidad, simplicidad y adecuación a los requisitos.