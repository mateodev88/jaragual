import { calcularTotalPlantas, calcularTotalArea, obtenerDistribucionEstados } from '../utils/calculos';
import MetricCard from './MetricCard';

// Colores diferenciados por estado — consistente con LoteCard
const estadoBadgeConfig = {
  Crecimiento: 'bg-emerald-100 text-emerald-800',
  Producción: 'bg-green-100  text-green-800',
  Renovación: 'bg-amber-100  text-amber-800',
  Zoca: 'bg-orange-100 text-orange-800',
};

function ResumenDashboard({ lotes }) {
  // Cálculos derivados del array de lotes recibido por props
  const totalLotes = lotes.length;
  const totalPlantas = calcularTotalPlantas(lotes);
  const totalArea = calcularTotalArea(lotes);

  // Conteo de lotes por estado para indicadores rápidos
  const conteoEstados = obtenerDistribucionEstados(lotes);

  // Definición de tarjetas de métricas principales
  const metricas = [
    {
      id: 'total-lotes',
      etiqueta: 'Total Lotes',
      valor: totalLotes,
      unidad: '',
      icono: '🗺️',
      color: 'bg-emerald-50 border-emerald-200',
      colorValor: 'text-emerald-800',
    },
    {
      id: 'total-plantas',
      etiqueta: 'Total Plantas',
      valor: totalPlantas.toLocaleString('es-CO'),
      unidad: '',
      icono: '🌱',
      color: 'bg-green-50 border-green-200',
      colorValor: 'text-green-800',
    },
    {
      id: 'area-total',
      etiqueta: 'Área Total',
      valor: totalArea.toFixed(1),
      unidad: 'ha',
      icono: '📐',
      color: 'bg-amber-50 border-amber-200',
      colorValor: 'text-amber-800',
    },
  ];

  return (
    <section className="mb-8">

      {/* Título de sección */}
      <h2 className="text-xl font-bold text-stone-800 mb-5">
        Resumen General
      </h2>

      {/* Tarjetas de métricas principales */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        {metricas.map((metrica) => (
          <MetricCard
            key={metrica.id}
            etiqueta={metrica.etiqueta}
            valor={metrica.valor}
            unidad={metrica.unidad}
            icono={metrica.icono}
            color={metrica.color}
            colorValor={metrica.colorValor}
          />
        ))}
      </div>

      {/* Distribución por estado — badges con color diferenciado */}
      <div className="bg-white rounded-2xl border border-stone-200 p-4">
        <h3 className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">
          Distribución por Estado
        </h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(conteoEstados).map(([estado, cantidad]) => (
            <span
              key={estado}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${estadoBadgeConfig[estado] || 'bg-stone-100 text-stone-700'}`}
            >
              <span className="font-bold">{cantidad}</span>
              {estado}
            </span>
          ))}
        </div>
      </div>

    </section>
  );
}

export default ResumenDashboard;
