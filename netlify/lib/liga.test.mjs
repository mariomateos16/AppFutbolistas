import test from 'node:test';
import assert from 'node:assert/strict';
import { obtener, edad } from './liga.mjs';

const equipos = Array.from({ length: 20 }, (_, i) => ({ id: i + 1, name: `Equipo ${i + 1}`, shortName: `E${i + 1}` }));
const gol = (id, team, goals, assists) =>
  ({ player: { id, name: `J${id}`, position: 'Centre-Forward', dateOfBirth: '2000-06-15' }, team: { id: team }, goals, assists });
const todos = equipos.flatMap(e => [gol(e.id * 10, e.id, 3, null), gol(e.id * 10 + 1, e.id, 5, 1), gol(e.id * 10 + 2, e.id, 1, 0)]);

function api({ season, teams = equipos, actual = todos, previa = [] }) {
  const pedidas = [];
  const pedir = async (ruta) => {
    pedidas.push(ruta);
    if (ruta === '/competitions/PD') return { currentSeason: season };
    if (ruta.includes('/teams')) return { teams };
    return { scorers: ruta.includes(`season=${season.startDate.slice(0, 4)}`) ? actual : previa };
  };
  return { pedir, pedidas };
}
const s26 = { startDate: '2026-08-15', endDate: '2027-05-30', winner: null };
const s27 = { startDate: '2027-08-14', endDate: '2028-05-28', winner: null };

test('mitad de temporada: dos por equipo, por goles + asistencias', async () => {
  const { pedir, pedidas } = api({ season: s26 });
  const r = await obtener(pedir, new Date('2026-12-21'));
  assert.equal(r.id, '2026-27'); assert.equal(r.estado, 'en_curso');
  assert.equal(r.jugadores.length, 40);
  assert.equal(r.jugadores[0].goles, 5); assert.equal(r.jugadores[1].asistencias, 0);
  assert.equal(pedidas.length, 3);
});
test('liga terminada: por campeón o por fecha', async () => {
  const conCampeon = api({ season: { ...s26, winner: { shortName: 'E4' } } });
  const r = await obtener(conCampeon.pedir, new Date('2027-05-20'));
  assert.equal(r.estado, 'finalizada'); assert.equal(r.campeon, 'E4');
  assert.equal((await obtener(api({ season: s26 }).pedir, new Date('2027-06-02'))).estado, 'finalizada');
});
test('temporada nueva sin goles: usa la anterior y marca por confirmar', async () => {
  const teams = [...equipos.slice(0, 19), { id: 99, shortName: 'Ascendido' }];
  const r = await obtener(api({ season: s27, teams, actual: [], previa: todos }).pedir, new Date('2027-07-10'));
  assert.equal(r.id, '2027-28'); assert.equal(r.estado, 'provisional');
  assert.equal(r.jugadores.length, 38);
  assert.ok(r.jugadores.every(j => j.porConfirmar && j.goles === 0));
  assert.ok(!r.jugadores.some(j => j.equipo === 'E20'));
});
test('si hay plantilla, descarta a quien ya no está', async () => {
  const teams = equipos.map(e => e.id === 1 ? { ...e, squad: [{ id: 10 }] } : e);
  const r = await obtener(api({ season: s27, teams, actual: [], previa: todos }).pedir, new Date('2027-07-10'));
  const e1 = r.jugadores.filter(j => j.equipo === 'E1');
  assert.equal(e1.length, 1); assert.equal(e1[0].porConfirmar, undefined);
});
test('datos incompletos: falla en vez de publicar a medias', async () => {
  await assert.rejects(obtener(api({ season: s26, teams: equipos.slice(0, 17) }).pedir, new Date('2026-12-21')));
});
test('edad', () => { assert.equal(edad('2000-06-15', new Date('2026-06-14')), 25); assert.equal(edad('2000-06-15', new Date('2026-06-15')), 26); });
