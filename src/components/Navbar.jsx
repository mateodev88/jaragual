
/**
 * Navbar
 * Componente modular para el encabezado/barra de navegación principal de la aplicación.
 */
function Navbar() {
  return (
    <header className="bg-emerald-800 text-white px-6 py-5 shadow-md">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            🌿 Mi Jaragual
          </h1>
          <p className="text-emerald-300 text-xs mt-0.5 uppercase tracking-widest font-medium">
            Tierra de la alegría &amp; prosperidad
          </p>
        </div>

        <span className="text-xs bg-emerald-700 text-emerald-200 px-3 py-1.5 rounded-full font-medium border border-emerald-600">
          Dashboard v1.0
        </span>
      </div>
    </header>
  );
}

export default Navbar;
