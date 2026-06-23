# Problemas Conocidos - Datos de Lotes (Mi Jaragual Dashboard)

Durante el desarrollo y revisión técnica de la versión 1.0 de la aplicación, se han identificado las siguientes inconsistencias en el conjunto de datos de prueba ([lotesMock.json](file:///c:/Users/Usuario/Desktop/flujo-trabajo/src/data/lotesMock.json)).

Estas discrepancias deben resolverse en la Fase 2 (cuando se implemente la persistencia en base de datos real).

---

## 1. Inconsistencias Temporales y de Estado Biológico

En el café, los ciclos de vida y estados productivos tienen duraciones biológicas específicas:
- **Crecimiento / Almácigo / Vegetativo**: Suele durar entre 1 y 2 años antes de la primera floración/cosecha.
- **Producción**: El periodo donde el árbol produce cosechas, que inicia alrededor del segundo o tercer año de siembra.
- **Zoca / Renovación por poda**: Poda radical que se realiza a árboles viejos (generalmente tras 5-7 años de producción) para renovar el tejido productivo. El lote entra en descanso vegetativo.
- **Renovación por siembra**: Siembra de nuevas plantas tras agotar la vida útil del lote previo.

### Discrepancia detectada:
Todos los lotes del archivo mock tienen fechas de siembra registradas en el año 2025. Con fecha de consulta actual (junio de 2026), esto significa que los lotes tienen entre **13 y 16 meses de edad** (aproximadamente un año y meses).

A pesar de esta edad tan joven, se han asignado los siguientes estados biológicos incoherentes:
* **Lote 3 (14 meses de edad)**: Se encuentra en estado `"Producción"`. Fisiológicamente es improbable que un lote de café tenga cosechas estables a los 14 meses.
* **Lote 5 (14 meses de edad)**: Se encuentra en estado `"Renovación"`. No tiene sentido renovar un lote recién sembrado hace 14 meses.
* **Lote 6 (14 meses de edad)**: Se encuentra en estado `"Zoca"`. La zoca se aplica a cafetales maduros después de varios años de cosecha acumulada, no en la etapa juvenil del lote.

---

## 2. Inconsistencias en Densidades y Plantas por Hectárea

La **densidad de siembra** (plantas/hectárea) depende de la distancia entre surcos y entre plantas. Si la distancia de siembra es idéntica en múltiples lotes, la densidad debería ser muy similar (salvo pérdidas menores de plantas).

### Discrepancia detectada:
Los lotes **Lote 5**, **Lote 6** y **Lote 7** registran exactamente:
* Área: `1.1 ha`
* Distancia de siembra: `"1.7 - 2.3"` (metros)

Sin embargo, las cantidades de plantas varían drásticamente sin justificación técnica:
* **Lote 5**: 1,230 plantas -> Densidad de **1,118 pl/ha**
* **Lote 6**: 800 plantas -> Densidad de **727 pl/ha**
* **Lote 7**: 500 plantas -> Densidad de **455 pl/ha**

Estas densidades son extremadamente bajas para sistemas de siembra de café modernos (donde las densidades típicas oscilan entre 4,000 y 10,000 pl/ha). Una densidad de 455 pl/ha con una distancia de 1.7m x 2.3m implicaría que se perdió más del 80% de la población de plantas original, lo cual debería registrarse como un problema de resiembra masivo y no como un estado normal de crecimiento.

---

## Recomendaciones para Versión 2.0 (Persistencia y Base de Datos)
1. **Validación de Fechas**: Establecer validaciones de negocio en el backend. Si el estado es "Zoca" o "Renovación", la fecha de siembra original del lote (o de la última zoca) debe corresponder a un rango coherente (ej. > 5 años).
2. **Cálculo Dinámico de Población**: Permitir capturar las fallas de siembra (pérdidas de plantas) para que la densidad real refleje la población actual sobre el área neta cultivable.
