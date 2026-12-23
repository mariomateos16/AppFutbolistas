# Pendientes (no visuales, sin tocar)

1. **`npm run lint` falla** desde antes del rediseño: `@typescript-eslint/parser` 5.3 no admite `es2022` en `lib`. Se arregla
   actualizando el analizador. Con `lib: es2021` en una configuración temporal, el código pasa sin errores.
2. **Fotos de 2022/23**: el álbum enlaza imágenes de `assets.laliga.com` y `fcbarcelona.com`. Conviene sustituirlas por
   propias o quitarlas.
3. **Firestore**: `loginAnonimo` está en `false`, así que el álbum se identifica solo con un código del navegador. El README
   explica cómo activar el acceso anónimo y publicar las reglas.
4. **App Android**: icono y pantalla de inicio siguen siendo los de la plantilla.