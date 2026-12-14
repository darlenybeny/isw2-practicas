
const { calcularMora } = require('./fiados');

function test(nombre, fn) {
  try {
    fn();
    console.log(`PASS: ${nombre}`);
  } catch (error) {
    console.error(`FAIL: ${nombre} - ${error.message}`);
    process.exitCode = 1;
  }
}

function assertEqual(actual, esperado) {
  if (actual !== esperado) {
    throw new Error(`Esperado: ${esperado}, recibido: ${actual}`);
  }
}
function assertThrows(fn, mensajeEsperado) {
  let mensaje = '';

  try {
    fn();
  } catch (error) {
    mensaje = error.message;
  }

  assertEqual(mensaje, mensajeEsperado);
}

// Test 1: Camino feliz
test('calcula 5% de mora para un fiado vencido', () => {
  // Arrange
  const monto = 1000;
  const diasVencidos = 5;

  // Act
  const resultado = calcularMora(monto, diasVencidos);

  // Assert
  assertEqual(resultado, 50);
});

// Test 2: Caso borde - monto negativo

test('rechaza un monto negativo', () => {
  // Arrange
  const monto = -100;
  const diasVencidos = 5;
  let lanzoErrorCorrecto = false;

  // Act
  try {
    calcularMora(monto, diasVencidos);
  } catch (error) {
    lanzoErrorCorrecto =
      error.message === 'El monto no puede ser negativo';
  }

  // Assert
  assertEqual(lanzoErrorCorrecto, true);
});


 // Test 3: Cero dias vencidos
test('no aplica mora si tiene cero dias vencidos', () => {
  // Arrange
  const monto = 1000;
  const diasVencidos = 0;

  // Act
  const resultado = calcularMora(monto, diasVencidos);

  // Assert
  assertEqual(resultado, 0);
});

// Test 4: Monto igual a cero
test('devuelve cero si el monto es cero', () => {
  // Arrange
  const monto = 0;
  const diasVencidos = 5;

  // Act
  const resultado = calcularMora(monto, diasVencidos);

  // Assert
  assertEqual(resultado, 0);
});

// Test 5: Dias negativos
test('no aplica mora si los dias son negativos', () => {
  // Arrange
  const monto = 500;
  const diasVencidos = -2;

  // Act
  const resultado = calcularMora(monto, diasVencidos);

  // Assert
  assertEqual(resultado, 0);
});

// Test 6: Dias no numericos
test('rechaza dias vencidos no numericos', () => {
  // Arrange
  const monto = 500;
  const diasVencidos = 'cinco';
  let mensajeError = '';

  // Act
  try {
    calcularMora(monto, diasVencidos);
  } catch (error) {
    mensajeError = error.message;
  }

  // Assert
  assertEqual(
    mensajeError,
    'El monto y los días deben ser números válidos'
  );
});

// PRÁCTICA 9: Tests de abonos parciales
// Estos tests definen el contrato antes de implementar.

// Test 7: Abono parcial
test('calcula la mora sobre el saldo después de un abono parcial', () => {
  const resultado = calcularMora(1000, 5, 400);
  assertEqual(resultado, 30);
});

// Test 8: Sin abono
test('mantiene el cálculo original cuando no se realiza un abono', () => {
  const resultado = calcularMora(1000, 5, 0);
  assertEqual(resultado, 50);
});

// Test 9: Liquidación total
test('no genera mora cuando el abono cubre toda la deuda', () => {
  const resultado = calcularMora(1000, 5, 1000);
  assertEqual(resultado, 0);
});

// Test 10: Abonos inválidos
test('rechaza abonos negativos o no numéricos', () => {
  assertThrows(
    () => calcularMora(1000, 5, -100),
    'El abono no puede ser negativo'
  );

  assertThrows(
    () => calcularMora(1000, 5, 'cien'),
    'El abono debe ser un número válido'
  );
});

// Test 11: Abono superior a la deuda
test('rechaza un abono superior al monto adeudado', () => {
  assertThrows(
    () => calcularMora(1000, 5, 1200),
    'El abono no puede superar el monto adeudado'
  );
});

