export type Posicion = 'Portero' | 'Defensa' | 'Centrocampista' | 'Delantero';
export const POSICIONES: Posicion[] = ['Portero', 'Defensa', 'Centrocampista', 'Delantero'];

export type Patron = 'liso' | 'rayas' | 'franja' | 'banda';

export interface Equipo {
  id: string;
  nombre: string;
  ciudad?: string;
  coords?: [number, number];
  /** Color principal y secundario de la camiseta */
  c1: string;
  c2: string;
  patron: Patron;
  /** Color de fondo del cromo */
  fondo: string;
}

export interface Futbol {
  id: string;
  nombre: string;
  apellido: string;
  equipo: string;
  posicion: Posicion;
  nacionalidad: string;
  edad: number | null;
  goles: number;
  asistencias: number;
  dorsal?: number | null;
  imagen?: string;
  /** Jugador de la temporada anterior cuyo equipo actual no está confirmado */
  porConfirmar?: boolean;
  /** Creado o modificado por la persona que usa este navegador */
  propio?: boolean;
  /** Campos cambiados a mano: el resto se sigue actualizando con los datos en vivo */
  campos?: (keyof Futbol)[];
}

export type EstadoTemporada = 'en_curso' | 'finalizada' | 'provisional';

export interface Temporada {
  id: string;
  nombre: string;
  inicio: string;
  fin: string;
  estado: EstadoTemporada;
  campeon?: string | null;
  actualizado: string;
  equipos: Equipo[];
  jugadores: Futbol[];
  soloLectura?: boolean;
}

export const nombreCompleto = (j: Pick<Futbol, 'nombre' | 'apellido'>) =>
  `${j.nombre} ${j.apellido ?? ''}`.trim();

export const slug = (texto: string) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Negro o blanco, el que mejor se lea sobre el color dado. */
export function tintaSobre(hex: string): string {
  const [r, g, b] = [1, 3, 5].map(i => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  const l = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return (l + 0.05) / 0.0603 >= 1.05 / (l + 0.05) ? '#101b2d' : '#ffffff';
}
