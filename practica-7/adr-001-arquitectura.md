# ADR-001: Arquitectura para la cooperativa de buses

**Fecha:** 29/11/2026
**Estado:** Aceptado

## 1. Contexto

La cooperativa de buses ha crecido hasta alcanzar 50,000 usuarios
y presenta picos de venta de boletos a las 5:00 a. m.

El gerente propone migrar a microservicios porque ha leído sobre
esta arquitectura en LinkedIn. Sin embargo, considero que una
decisión arquitectónica debe responder a las necesidades reales
del sistema y no a una tendencia tecnológica.

### Atributos de calidad priorizados

- Rendimiento: reducir el tiempo de respuesta durante los picos
  de venta.
- Escalabilidad: soportar el crecimiento de usuarios sin
  comprometer el funcionamiento del sistema.
- Disponibilidad: mantener el servicio operativo durante los
  horarios de mayor demanda.
- Consistencia: evitar la venta duplicada de un mismo asiento.
- Mantenibilidad: facilitar los cambios sin agregar complejidad
  innecesaria al desarrollo y despliegue.

## 2. Opciones evaluadas

### Opción A: Monolito modular

Organizar la aplicación en módulos independientes de usuarios,
rutas, reservas, ventas y pagos, manteniendo un único despliegue.

**Ventajas:**

- Menor complejidad de desarrollo y mantenimiento.
- Facilita las transacciones relacionadas con reservas y pagos.
- Permite escalar horizontalmente mediante varias instancias.
- Menor complejidad operativa que los microservicios.

**Desventajas:**

- Se debe escalar la aplicación completa, aunque solamente
  un módulo presente alta demanda.
- Un fallo grave puede afectar varios módulos.
- Requiere mantener límites claros entre los módulos.

### Opción B: Microservicios

Separar las funcionalidades del sistema en servicios
independientes, cada uno responsable de su dominio y sus datos.

**Ventajas:**

- Permite escalar el servicio de ventas de forma independiente.
- Facilita los despliegues independientes.
- Puede mejorar el aislamiento de fallos.

**Desventajas:**

- Introduce latencia en la comunicación entre servicios.
- Complica las transacciones entre reservas, ventas y pagos.
- Requiere mayor observabilidad y monitoreo.
- Aumenta la complejidad operativa y los costos de mantenimiento.

### Opción C: Serverless

Utilizar funciones bajo demanda para ejecutar las operaciones
del sistema sin administrar directamente los servidores.

**Ventajas:**

- Escalado automático durante los picos de tráfico.
- Pago según el consumo de recursos.
- Menor administración de infraestructura.

**Desventajas:**

- Los cold starts pueden aumentar la latencia.
- Los costos pueden ser variables durante los picos de demanda.
- Mayor dependencia del proveedor de infraestructura.
- El escalado de funciones no elimina los posibles cuellos
  de botella de la base de datos.

## 3. Decisión

He decidido utilizar un monolito modular acompañado de escalado
horizontal, caché y una réplica de lectura cuando las métricas
justifiquen su incorporación.

Tener 50,000 usuarios registrados no significa que todos estén
utilizando el sistema simultáneamente. Por ello, antes de migrar
a microservicios, considero necesario realizar pruebas de carga
y medir los tiempos de respuesta, el consumo de recursos y el
rendimiento de las consultas a la base de datos.

Las mejoras propuestas son:

- Balanceador de carga: distribuir las solicitudes entre
  diferentes instancias de la aplicación durante los picos.
- Caché Redis: almacenar información consultada frecuentemente,
  como rutas y horarios, para reducir las consultas repetitivas.
- Réplica de lectura: atender consultas que toleren datos
  ligeramente desactualizados, sin sobrecargar la BD principal.
- BD principal: gestionar las reservas, ventas, pagos y consultas
  que requieran información actualizada sobre los asientos.

La disponibilidad de los asientos debe validarse directamente
en la base de datos principal mediante transacciones y
restricciones que eviten reservas duplicadas.

Esta decisión aplica los principios KISS y YAGNI, ya que evita
introducir una arquitectura distribuida sin evidencia de que
sea necesaria.

### Diagrama de arquitectura propuesta

```mermaid
flowchart TD
    U[Usuarios] --> B[Balanceador de carga]

    B --> A1[Monolito modular - Instancia 1]
    B --> A2[Monolito modular - Instancia 2]

    A1 --> C[Cache Redis]
    A2 --> C

    A1 --> P[BD principal]
    A2 --> P

    P -->|Replicacion| R[Replica de lectura]

    A1 -->|Lecturas no criticas| R
    A2 -->|Lecturas no criticas| R
```

## 4. Consecuencias

### Consecuencias positivas

- Menor complejidad arquitectónica y operativa.
- Posibilidad de aumentar la capacidad mediante escalado
  horizontal.
- Reducción de consultas repetitivas a la base de datos.
- Mayor facilidad para mantener la consistencia de las ventas.
- Menor complejidad inicial de desarrollo y despliegue.

### Trade-offs aceptados

- Renuncio al escalado independiente de cada módulo.
- Acepto que las réplicas de lectura puedan presentar
  consistencia eventual.
- Acepto la complejidad adicional de invalidar la caché cuando
  cambien los datos almacenados.
- Acepto el costo de mantener varias instancias y componentes
  adicionales cuando sean necesarios.

## 5. Revisión futura de la decisión

La decisión deberá revisarse si las pruebas de carga demuestran
que el monolito modular no satisface los requisitos de rendimiento
o si determinados módulos necesitan escalar y desplegarse de
forma independiente.

No descarto los microservicios como alternativa futura, pero
considero que su implementación debe estar respaldada por
métricas y necesidades reales del sistema, no por una moda
tecnológica.