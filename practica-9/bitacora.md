# Práctica 9 — Sesión agéntica documentada

## 1. Objetivo

Implementar una funcionalidad de abonos parciales en la calculadora de fiados desarrollada en la Práctica 4, utilizando un agente de inteligencia artificial como asistente de desarrollo.

El objetivo no fue únicamente obtener una funcionalidad que funcionara, sino demostrar nuestra capacidad para definir requisitos, dirigir al agente, revisar sus propuestas y tomar decisiones técnicas fundamentadas.

## 2. Feature seleccionada

**Abonos parciales en la calculadora de fiados.**

Se amplió la función `calcularMora(monto, diasVencidos)` para aceptar un tercer parámetro opcional:

`calcularMora(monto, diasVencidos, abono = 0)`

La mora del 5% se calcula sobre el saldo pendiente después de descontar el abono.

Fórmula:

`mora = (monto - abono) * 0.05`

Se establecieron las siguientes reglas:

- El abono predeterminado es cero.
- No se permiten abonos negativos.
- No se permiten abonos no numéricos o no finitos.
- No se permiten abonos superiores a la deuda.
- Si el abono cubre toda la deuda, la mora es cero.
- Si no existen días vencidos, no se aplica mora.
- Las llamadas anteriores de dos argumentos deben seguir funcionando.

## 3. Desarrollo mediante TDD

Antes de solicitar la implementación al agente, escribimos cinco nuevos tests en `practica-4/fiados.test.js`.

Los tests definieron los siguientes comportamientos:

1. Calcular la mora sobre el saldo después de un abono parcial.
2. Mantener el cálculo original cuando no existe un abono.
3. No generar mora cuando el abono cubre toda la deuda.
4. Rechazar abonos negativos y no numéricos.
5. Rechazar abonos superiores al monto adeudado.

### Evidencia del primer commit

Commit: `6fe3922`

Mensaje: `test(practica-9): definir contrato de abonos parciales`

Este commit se realizó antes de solicitar la implementación a la IA.

Al ejecutar inicialmente las pruebas, los seis tests originales pasaron y los nuevos comportamientos todavía no estaban implementados. Esto permitió comprobar que nuestros tests detectaban las funcionalidades pendientes.

## 4. Herramienta utilizada

Utilizamos Codex integrado en Visual Studio Code, trabajando en modo local sobre el repositorio.

Rama de trabajo: `feature/practica-9`.

Archivo autorizado para la implementación: `practica-4/fiados.js`.

Se indicó expresamente al agente que no modificara los tests, no agregara dependencias y no realizara commits.

## 5. Resultado de la implementación

El agente modificó únicamente `practica-4/fiados.js`.

Cambios realizados:

- Incorporación del parámetro opcional `abono = 0`.
- Validación de valores no numéricos y no finitos.
- Rechazo de abonos negativos.
- Rechazo de abonos superiores a la deuda.
- Cálculo de mora sobre el saldo pendiente.
- Conservación de las validaciones originales y compatibilidad con las llamadas anteriores.

El diff reportó 15 inserciones y 3 eliminaciones.

## 6. Revisión crítica del código generado

### Observación 1. Precisión monetaria

**Problema identificado:**

La implementación utiliza operaciones con `Number` de JavaScript. Esto puede producir resultados con fracciones decimales y pequeñas imprecisiones propias de la aritmética de punto flotante.

**Principio aplicado:** robustez y precisión de datos.

**Decisión:** aceptamos la implementación original porque el contrato solicitado no establecía una política de redondeo. La función calcula la mora, pero no registra una transacción monetaria.

No consideramos necesario introducir una lógica adicional de redondeo dentro de esta función.

### Observación 2. Cobertura de valores especiales

**Problema identificado:**

El agente indicó que verificó valores como `NaN`, `Infinity` y `-Infinity`. Sin embargo, estos casos no estaban incluidos explícitamente en nuestros cinco nuevos tests.

**Principio aplicado:** testing y verificabilidad.

**Decisión:** no consideramos suficiente una afirmación del agente como evidencia de pruebas automatizadas. Realizamos una comprobación independiente de esos valores para verificar el comportamiento de las validaciones.

Como mejora futura, recomendamos incorporar estos escenarios a la suite automatizada.

