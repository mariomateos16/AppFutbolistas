/** Lógica de temporada, separada de la red para poder probarla. */
const POS = [
  [/keeper/i, 'Portero'], [/back|defen/i, 'Defensa'], [/midfield/i, 'Centrocampista'],
  [/forward|winger|offen|striker/i, 'Delantero'],
];
const PAISES = {
  Spain: 'España', France: 'Francia', Brazil: 'Brasil', England: 'Inglaterra', Germany: 'Alemania', Italy: 'Italia',
  Netherlands: 'Países Bajos', Belgium: 'Bélgica', Croatia: 'Croacia', Morocco: 'Marruecos', Turkey: 'Turquía', Türkiye: 'Turquía',
  Norway: 'Noruega', Sweden: 'Suecia', Denmark: 'Dinamarca', Poland: 'Polonia', Switzerland: 'Suiza', Ukraine: 'Ucrania',
  Scotland: 'Escocia', Wales: 'Gales', Ireland: 'Irlanda', Cameroon: 'Camerún', Gabon: 'Gabón', 'Ivory Coast': 'Costa de Marfil',
  "Côte d’Ivoire": 'Costa de Marfil', Algeria: 'Argelia', Mexico: 'México', 'United States': 'Estados Unidos', Japan: 'Japón',
  'South Korea': 'Corea del Sur', 'Korea Republic': 'Corea del Sur', Slovakia: 'Eslovaquia', Slovenia: 'Eslovenia', Iceland: 'Islandia',
  'Equatorial Guinea': 'Guinea Ecuatorial', 'Dominican Republic': 'República Dominicana', Canada: 'Canadá', Romania: 'Rumanía', Greece: 'Grecia',
};
export const posicion = (p) => (POS.find(([re]) => re.test(p ?? '')) ?? [, 'Delantero'])[1];

export function edad(nacimiento, hoy) {
  if (!nacimiento) return null;
  const n = new Date(nacimiento);
  let a = hoy.getUTCFullYear() - n.getUTCFullYear();
  const m = hoy.getUTCMonth() - n.getUTCMonth();
  if (m < 0 || (m === 0 && hoy.getUTCDate() < n.getUTCDate())) a--;
  return a;
}

export function estado(temp, hoy) {
  if (temp.winner || hoy > new Date(`${temp.endDate}T23:59:59Z`)) return 'finalizada';
  return hoy < new Date(temp.startDate) ? 'provisional' : 'en_curso';
}

const jugador = (p, equipo, hoy, goles, asistencias, extra = {}) => ({
  nombre: p.firstName || p.name,
  apellido: p.firstName && p.lastName ? p.lastName : '',
  nombreCorto: p.name,
  posicion: posicion(p.position ?? p.section),
  nacionalidad: PAISES[p.nationality] ?? p.nationality ?? '',
  edad: edad(p.dateOfBirth, hoy),
  equipo, goles: goles ?? 0, asistencias: asistencias ?? 0, ...extra,
});

/** Dos jugadores por equipo; los que no se pueden confirmar van marcados. */
export function construir({ competicion, equipos, goleadores, anteriores = [], hoy }) {
  const t = competicion.currentSeason;
  if (!t || equipos.length !== 20) throw new Error(`Datos incompletos: ${equipos.length} equipos`);
  const anio = Number(t.startDate.slice(0, 4));
  const orden = (a, b) =>
    (b.goals ?? 0) + (b.assists ?? 0) - (a.goals ?? 0) - (a.assists ?? 0) || (b.goals ?? 0) - (a.goals ?? 0);
  const jugadores = [];
  for (const e of equipos) {
    const nombre = e.shortName || e.name;
    const vistos = new Set();
    const elegidos = [];
    const meter = (p, ...resto) => {
      if (elegidos.length < 2 && !vistos.has(p.id)) { vistos.add(p.id); elegidos.push(jugador(p, nombre, hoy, ...resto)); }
    };
    goleadores.filter(s => s.team.id === e.id).sort(orden).forEach(s => meter(s.player, s.goals, s.assists));
    const plantilla = e.squad ?? [];
    anteriores.filter(s => s.team.id === e.id).sort(orden).forEach(s => {
      if (!plantilla.length) meter(s.player, 0, 0, { porConfirmar: true });
      else if (plantilla.some(p => p.id === s.player.id)) meter(s.player, 0, 0);
    });
    jugadores.push(...elegidos);
  }
  return {
    disponible: true,
    id: `${anio}-${String(anio + 1).slice(2)}`,
    nombre: `${anio}/${String(anio + 1).slice(2)}`,
    inicio: t.startDate, fin: t.endDate,
    estado: estado(t, hoy),
    campeon: t.winner?.shortName ?? t.winner?.name ?? null,
    actualizado: hoy.toISOString().slice(0, 10),
    equipos: equipos.map(e => e.shortName || e.name),
    jugadores,
  };
}

export async function obtener(pedir, hoy = new Date()) {
  const competicion = await pedir('/competitions/PD');
  const anio = Number(competicion.currentSeason.startDate.slice(0, 4));
  const [{ teams }, { scorers }] = await Promise.all([
    pedir(`/competitions/PD/teams?season=${anio}`),
    // Antes de la primera jornada la lista puede no existir todavía
    pedir(`/competitions/PD/scorers?season=${anio}&limit=200`).catch(() => ({ scorers: [] })),
  ]);
  const faltan = teams.some(e => scorers.filter(s => s.team.id === e.id).length < 2);
  // A mitad de liga los huecos los rellena la app con sus propios datos
  const verano = hoy < new Date(new Date(competicion.currentSeason.startDate).getTime() + 45 * 864e5);
  const anteriores = faltan && verano
    ? (await pedir(`/competitions/PD/scorers?season=${anio - 1}&limit=200`).catch(() => ({ scorers: [] }))).scorers
    : [];
  return construir({ competicion, equipos: teams, goleadores: scorers, anteriores, hoy });
}
