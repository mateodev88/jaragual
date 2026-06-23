import { useState } from 'react';
import lotesData from './data/lotesMock.json';
import Navbar from './components/Navbar';
import ResumenDashboard from './components/ResumenDashboard';
import LoteList from './components/LoteList';

function App() {
  // Estado central: array de los 7 lotes cargado desde lotesMock.json
  const [lotes] = useState(lotesData);

  return (
    <div className="min-h-screen bg-stone-100">

      {/* ── Encabezado ──────────────────────────────────────── */}
      <Navbar />

      {/* ── Contenido principal ──────────────────────────────── */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <ResumenDashboard lotes={lotes} />
        <LoteList lotes={lotes} />
      </main>

      {/* ── Pie de página ───────────────────────────────────── */}
      <footer className="text-center py-6 text-xs text-stone-400 border-t border-stone-200 mt-4">
        Mi Jaragual Dashboard · {new Date().getFullYear()}
      </footer>

    </div>
  );
}

export default App;
