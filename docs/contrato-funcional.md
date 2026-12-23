# Contrato funcional

Lo que la app hacía en `pre-rediseno-visual` y debe seguir haciendo igual. La columna «Prueba» indica el grupo de la
comparación automática (mismas interacciones en la versión antigua y en la nueva, con Firestore simulado).

## Rutas

| Ruta | Resultado | Prueba |
|---|---|---|
| `/` | Redirige a `/home` | rutas |
| `/home` | Álbum. Parámetros: `equipo`, `posicion`, `buscar`, `ver` (`goles`, `asistencias`), `temporada=2022-23` | filtros, temporada, rutas |
| `/detalle/:id` | Ficha. Con `?temporada=2022-23` lee el archivo | ficha, temporada |
| `/liga` | Clasificaciones, campeones y mapa. `/pagina2` redirige aquí | liga, rutas |
| Otra | Redirige a `/home` | rutas |

## Álbum (`/home`)

| Interacción | Comportamiento | Prueba |
|---|---|---|
| Temporada | «Actual» y «2022/23». Al cambiar se pierden los demás filtros | temporada |
| Elegir equipo en el campo | Filtra por equipo; pulsarlo otra vez lo quita. `aria-pressed` refleja el estado | equipos |
| Buscar | Nombre, país o equipo, sin tildes ni mayúsculas, al escribir | filtros |
| Posición | Todas, Portero, Defensa, Centrocampista, Delantero | filtros |
| Ordenar | Por equipos (agrupado), Por goles, Por asistencias (lista única) | filtros |
| Contador y «Quitar filtros» | Solo con filtros activos. Quita equipo, posición y búsqueda | filtros |
| Añadir futbolista (barra) | Abre el formulario, con el equipo filtrado si lo hay | formulario |
| Hueco de cada equipo | Abre el formulario con ese equipo. No sale en 2022/23 | formulario |
| Pulsar un cromo | Abre su ficha y conserva la temporada | ficha, temporada |
| Restablecer el álbum | Solo si hay cambios guardados. Pide confirmación | ficha |

## Formulario (añadir y editar)

| Campo | Regla | Mensaje |
|---|---|---|
| Nombre | Obligatorio, no solo espacios, 40 máx. | Escribe el nombre |
| Apellido, Nacionalidad | 40 máx. Nacionalidad con sugerencias | (ninguno) |
| Equipo | Obligatorio | Elige un equipo |
| Posición | Obligatorio | Elige una posición |
| Edad | 15 a 50 | De 15 a 50 |
| Dorsal | 1 a 99 | De 1 a 99 |
| Goles, Asistencias | 0 a 99 | De 0 a 99 |
| Foto | Elegir o arrastrar, cambiar, quitar | No se ha podido leer esa imagen… |

- Los errores salen al tocar el campo o al enviar; el foco va al primer campo con error.
- La vista previa del cromo cambia al escribir.
- «Cancelar» y «Cerrar» no guardan nada. Al guardar bien, se cierra y sale un aviso.

## Ficha (`/detalle/:id`)

Volver al álbum, datos (solo los que existen), nota de «por confirmar», compañeros, Editar y Borrar (no en 2022/23).
Borrar pide confirmación, vuelve al álbum y ofrece «Deshacer» durante 6 segundos.

## La liga (`/liga`)

Cinco máximos goleadores y asistentes (enlazan a la ficha), últimos campeones y mapa con 20 marcas que filtran el álbum.

## Estados

| Estado | Cuándo |
|---|---|
| Cargando futbolistas / Cargando futbolista | Mientras llegan los datos |
| Ningún futbolista coincide con la búsqueda | Filtros sin resultados |
| No se han podido cargar… + Reintentar | Falla la 2022/23 |
| Este futbolista no está en el álbum | Id inexistente |
| Sin conexión con Firebase | Texto del pie |

## Responsive

Por debajo de 768 px la navegación pasa abajo, fija, y el formulario ocupa toda la pantalla.

## Línea base

| Comprobación | Resultado antes de empezar |
|---|---|
| `npm run build` | Correcto |
| `npm test` | 12 de 12 |
| `npm run test:liga` | 6 de 6 |
| `npm run lint` | **Falla** en los 35 `.ts`: el analizador no admite `es2022` (ver `pendientes.md`) |
| Lighthouse móvil, 3 pasadas | Rendimiento 90-93, accesibilidad 100, buenas prácticas 96 |
| Lighthouse escritorio | Rendimiento 100, accesibilidad 100, buenas prácticas 96 |

## Resultado tras el rediseño

Los nueve recorridos dan el mismo resultado que en la versión anterior (0 diferencias). «Restablecer el álbum» y subir o
arrastrar una foto no entraron en la comparación automática; su código no ha cambiado.
