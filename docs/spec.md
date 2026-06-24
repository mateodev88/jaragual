# Mi Jaragual Dashboard - SPEC v1

## Objetivo

Visualizar la información principal de los lotes de café de la finca Mi Jaragual mediante una interfaz web sencilla desarrollada en React.

---

## Funcionalidades

### Dashboard Principal

Debe mostrar:

* Nombre de la finca.
* Total de lotes.
* Total de plantas.
* Área total sembrada.
* Altitud de la finca.

---

### Búsqueda y Filtrado (Interactivo)

Debe permitir al usuario filtrar los lotes mostrados en tiempo real mediante:
* **Búsqueda por texto**: Buscar coincidencias parciales (insensibles a mayúsculas y minúsculas) en el nombre del lote o en el nombre de la variedad.
* **Filtro de Estado**: Selector con las opciones de estado existentes (Crecimiento, Producción, Zoca, Renovación).
* **Filtro de Variedad**: Selector con las variedades de café únicas presentes en los datos de la finca.
* **Limpiar Filtros**: Botón para restaurar los valores iniciales de todos los filtros, visible cuando hay algún filtro activo.

Las métricas del Dashboard Principal (Total Lotes, Total Plantas, Área Total y Distribución por Estado) se recalcularán dinámicamente según los filtros activos para reflejar solo los lotes visibles.

Si no se encuentran lotes que coincidan con la búsqueda o filtros aplicados, la aplicación debe mostrar de forma elegante un mensaje amigable indicando que no se encontraron coincidencias.

---

### Listado de Lotes

Debe mostrar los lotes registrados que coincidan con los filtros aplicados.

Cada lote se visualizará mediante una tarjeta.

---

### Tarjeta de Lote

Cada tarjeta debe mostrar:

* Nombre del lote.
* Variedad.
* Número de plantas.
* Área.
* Altitud.
* Fecha de siembra.
* Edad del lote.
* Estado del lote.


---

## Datos Iniciales

La aplicación iniciará con los siete lotes existentes de la finca Mi Jaragual.

---

## Cálculos

### Edad del lote

Debe calcularse utilizando la fecha de siembra.

No debe almacenarse manualmente.

---



## Tecnologías

Frontend:

* React
* Vite

---

## Alcance

La versión 1 será únicamente de visualización.

No incluirá:

* Base de datos.
* Login.
* Registro de usuarios.
* APIs externas.
* Sensores.
* Inteligencia artificial.
