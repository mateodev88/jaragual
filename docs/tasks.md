# Mi Jaragual Dashboard - Tasks v1


## Fase 1 - Configuración del Proyecto y Estilos Basicos
- [ ] Crear proyecto React con Vite.
- [ ] Ejecutar el proyecto localmente y limpiar archivos iniciales innecesarios (`App.css`, logos, etc.).
- [ ] Instalar Tailwind CSS y configurar.
- [ ] Crear estructura de carpetas estructurada (`src/components`, `src/data`, `src/utils`).

## Fase 2 - Datos Iniciales (Mock Data)
- [ ] Crear el archivo `src/data/lotesMock.json` con la estructura de los 7 lotes (incluyendo: id, nombre, variedad, plantas, area, altitud, fechaSiembra, estado).
- [ ] Validar la correcta sintaxis del JSON.

## Fase 3 - Estado Global e Importación de Datos
- [ ] Importar `lotesMock.json` en `App.jsx`.
- [ ] Inicializar el estado de la aplicación usando el hook `useState` con los datos del JSON.
- [ ] Crear las funciones utilitarias en `src/utils/calculos.js` para los datos que se calcularán en el renderizado (Edad del lote y Densidad de siembra).

## Fase 4 - Construcción de Componentes Base y Maquetación
*(Nota: Se recomienda aplicar estilos estructurales básicos a cada componente a medida que se crea)*
- [ ] Crear componente `Navbar` (Nombre de la finca y diseño general).
- [ ] Crear componente `MetricCard` (Estructura visual para recibir título, valor e icono/color).
- [ ] Crear componente `ResumenDashboard` (Contenedor que organizará las MetricCards en un grid).
- [ ] Crear componente `LoteCard` (Diseño de la tarjeta individual que recibirá un lote por props).
- [ ] Crear componente `LoteList` (Contenedor de las tarjetas de los lotes).

## Fase 5 - Flujo de Datos y Renderizado de Listas (El "Core" de React)
- [ ] Pasar el estado de los lotes desde `App.jsx` hacia `LoteList` a través de **Props**.
- [ ] Implementar el método `.map()` dentro de `LoteList` para iterar el array de lotes.
- [ ] Asegurar el uso correcto de la propiedad `key={lote.id}` al renderizar cada `LoteCard`.
- [ ] Pasar la información de cada lote individual como prop a su respectiva `LoteCard`.

## Fase 6 - Implementación de Métricas Globales (Lógica en React)
- [ ] Calcular dinámicamente en el componente principal:
  - Total de lotes (lotes.length).
  - Total de plantas (reducción/suma del atributo plantas).
  - Área total (reducción/suma del atributo area).
- [ ] Enviar estos resultados como props a sus correspondientes `MetricCard` dentro del Dashboard.

## Fase 7 - Lógica de Tarjetas y Renderizado Condicional
- [ ] Pintar los datos estáticos en `LoteCard` (Nombre, variedad, área, altitud, etc.).
- [ ] Integrar la función de cálculo de **Edad del lote** (meses/años desde la fecha de siembra) en la tarjeta.
- [ ] Integrar la función de cálculo de **Densidad de siembra** (plantas por metro cuadrado o hectárea).
- [ ] Implementar **renderizado condicional** para el "Estado del lote": cambiar el color del componente/badge según si está en producción, zoca o renovación.

## Fase 8 - Pulido Visual y UX (Refactor)
- [ ] Revisar la responsividad de la interfaz (que se vea bien en móvil y escritorio).
- [ ] Asegurar consistencia en fuentes, márgenes y paleta de colores (tonos verdes/cafés agrícolas).
- [ ] Realizar una limpieza de consola (eliminar `console.log` de prueba).

## Fase 9 - Interactividad: Búsqueda y Filtrado de Lotes
- [ ] Diseñar y crear componente `FiltrosLotes.jsx` con los campos de entrada de búsqueda y selectores.
- [ ] Declarar y coordinar los estados de filtros (`busqueda`, `filtroEstado`, `filtroVariedad`) en `App.jsx`.
- [ ] Implementar la función de filtrado dinámico del array de lotes en `App.jsx`.
- [ ] Pasar `lotesFiltrados` a `ResumenDashboard` para la reactividad dinámica de métricas.
- [ ] Pasar `lotesFiltrados` a `LoteList`.
- [ ] Agregar validación y visualización de mensaje para el estado vacío en `LoteList` cuando no haya lotes resultantes.
- [ ] Verificar el correcto funcionamiento manual de los filtros, botón de limpiar y respuesta reactiva del linter/build.

