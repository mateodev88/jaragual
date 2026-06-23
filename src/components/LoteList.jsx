import LoteCard from './LoteCard';

function LoteList({ lotes }) {
  return (
    <section>
      {/* Encabezado de sección */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-stone-800">
          Lotes de la Finca
        </h2>
        <span className="text-sm text-stone-400 font-medium">
          {lotes.length} lotes registrados
        </span>
      </div>

      {/* Grilla de tarjetas — responsive: 1 col móvil / 2 col tablet / 3 col desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {lotes.map((lote) => (
          // key={lote.id} usa el id único del JSON, no el índice del array
          <LoteCard key={lote.id} lote={lote} />
        ))}
      </div>
    </section>
  );
}

export default LoteList;
