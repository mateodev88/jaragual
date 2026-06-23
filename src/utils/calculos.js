/**
 * calculos.js
 * Funciones utilitarias para el Dashboard de Mi Jaragual.
 * Son funciones puras: solo dependen de sus argumentos, no de estado externo.
 */

/**
 * Calcula la edad de un lote a partir de su fecha de siembra.
 * El resultado se expresa en lenguaje natural en español.
 *
 * @param {string|null} fechaSiembra - Fecha en formato ISO 8601 (ej: "2025-02-06") o null
 * @returns {string} Edad legible (ej: "1 año y 4 meses", "3 meses") o mensaje descriptivo
 */
export function calcularEdadLote(fechaSiembra) {
  // Caso: fecha no registrada en el JSON
  if (!fechaSiembra) return 'Sin fecha registrada';

  // Se agrega la hora del mediodía para evitar desfases por zona horaria
  const inicio = new Date(fechaSiembra + 'T12:00:00');
  const hoy    = new Date();

  // Validación: la fecha de siembra no puede ser en el futuro
  if (inicio > hoy) return 'Fecha inválida';

  // Cálculo de meses totales transcurridos
  let meses = (hoy.getFullYear() - inicio.getFullYear()) * 12
            + (hoy.getMonth()    - inicio.getMonth());

  // Ajuste si el día actual aún no llegó al día de siembra en este mes
  if (hoy.getDate() < inicio.getDate()) meses--;

  // Casos extremos
  if (meses < 0)  return 'Sin datos';
  if (meses === 0) return 'Menos de 1 mes';

  const años           = Math.floor(meses / 12);
  const mesesRestantes = meses % 12;

  // Solo meses (menos de un año)
  if (años === 0) {
    return `${meses} ${meses === 1 ? 'mes' : 'meses'}`;
  }

  // Años exactos, sin meses sobrantes
  if (mesesRestantes === 0) {
    return `${años} ${años === 1 ? 'año' : 'años'}`;
  }

  // Años + meses
  return `${años} ${años === 1 ? 'año' : 'años'} y ${mesesRestantes} ${mesesRestantes === 1 ? 'mes' : 'meses'}`;
}

/**
 * Calcula la densidad de siembra en plantas por hectárea.
 *
 * @param {number} plantas - Cantidad total de plantas del lote
 * @param {number} area    - Área del lote en hectáreas
 * @returns {string} Densidad formateada (ej: "1.200 pl/ha") o "Sin datos" si el área es inválida
 */
export function calcularDensidadSiembra(plantas, area) {
  if (!area || area <= 0 || !plantas) return 'Sin datos';

  const densidad = Math.round(plantas / area);
  return `${densidad.toLocaleString('es-CO')} pl/ha`;
}

/**
 * Calcula el total de plantas sumando todos los lotes.
 *
 * @param {Array} lotes - Lista de lotes
 * @returns {number} Suma de plantas
 */
export function calcularTotalPlantas(lotes) {
  if (!Array.isArray(lotes)) return 0;
  return lotes.reduce((acc, lote) => acc + (lote.plantas || 0), 0);
}

/**
 * Calcula el área total sumando todos los lotes.
 *
 * @param {Array} lotes - Lista de lotes
 * @returns {number} Suma de área en hectáreas
 */
export function calcularTotalArea(lotes) {
  if (!Array.isArray(lotes)) return 0;
  return lotes.reduce((acc, lote) => acc + (lote.area || 0), 0);
}

/**
 * Agrupa y cuenta los lotes según su estado de producción.
 *
 * @param {Array} lotes - Lista de lotes
 * @returns {Object} Conteo por estado (ej: { Crecimiento: 3, Producción: 1 })
 */
export function obtenerDistribucionEstados(lotes) {
  if (!Array.isArray(lotes)) return {};
  return lotes.reduce((acc, lote) => {
    if (lote.estado) {
      acc[lote.estado] = (acc[lote.estado] || 0) + 1;
    }
    return acc;
  }, {});
}

/**
 * Formatea una fecha de siembra a un formato local legible en español.
 *
 * @param {string|null} fechaSiembra - Fecha en formato ISO 8601 (ej: "2025-02-06") o null
 * @returns {string} Fecha formateada (ej: "6 de febrero de 2025") o "Sin fecha registrada"
 */
export function formatearFechaSiembra(fechaSiembra) {
  if (!fechaSiembra) return 'Sin fecha registrada';
  return new Date(fechaSiembra + 'T12:00:00').toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

