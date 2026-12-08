# Práctica 8 — Pipeline verde + URL viva

## 1. Implementación del pipeline

Se creó el archivo `.github/workflows/ci.yml` para configurar un proceso de integración continua mediante GitHub Actions.

El pipeline se ejecuta automáticamente cuando se realiza un `push` o se crea un `pull request`.

## 2. Pruebas automatizadas

Se configuraron dos pruebas correspondientes a las prácticas anteriores:

- **Práctica 4:** `node practica-4/fiados.test.js` — 6 pruebas superadas.
- **Práctica 5:** `node practica-5/enfermo.test.js` — 4 pruebas superadas.

Ambos archivos se ejecutaron correctamente tanto localmente como en GitHub Actions.

## 3. Evidencia del pipeline

El primer workflow CI #1 finalizó correctamente en GitHub Actions.

- Evento push: exitoso.
- Evento pull_request: exitoso.
- Estado general: Success.

![Ejecución exitosa del pipeline](captura-ci.png)

## 4. URL pública

URL de GitHub Pages:(https://darlenybeny.github.io/isw2-practicas/)

## 5. Funcionamiento del pipeline

Nuestro pipeline utiliza GitHub Actions para descargar el repositorio, preparar el entorno de Node.js y ejecutar automáticamente las pruebas de las prácticas 4 y 5. Si alguna prueba falla, el trabajo se marca como fallido y permite identificar el problema antes de integrar los cambios.

## 6. Mejoras futuras

Posteriormente agregaríamos herramientas de lint para mantener la calidad del código y pruebas E2E para verificar el funcionamiento completo de la aplicación desde la perspectiva del usuario.