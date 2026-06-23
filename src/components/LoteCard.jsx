import { calcularEdadLote, calcularDensidadSiembra, formatearFechaSiembra } from '../utils/calculos';

// Mapeo de colores por estado del lote
const estadoConfig = {
  Crecimiento: {
    bg: 'bg-emerald-100',
    text: 'text-emerald-800',
    dot: 'bg-emerald-500',
  },
  Producción: {
    bg: 'bg-green-100',
    text: 'text-green-800',
    dot: 'bg-green-600',
  },
  Renovación: {
    bg: 'bg-amber-100',
    text: 'text-amber-800',
    dot: 'bg-amber-500',
  },
  Zoca: {
    bg: 'bg-orange-100',
    text: 'text-orange-800',
    dot: 'bg-orange-500',
  },
};

function LoteCard({ lote }) {
  const { nombre, variedad, plantas, area, altitud, fechaSiembra, estado, distanciaSiembra } = lote;

  // Configuración visual del estado, con fallback genérico
  const config = estadoConfig[estado] || {
    bg: 'bg-stone-100',
    text: 'text-stone-700',
    dot: 'bg-stone-400',
  };

  // Formateo de fecha legible o indicador de sin datos
  const fechaFormateada = formatearFechaSiembra(fechaSiembra);

  // Datos calculados mediante funciones utilitarias (no almacenados en el JSON)
  const edadLote = calcularEdadLote(fechaSiembra);
  const densidad = calcularDensidadSiembra(plantas, area);

  return (
    <article className="bg-white rounded-2xl shadow-md border border-stone-200 p-5 flex flex-col gap-4 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">

      {/* Encabezado: nombre del lote + badge de estado */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-bold text-stone-800">{nombre}</h3>
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text} shrink-0`}>
          <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`}></span>
          {estado}
        </span>
      </div>

      {/* Variedad destacada */}
      <p className="text-sm font-medium text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100">
        🌿 {variedad}
      </p>

      {/* Cuadrícula de datos del lote */}
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">

        <div>
          <dt className="text-xs text-stone-400 uppercase tracking-wider font-medium">Plantas</dt>
          <dd className="text-stone-700 font-semibold mt-0.5">{plantas.toLocaleString('es-CO')}</dd>
        </div>

        <div>
          <dt className="text-xs text-stone-400 uppercase tracking-wider font-medium">Área</dt>
          <dd className="text-stone-700 font-semibold mt-0.5">{area} ha</dd>
        </div>

        <div>
          <dt className="text-xs text-stone-400 uppercase tracking-wider font-medium">Altitud</dt>
          <dd className="text-stone-700 font-semibold mt-0.5">{altitud} m.s.n.m.</dd>
        </div>

        <div>
          <dt className="text-xs text-stone-400 uppercase tracking-wider font-medium">Distancia</dt>
          <dd className="text-stone-700 font-semibold mt-0.5">{distanciaSiembra} m</dd>
        </div>

        {/* Separador visual: datos estáticos (JSON) vs. datos calculados (código) */}
        <div className="col-span-2 border-t border-dashed border-stone-100" />

        <div>
          <dt className="text-xs text-stone-400 uppercase tracking-wider font-medium">Edad del lote</dt>
          <dd className="text-stone-700 font-semibold mt-0.5">⏱ {edadLote}</dd>
        </div>

        <div>
          <dt className="text-xs text-stone-400 uppercase tracking-wider font-medium">Densidad</dt>
          <dd className="text-stone-700 font-semibold mt-0.5">📊 {densidad}</dd>
        </div>

      </dl>

      {/* Fecha de siembra en pie de tarjeta */}
      <div className="pt-3 border-t border-stone-100">
        <p className="text-xs text-stone-400">
          <span className="font-medium text-stone-500">Siembra: </span>
          {fechaFormateada}
        </p>
      </div>

    </article>
  );
}

export default LoteCard;
