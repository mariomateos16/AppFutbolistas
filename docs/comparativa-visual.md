# Comparativa visual

48 capturas por versión (16 estados en 1440, 768 y 390 px) en `capturas/antes` y `capturas/despues`, con el mismo nombre.

| | Antes | Después |
|---|---|---|
| Álbum | ![](capturas/antes/home-1440.jpg) | ![](capturas/despues/home-1440.jpg) |
| Ficha | ![](capturas/antes/detalle-1440.jpg) | ![](capturas/despues/detalle-1440.jpg) |
| La liga | ![](capturas/antes/liga-1440.jpg) | ![](capturas/despues/liga-1440.jpg) |
| Formulario | ![](capturas/antes/formulario-errores-1440.jpg) | ![](capturas/despues/formulario-errores-1440.jpg) |
| Carga | ![](capturas/antes/home-cargando-1440.jpg) | ![](capturas/despues/home-cargando-1440.jpg) |
| Móvil | ![](capturas/antes/home-390.jpg) | ![](capturas/despues/home-390.jpg) |

## Qué mejora

- **Jerarquía**: el titular baja de 74 a 54 px como máximo y deja sitio al campo y a los cromos.
- **Campo**: las líneas pasan por detrás y cada nombre tiene su placa. En móvil, 4 columnas.
- **Cromos**: marco del equipo, posición, país y cifras alineadas. El nombre ya no se repite en la camiseta.
- **Equipos**: cada sección tiene camiseta, color y contador.
- **Controles**: una sola barra, con el naranja reservado para la acción principal.
- **Estados**: esqueletos, ilustración para «sin resultados» y paneles de error.
- **Marca**: logotipo propio (un cromo con la esquina levantada) en cabecera y favicon.

## Verificación

| Comprobación | Resultado |
|---|---|
| Paridad: 9 recorridos, 2.846 líneas de resultados | 0 diferencias |
| Tests | 12 de 12 y 6 de 6 |
| Build | Sin avisos nuevos |
| axe (WCAG 2.2 A y AA), 9 pantallas en 2 tamaños y formulario | Sin infracciones |
| Desbordes de 320 a 1920 px (720 px equivale al zoom del 200 %) | Ninguno |
| Teclado: orden de los 40 primeros elementos | Idéntico |

axe no puede calcular el contraste del texto sobre degradados; esos casos se revisaron solo a ojo.

### Lighthouse en `/home`

Build de producción en local, sin Firestore. En móvil, mediana de 7 pasadas alternando versiones.

| | Antes | Después |
|---|---|---|
| Rendimiento móvil (rango) | 90 (85-95) | 89 (86-93) |
| LCP móvil | 1,91 s | 1,93 s |
| Bloqueo (TBT) móvil | 343 ms | 385 ms |
| Peso | 404 KB | 318 KB |
| Rendimiento escritorio | 100 | 100 |
| Accesibilidad / buenas prácticas | 100 / 96 | 100 / 96 |

El 96 se debe a errores de consola: la prueba bloquea Firestore.