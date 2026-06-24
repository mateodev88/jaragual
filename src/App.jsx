import { useState } from 'react';
import lotesData from './data/lotesMock.json';
import Navbar from './components/Navbar';
import ResumenDashboard from './components/ResumenDashboard';
import FiltrosLotes from './components/FiltrosLotes';
import LoteList from './components/LoteList';

function App() {
  // Estado central: array de los 7 lotes cargado desde lotesMock.json
  const [lotes] = useState(lotesData);

  // Estados locales para la interactividad de búsqueda y filtrado
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [filtroVariedad, setFiltroVariedad] = useState('');

  // Extraer la lista de variedades únicas dinámicamente
  const variedades = Array.from(new Set(lotes.map((lote) => lote.variedad))).sort();

  // Filtrado reactivo en cada renderizado (Opción A - Métricas dinámicas)
  const lotesFiltrados = lotes.filter((lote) => {
    const coincideBusqueda =
      lote.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      lote.variedad.toLowerCase().includes(busqueda.toLowerCase());
    const coincideEstado = !filtroEstado || lote.estado === filtroEstado;
    const coincideVariedad = !filtroVariedad || lote.variedad === filtroVariedad;
    return coincideBusqueda && coincideEstado && coincideVariedad;
  });

  return (
    <div className="min-h-screen bg-stone-100">

      {/* ── Encabezado ──────────────────────────────────────── */}
      <Navbar />

      {/* ── Contenido principal ──────────────────────────────── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <ResumenDashboard lotes={lotesFiltrados} />
        <FiltrosLotes
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          filtroEstado={filtroEstado}
          setFiltroEstado={setFiltroEstado}
          filtroVariedad={filtroVariedad}
          setFiltroVariedad={setFiltroVariedad}
          variedades={variedades}
        />
        <LoteList lotes={lotesFiltrados} />
      </main>

      {/* ── Pie de página ───────────────────────────────────── */}
      <footer className="text-center py-6 text-xs text-stone-400 border-t border-stone-200 mt-4">
        Mi Jaragual Dashboard · {new Date().getFullYear()}
      </footer>

    </div>
  );
}

export default App;