### Observación 3. Orden de las validaciones

**Problema identificado:**

El agente valida el abono antes de comprobar si existen días vencidos. Por lo tanto, un abono inválido se rechaza incluso cuando no corresponde aplicar mora.

**Principio aplicado:** diseño por contrato y validación de entradas.

**Decisión:** aceptamos este comportamiento porque consideramos que los datos deben ser válidos independientemente de que la operación llegue a necesitar el cálculo de mora.

Esto evita que la función acepte información inconsistente en determinados escenarios.

## 7. Comparación de alternativas

Solicitamos al agente una segunda propuesta para comparar diferentes decisiones de implementación.

### Alternativa A: implementación original

Utiliza:

`(monto - abono) * 0.05`

Ventajas:
- Código sencillo.
- Fácil mantenimiento.
- Conserva las fracciones del resultado.
- No introduce dependencias ni complejidad adicional.

Desventaja:
- Está sujeta a las limitaciones de precisión de los números de punto flotante.

### Alternativa B: redondeo utilizando BigInt

El agente propuso una implementación que descompone los valores decimales, realiza operaciones con `BigInt` y redondea el resultado a dos decimales.

Ventajas:
- Control explícito del redondeo.
- Mayor control de las operaciones decimales intermedias.
- Permite definir una regla para los empates de medio centavo.

Desventajas:
- Mayor cantidad de código.
- Más complejidad de mantenimiento.
- Cambia el resultado funcional al eliminar las fracciones inferiores al centavo.

### Decisión final

Elegimos la alternativa A porque se ajusta mejor al alcance original de la práctica.

La alternativa B podría ser útil si posteriormente se establece un requisito de registro de importes monetarios con precisión de dos decimales.

No elegimos una solución por ser más sofisticada, sino por ser la más adecuada para los requisitos definidos.

## 8. Validación final

Se ejecutó:

`node practica-4/fiados.test.js`

Resultado:

- Seis tests originales aprobados.
- Cinco tests nuevos aprobados.
- Total: 11 tests aprobados.

También se ejecutó:

`git diff --check`

Sin errores reportados.

El estado de Git confirmó que el archivo de pruebas permaneció sin modificaciones pendientes después del commit inicial y que la implementación se realizó únicamente en `fiados.js`.

## 9. Conclusión

Esta práctica permitió comprobar que utilizar inteligencia artificial en el desarrollo de software no significa delegar todas las decisiones técnicas.

Primero definimos el comportamiento mediante pruebas, posteriormente dirigimos al agente con instrucciones concretas y finalmente revisamos críticamente el código generado.

La comparación de alternativas nos permitió reconocer que una solución técnicamente más sofisticada no siempre representa la mejor decisión.

El valor del agente estuvo en acelerar la implementación, mientras que nuestra responsabilidad como desarrolladoras fue establecer los requisitos, comprobar los resultados y decidir qué propuesta aceptar.

**La IA genera propuestas; el criterio profesional determina cuáles llegan al producto.**
## 10. Prompts utilizados durante la sesión agéntica

Durante esta práctica utilizamos tres prompts para dirigir el trabajo de Codex:

**Prompt 1 — Implementación de abonos parciales**

Solicitamos al agente implementar la funcionalidad de abonos parciales en `practica-4/fiados.js`, respetando los requisitos definidos previamente mediante nuestros tests. Se estableció como restricción no modificar los tests ni realizar commits.

Archivo: `prompts/prompt-01-implementacion.md`

**Prompt 2 — Comparación crítica**

Solicitamos al agente analizar su propia implementación y proponer una segunda alternativa, comparando la precisión monetaria, el orden de las validaciones, la cobertura de pruebas y la compatibilidad.

Archivo: `prompts/prompt-02-comparacion.md`

**Prompt 3 — Alternativa con redondeo**

Solicitamos al agente presentar el código completo de una segunda implementación que utilizara `BigInt` para redondear la mora a dos decimales, sin modificar los archivos del proyecto.

Archivo: `prompts/prompt-03-alternativa.md`

Los tres prompts completos, las respuestas del agente y nuestras evaluaciones se documentaron en sus respectivos archivos.

La interacción permitió comparar alternativas y tomar decisiones fundamentadas, manteniendo el control del desarrollo por parte de las desarrolladoras.