import { Equipo, slug } from './futbol';

/** Colores de los equipos. Incluye varios de Segunda por si ascienden. */
export const EQUIPOS: Equipo[] = [
  { id: 'alaves', nombre: 'Alavés', ciudad: 'Vitoria-Gasteiz', coords: [42.837, -2.688], c1: '#0761af', c2: '#ffffff', patron: 'rayas', fondo: '#0a3f73' },
  { id: 'athletic', nombre: 'Athletic Club', ciudad: 'Bilbao', coords: [43.264, -2.949], c1: '#d8201b', c2: '#ffffff', patron: 'rayas', fondo: '#1c1c1e' },
  { id: 'atletico', nombre: 'Atlético', ciudad: 'Madrid', coords: [40.436, -3.599], c1: '#cb2a25', c2: '#ffffff', patron: 'rayas', fondo: '#1d3f7c' },
  { id: 'barcelona', nombre: 'Barcelona', ciudad: 'Barcelona', coords: [41.381, 2.123], c1: '#a50044', c2: '#004d98', patron: 'rayas', fondo: '#f0b81c' },
  { id: 'betis', nombre: 'Betis', ciudad: 'Sevilla', coords: [37.417, -6.005], c1: '#087a42', c2: '#ffffff', patron: 'rayas', fondo: '#07532f' },
  { id: 'celta', nombre: 'Celta', ciudad: 'Vigo', coords: [42.212, -8.740], c1: '#8ac3ee', c2: '#ffffff', patron: 'liso', fondo: '#c5203e' },
  { id: 'deportivo', nombre: 'Deportivo', ciudad: 'A Coruña', coords: [43.369, -8.417], c1: '#1f5fbf', c2: '#ffffff', patron: 'rayas', fondo: '#16336b' },
  { id: 'elche', nombre: 'Elche', ciudad: 'Elche', coords: [38.267, -0.663], c1: '#ffffff', c2: '#0b7a3b', patron: 'franja', fondo: '#0b6632' },
  { id: 'espanyol', nombre: 'Espanyol', ciudad: 'Cornellà de Llobregat', coords: [41.348, 2.076], c1: '#0a78bf', c2: '#ffffff', patron: 'rayas', fondo: '#0b4e80' },
  { id: 'getafe', nombre: 'Getafe', ciudad: 'Getafe', coords: [40.326, -3.715], c1: '#1256a3', c2: '#ffffff', patron: 'liso', fondo: '#9cc4ea' },
  { id: 'levante', nombre: 'Levante', ciudad: 'Valencia', coords: [39.495, -0.364], c1: '#b4053f', c2: '#00559b', patron: 'rayas', fondo: '#e9c46a' },
  { id: 'malaga', nombre: 'Málaga', ciudad: 'Málaga', coords: [36.734, -4.426], c1: '#3f94d1', c2: '#ffffff', patron: 'rayas', fondo: '#1c3f73' },
  { id: 'osasuna', nombre: 'Osasuna', ciudad: 'Pamplona', coords: [42.797, -1.637], c1: '#c8102e', c2: '#12264a', patron: 'liso', fondo: '#12264a' },
  { id: 'racing', nombre: 'Racing', ciudad: 'Santander', coords: [43.476, -3.793], c1: '#ffffff', c2: '#0b8a4b', patron: 'liso', fondo: '#0b7a43' },
  { id: 'rayo', nombre: 'Rayo Vallecano', ciudad: 'Madrid', coords: [40.392, -3.659], c1: '#ffffff', c2: '#e2231a', patron: 'banda', fondo: '#c31a13' },
  { id: 'real-madrid', nombre: 'Real Madrid', ciudad: 'Madrid', coords: [40.453, -3.688], c1: '#ffffff', c2: '#c9a227', patron: 'liso', fondo: '#3b2f7f' },
  { id: 'real-sociedad', nombre: 'Real Sociedad', ciudad: 'San Sebastián', coords: [43.301, -1.974], c1: '#0b5fb0', c2: '#ffffff', patron: 'rayas', fondo: '#0d3d70' },
  { id: 'sevilla', nombre: 'Sevilla', ciudad: 'Sevilla', coords: [37.384, -5.971], c1: '#ffffff', c2: '#d4021d', patron: 'liso', fondo: '#b8021a' },
  { id: 'valencia', nombre: 'Valencia', ciudad: 'Valencia', coords: [39.475, -0.358], c1: '#ffffff', c2: '#161616', patron: 'liso', fondo: '#ee7f1a' },
  { id: 'villarreal', nombre: 'Villarreal', ciudad: 'Villarreal', coords: [39.944, -0.104], c1: '#ffe14d', c2: '#0f4c92', patron: 'liso', fondo: '#0f4c92' },
  { id: 'almeria', nombre: 'Almería', c1: '#e2231a', c2: '#ffffff', patron: 'rayas', fondo: '#8f1510' },
  { id: 'cadiz', nombre: 'Cádiz', c1: '#ffe14d', c2: '#0f4c92', patron: 'liso', fondo: '#0f4c92' },
  { id: 'castellon', nombre: 'Castellón', c1: '#161616', c2: '#ffffff', patron: 'rayas', fondo: '#5b6472' },
  { id: 'girona', nombre: 'Girona', c1: '#d8201b', c2: '#ffffff', patron: 'rayas', fondo: '#8f1510' },
  { id: 'granada', nombre: 'Granada', c1: '#c8102e', c2: '#ffffff', patron: 'franja', fondo: '#7d0d20' },
  { id: 'las-palmas', nombre: 'Las Palmas', c1: '#ffe14d', c2: '#0f5bb0', patron: 'liso', fondo: '#0f5bb0' },
  { id: 'leganes', nombre: 'Leganés', c1: '#2466b3', c2: '#ffffff', patron: 'rayas', fondo: '#173f70' },
  { id: 'mallorca', nombre: 'Mallorca', c1: '#d8201b', c2: '#161616', patron: 'liso', fondo: '#161616' },
  { id: 'oviedo', nombre: 'Oviedo', c1: '#1c4fa0', c2: '#ffffff', patron: 'liso', fondo: '#12315f' },
  { id: 'sporting', nombre: 'Sporting', c1: '#d8201b', c2: '#ffffff', patron: 'rayas', fondo: '#1d3f7c' },
  { id: 'valladolid', nombre: 'Valladolid', c1: '#6b2b8a', c2: '#ffffff', patron: 'rayas', fondo: '#45195b' },
  { id: 'zaragoza', nombre: 'Zaragoza', c1: '#ffffff', c2: '#1c4fa0', patron: 'liso', fondo: '#1c4fa0' },
];

/** Palabras que identifican a cada club en nombres largos de otras fuentes. */
const PISTAS: [RegExp, string][] = [
  [/atletico.*madrid|^atleti/, 'atletico'], [/athletic/, 'athletic'], [/real-madrid/, 'real-madrid'],
  [/real-sociedad/, 'real-sociedad'], [/espanyol/, 'espanyol'], [/barcelona|barca/, 'barcelona'],
  [/coruna/, 'deportivo'], [/racing/, 'racing'], [/rayo/, 'rayo'], [/palmas/, 'las-palmas'],
];

export function equipoPorNombre(nombre: string): Equipo {
  const s = slug(nombre);
  const pista = PISTAS.find(([re]) => re.test(s))?.[1];
  const e = EQUIPOS.find(x => x.id === (pista ?? s)) ?? EQUIPOS.find(x => s.split('-').includes(x.id));
  return e ?? { id: s, nombre, c1: '#5b6472', c2: '#ffffff', patron: 'liso', fondo: '#2f3a4a' };
}
