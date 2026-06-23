
/**
 * MetricCard
 * Componente reutilizable para presentar métricas e indicadores individuales en el Dashboard.
 *
 * @param {Object} props
 * @param {string} props.etiqueta - Nombre o título de la métrica
 * @param {string|number} props.valor - Valor numérico o texto a mostrar
 * @param {string} [props.unidad] - Unidad de medida opcional (ej: "ha")
 * @param {string} props.icono - Icono emoji o representativo
 * @param {string} props.color - Clases de fondo y borde de Tailwind CSS (ej: "bg-emerald-50 border-emerald-200")
 * @param {string} props.colorValor - Clases de color de texto de Tailwind CSS para el valor (ej: "text-emerald-800")
 */
function MetricCard({ etiqueta, valor, unidad, icono, color, colorValor }) {
  return (
    <div className={`flex items-center gap-4 p-4 rounded-2xl border ${color}`}>
      <span className="text-3xl" role="img" aria-label={etiqueta}>
        {icono}
      </span>
      <div>
        <p className="text-xs text-stone-400 uppercase tracking-wider font-medium">
          {etiqueta}
        </p>
        <p className={`text-2xl font-bold ${colorValor}`}>
          {valor}
          {unidad && (
            <span className="text-sm font-medium ml-1">{unidad}</span>
          )}
        </p>
      </div>
    </div>
  );
}

export default MetricCard;
