
/**
 * FiltrosLotes
 * Componente que provee controles interactivos para buscar lotes por texto y filtrarlos
 * según su estado y variedad.
 *
 * @param {Object} props
 * @param {string} props.busqueda - Término de búsqueda actual
 * @param {function} props.setBusqueda - Función para actualizar la búsqueda
 * @param {string} props.filtroEstado - Estado seleccionado para el filtro
 * @param {function} props.setFiltroEstado - Función para actualizar el filtro de estado
 * @param {string} props.filtroVariedad - Variedad seleccionada para el filtro
 * @param {function} props.setFiltroVariedad - Función para actualizar el filtro de variedad
 * @param {Array<string>} props.variedades - Lista de todas las variedades disponibles para el selector
 */
function FiltrosLotes({
  busqueda,
  setBusqueda,
  filtroEstado,
  setFiltroEstado,
  filtroVariedad,
  setFiltroVariedad,
  variedades,
}) {
  const tieneFiltrosActivos = busqueda || filtroEstado || filtroVariedad;

  const handleLimpiar = () => {
    setBusqueda('');
    setFiltroEstado('');
    setFiltroVariedad('');
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200 p-5 mb-8 shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4 items-end">
        {/* Búsqueda por Texto */}
        <div className="sm:col-span-1 lg:col-span-2">
          <label htmlFor="input-busqueda" className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
            Buscar Lote o Variedad
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-stone-400 pointer-events-none">
              🔍
            </span>
            <input
              id="input-busqueda"
              type="text"
              className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 pl-9 pr-4 text-sm text-stone-700 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-all"
              placeholder="Ej: Lote 1, Laurina..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>
        </div>

        {/* Filtrar por Estado */}
        <div>
          <label htmlFor="select-estado" className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
            Estado del Lote
          </label>
          <select
            id="select-estado"
            className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-all cursor-pointer"
            value={filtroEstado}
            onChange={(e) => setFiltroEstado(e.target.value)}
          >
            <option value="">Todos los Estados</option>
            <option value="Crecimiento">Crecimiento</option>
            <option value="Producción">Producción</option>
            <option value="Zoca">Zoca</option>
            <option value="Renovación">Renovación</option>
          </select>
        </div>

        {/* Filtrar por Variedad */}
        <div>
          <label htmlFor="select-variedad" className="block text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
            Variedad
          </label>
          <select
            id="select-variedad"
            className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 px-3 text-sm text-stone-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white transition-all cursor-pointer"
            value={filtroVariedad}
            onChange={(e) => setFiltroVariedad(e.target.value)}
          >
            <option value="">Todas las Variedades</option>
            {variedades.map((variedad) => (
              <option key={variedad} value={variedad}>
                {variedad}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Botón de Limpiar Filtros */}
      {tieneFiltrosActivos && (
        <div className="flex justify-end mt-4 pt-3 border-t border-dashed border-stone-100">
          <button
            onClick={handleLimpiar}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-stone-100 text-stone-600 rounded-xl text-xs font-semibold hover:bg-stone-200 hover:text-stone-800 transition-all cursor-pointer"
          >
            🧹 Limpiar Filtros
          </button>
        </div>
      )}
    </div>
  );
}

export default FiltrosLotes;
