# Álbum de LaLiga

Álbum de futbolistas de la Primera División hecho con Angular, Ionic y Firebase.
Permite ver los 20 equipos, buscar y ordenar futbolistas, y añadir, editar o borrar cromos con foto.

## Cómo funciona

- **Temporada actual.** La función `netlify/functions/liga.mjs` pide los datos a football-data.org y elige a los dos
  futbolistas con más goles y asistencias de cada equipo. Sin token, o si la API falla, la app usa los datos
  de `src/app/temporada-base.ts`.
- **Cambio de temporada.** Al terminar la liga se muestra el campeón. Cuando la API publica la siguiente, el álbum
  cambia solo, con ascensos y descensos. Los futbolistas sin confirmar salen marcados.
- **Cambios de los visitantes.** Se guardan en Firestore. Cada visitante tiene su propio álbum en
  `visitantes/{id}/temporadas/{temporada}/cambios`, así que nadie toca los datos de los demás.
  De un futbolista editado se conserva solo lo que cambió el visitante; el resto se sigue actualizando.
- **Temporadas pasadas.** De la 2022/23 a la 2025/26, solo en modo lectura. Los datos están en
  `src/app/temporadas-pasadas.ts` (fuente: ESPN). Para añadir otra, inclúyela ahí y en `src/app/temporadas.ts`.
  Las fotos de la 2022/23, la versión original de la app, se leen de Firestore.

## Desarrollo

```bash
npm install --legacy-peer-deps
npm start            # http://localhost:4200
npm test             # pruebas de la app
npm run test:liga    # pruebas del cambio de temporada
```

## Datos en vivo

Crea un token gratuito en football-data.org y añádelo en Netlify como variable de entorno `FOOTBALL_DATA_TOKEN`.

## Proteger Firestore

En la consola de Firebase, activa **Authentication > Acceso anónimo**, añade el dominio de Netlify a los dominios
autorizados, publica `firestore.rules` y pon `loginAnonimo: true` en los dos archivos de `src/environments`. Desde ese momento es el servidor
quien impide que un visitante lea o cambie el álbum de otro.

Proyecto personal, sin relación con LaLiga ni con los clubes.
