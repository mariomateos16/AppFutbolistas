# Decisiones visuales

| Duda | Decisión | Motivo |
|---|---|---|
| Acento | Naranja bengala | Rojo coral, azul y amarillo ya identifican a LaLiga, SofaScore y Panini |
| Texto «En juego · datos a…» | Se mantiene «Goles y asistencias a…», separado del estado | Cambiar textos quedaba fuera; dice lo mismo |
| Textos nuevos | «Álbum de cromos» y «Primera División» sobre los titulares, y contador de futbolistas por equipo | Los pedía el encargo |
| País en el cromo | Se muestra el nombre, sin bandera | El dato existe como texto; una bandera exigiría un mapa nuevo |
| Posición en listas por goles o asistencias | Número con un contador CSS | El orden ya existía; ahora se ve |
| Apellido en la camiseta | Solo en la ficha | En el cromo repetía el nombre |
| Foil que sigue al puntero | Nueve zonas CSS | Se pedía sin JavaScript |
| Grano | Trama de degradados | Un SVG de ruido subía el LCP móvil de 1,9 a 3,6 s |
| Sombra de las camisetas | Degradado en el cromo; filtro solo en hover, equipo elegido y ficha | 60 filtros a la vez cuestan al pintar |
| Fondo de la ficha | Oscuro, con el color del equipo en la lámina | Antes cada ficha parecía otra web |
| Mapa | Las mismas teselas de OpenStreetMap, oscurecidas con un filtro CSS | Sin otro proveedor |
| Tema claro | No se incluye | Exigiría otra paleta de equipos |
| Capturas de 2022/23 | Datos simulados y silueta | Las fotos reales son de terceros y el repositorio es público |