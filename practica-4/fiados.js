
function calcularMora(monto, diasVencidos, abono = 0) {
  // Validar que ambos valores sean números
  if (!Number.isFinite(monto) ||
      !Number.isFinite(diasVencidos)) {
    throw new Error(
      'El monto y los días deben ser números válidos'
    );
  }

  // Rechazar montos negativos
  if (monto < 0) {
    throw new Error('El monto no puede ser negativo');
  }

  if (!Number.isFinite(abono)) {
    throw new Error('El abono debe ser un número válido');
  }

  if (abono < 0) {
    throw new Error('El abono no puede ser negativo');
  }

  if (abono > monto) {
    throw new Error('El abono no puede superar el monto adeudado');
  }

  // Si no está vencido, no se aplica mora
  if (diasVencidos <= 0) {
    return 0;
  }

  // Calcular el 5% de mora sobre el saldo pendiente
  return (monto - abono) * 0.05;
}

module.exports = { calcularMora };
