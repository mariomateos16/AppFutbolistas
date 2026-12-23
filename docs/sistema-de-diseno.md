# Sistema de diseño

Los valores viven en `src/theme/variables.scss`. Los estilos compartidos, en `src/global.scss` y `src/theme/_album.scss`.

## Color

| Variable | Valor | Uso |
|---|---|---|
| `--sup-0` / `1` / `2` / `3` | `#0b1518` `#122125` `#1a2e33` `#264047` | Página, paneles, zonas dentro de un panel, hover |
| `--linea` / `--linea-fuerte` | `#29434a` `#718d94` | Separadores; bordes de campos y huecos |
| `--texto` / `--suave` | `#f2f4ec` `#a9bcbf` | Texto principal y secundario |
| `--acento` / `--acento-claro` | `#ff7a2f` `#ff9a5f` | Acción principal, pestaña activa, equipo elegido |
| `--apoyo` | `#86d9a8` | «En juego» y foco del teclado |
| `--exito` / `--aviso` / `--error` | `#86d9a8` `#ffd08a` `#ff9d96` | Estados |
| `--team-<id>` | Uno por equipo | Cabecera de sección, marco del cromo, resplandor. No se usa para texto |

`--team-<id>` aclara los colores que no se verían sobre fondo oscuro. Los de la camiseta y el fondo del cromo siguen en
`equipos.ts`. Un equipo sin entrada usa `--suave`.

## Tipografía

- **Barlow Condensed** 600 y 700: titulares, nombres y cifras.
- **Figtree** variable: todo lo demás.
- Escala: `--fs-xs` .78, `--fs-s` .88, `--fs-m` 1, `--fs-l` 1.25 rem; `--fs-xl` y `--fs-xxl` fluidas con `clamp()`.
- Cifras con `font-variant-numeric: tabular-nums`.

## Forma y espacio

- Espaciado `--e1` a `--e7`: 4, 8, 12, 16, 24, 32, 48 px.
- Radios: 6 (controles), 10 (cromos), 16 px (paneles).
- Sombras: `--sombra-1` botones, `--sombra-2` cromos y paneles, `--sombra-3` diálogos y elementos levantados.
- Iconos: Ionicons `outline`.

## Estados

| Estado | Tratamiento |
|---|---|
| Hover | Cromo sube 5 px con resplandor del equipo; botón se aclara |
| Foco | Contorno `--apoyo` de 2 o 3 px |
| Error | Borde `--error` y mensaje con icono |
| Carga | `.fantasma` con la forma del campo, la barra y los cromos |
| Vacío y error | `.estado`: panel centrado con icono o ilustración |

## Movimiento

Entrada de cromos en 560 ms como mucho; hover en 180 ms; foil en 260 ms. Con `prefers-reduced-motion` no hay nada de esto.
El foil funciona solo con CSS: nueve zonas invisibles (`.foil i`) y la que está bajo el puntero mueve la luz (`.foil b`).