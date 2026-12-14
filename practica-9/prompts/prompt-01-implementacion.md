# Prompt 01 — Implementación de abonos parciales

## 1. Prompt enviado a Codex

[# Prompt 1 — Implementación de abonos parciales

Actúa como un agente de desarrollo de software trabajando en un proyecto JavaScript existente.



Necesito implementar una funcionalidad de abonos parciales en la calculadora de fiados de la Práctica 4.

## Contexto

Archivo principal: `practica-4/fiados.js`



Archivo de pruebas: `practica-4/fiados.test.js`



La función existente es:



`calcularMora(monto, diasVencidos)`



Actualmente calcula una mora del 5% sobre el monto original cuando existen días vencidos.

## Requisitos

1. Amplía la función para aceptar un tercer parámetro opcional: `abono`, cuyo valor predeterminado sea 0.
2. Calcula la mora sobre el saldo pendiente: (monto - abono) \* 0.05.
3. Rechaza abonos negativos con el mensaje: "El abono no puede ser negativo".
4. Rechaza abonos no numéricos o no finitos con el mensaje: "El abono debe ser un número válido".
5. Rechaza abonos superiores al monto adeudado con el mensaje: "El abono no puede superar el monto adeudado".
6. Si el abono cubre toda la deuda, la mora debe ser cero.
7. Conserva el comportamiento anterior cuando no se proporciona un abono.
8. Mantén las validaciones y los seis tests originales.

## Restricciones

- Modifica únicamente `practica-4/fiados.js`.
- No modifiques los tests.
- No agregues dependencias.
- No cambies la arquitectura del proyecto.
- No realices refactorizaciones que no sean necesarias.

## Validación

Ejecuta `node practica-4/fiados.test.js` después de implementar.



Explica qué cambios realizaste y cómo cada uno satisface los requisitos.



No hagas commit ni merge. El desarrollador revisará el diff antes de aceptar los cambios.]

## 2. Respuesta del agente

[Implementé los abonos parciales en [practica-4/fiados.js](C:/Users/Abi-GB-Laptop/isw2-practicas/practica-4/fiados.js).
- calcularMora(monto, diasVencidos, abono = 0) conserva el cálculo anterior cuando se omite el abono. Si hay días vencidos, aplica el 5 % al saldo pendiente con (monto - abono) * 0.05. Cuando el abono cubre toda la deuda, la mora es cero.
- Los abonos negativos se rechazan con «El abono no puede ser negativo», los no numéricos o no finitos con «El abono debe ser un número válido» y los superiores a la deuda con «El abono no puede superar el monto adeudado».
- Se conservan las validaciones originales del monto y de los días vencidos. Con un abono válido y cero o menos días vencidos, la mora sigue siendo cero.
node practica-4/fiados.test.js pasó las 11 pruebas existentes, incluidas las seis originales. También verifiqué los casos NaN, Infinity y -Infinity. El diff se limita a fiados.js y queda disponible para revisión.]

## 3. Verificación realizada por nosotros

[Después de recibir la implementación de Codex, realizamos nuestras propias comprobaciones para verificar que el resultado cumpliera con los requisitos establecidos.

Pruebas automatizadas

Ejecutamos el comando:

node practica-4/fiados.test.js

Resultado: 11 de 11 pruebas aprobadas.

Los seis tests originales continuaron funcionando.

Los cinco tests nuevos de abonos parciales fueron aprobados.

Se comprobó el cálculo de la mora sobre el saldo pendiente.

Se verificó la compatibilidad cuando no se proporciona un abono.

Se comprobó el rechazo de abonos inválidos y superiores a la deuda.

Revisión del código

Ejecutamos:

git diff --check

No se reportaron errores de formato en el diff.

También verificamos el estado de Git y comprobamos que Codex modificó únicamente practica-4/fiados.js, sin alterar nuestros tests.

Verificación adicional de valores especiales

Ejecutamos una comprobación independiente utilizando NaN, Infinity y -Infinity como valores del abono.

Los tres casos fueron rechazados correctamente con el mensaje:

El abono debe ser un número válido.

Esta comprobación adicional nos permitió verificar el comportamiento de las validaciones, aunque estos casos todavía no forman parte de nuestra suite automatizada.]

## 4. Evaluación humana

[Después de revisar el código generado y ejecutar nuestras propias pruebas, decidimos aceptar la implementación de Codex con las siguientes consideraciones:

1. Precisión monetaria

Observamos que la operación utiliza números de punto flotante de JavaScript y puede producir resultados con más de dos decimales.

Consideramos utilizar redondeo a dos decimales, pero decidimos no incorporarlo porque el requisito de esta práctica consiste en calcular la mora, no registrar una transacción monetaria.

Aceptamos mantener el cálculo original por ser suficiente para el alcance definido.

Principio aplicado: robustez y precisión de datos.

2. Cobertura de pruebas

El agente indicó que había comprobado valores como NaN e infinitos, pero nuestros tests no contemplaban explícitamente esos escenarios.

Por ello, realizamos verificaciones independientes y comprobamos que los tres valores fueran rechazados correctamente.

Consideramos que las afirmaciones del agente deben respaldarse con pruebas reproducibles y no aceptarse sin verificación.

Principio aplicado: testing y verificabilidad.

3. Orden de las validaciones

Observamos que Codex valida el abono antes de comprobar si existen días vencidos.

Analizamos esta decisión y consideramos correcto mantenerla, porque los datos deben cumplir las reglas de validación incluso cuando no se necesita calcular mora.

Esto evita aceptar información inválida dependiendo de las condiciones de ejecución.

Principio aplicado: diseño por contrato y validación de entradas.

Decisión final

Aceptamos la implementación de Codex porque cumple los requisitos definidos, conserva la funcionalidad anterior y supera nuestras pruebas.

No aceptamos automáticamente sus decisiones: analizamos las alternativas, identificamos posibles limitaciones y justificamos por qué mantuvimos la solución original.]