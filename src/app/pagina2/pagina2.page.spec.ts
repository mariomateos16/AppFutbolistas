import { TEMPORADA_BASE } from '../temporada-base';
import { unirConBase } from '../liga.service';

describe('unirConBase', () => {
  const vivo = (extra: object) => ({
    id: '2026-27', nombre: '2026/27', inicio: '', fin: '', estado: 'en_curso', actualizado: '2027-01-10',
    equipos: TEMPORADA_BASE.equipos.map(e => e.nombre), jugadores: [], ...extra,
  });
  it('rellena con los datos incluidos si es la misma temporada', () => {
    const r = unirConBase(vivo({ jugadores: [
      { nombre: 'Kylian', apellido: 'Mbappé', nombreCorto: 'Kylian Mbappé', equipo: 'Real Madrid', goles: 20, asistencias: 4 },
    ] }), TEMPORADA_BASE);
    expect(r.jugadores.length).toBe(40);
    expect(r.jugadores.filter(j => j.apellido === 'Mbappé').map(j => j.goles)).toEqual([20]);
  });
  it('no mezcla temporadas distintas', () => {
    expect(unirConBase(vivo({ id: '2027-28' }), TEMPORADA_BASE).jugadores.length).toBe(0);
  });
});
