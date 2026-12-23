import { TestBed } from '@angular/core/testing';
import { FirestoreService } from './firestore.service';
import { POSICIONES } from './futbol';
import { LigaService } from './liga.service';
import { PASADAS, pasada } from './temporadas';
import { TEMPORADAS_PASADAS } from './temporadas-pasadas';

describe('temporadas pasadas', () => {
  const servicio = (temporadaOriginal: () => Promise<any>) => {
    TestBed.configureTestingModule({ providers: [{ provide: FirestoreService, useValue: { temporadaOriginal, leerCambios: async () => new Map() } }] });
    return TestBed.inject(LigaService);
  };

  it('tiene datos completos de todas las del selector', () => {
    expect(TEMPORADAS_PASADAS.map(t => t.id)).toEqual(PASADAS.map(t => t.id));
    for (const t of TEMPORADAS_PASADAS) {
      expect(t.equipos.length).withContext(t.id).toBe(20);
      expect(t.equipos.some(e => e.nombre === t.campeon)).withContext(t.id).toBeTrue();
      expect(new Set(t.jugadores.map(j => j.id)).size).withContext(t.id).toBe(t.jugadores.length);
      for (const e of t.equipos) { expect(t.jugadores.filter(j => j.equipo === e.id).length).withContext(`${t.id} ${e.id}`).toBeGreaterThanOrEqual(2); }
      expect(t.jugadores.every(j => POSICIONES.includes(j.posicion) && !!j.nacionalidad && !!j.edad)).withContext(t.id).toBeTrue();
    }
  });
  it('solo acepta las conocidas', () => {
    expect([pasada('2023-24'), pasada('1999-00'), pasada(null)]).toEqual(['2023-24', '', '']);
  });
  it('se ve la 2022/23 aunque falle Firebase', async () => {
    const t = await servicio(() => Promise.reject(new Error())).cargar('2022-23');
    expect(t.jugadores.length).toBe(41);
  });
  it('conserva las fotos del álbum original', async () => {
    const liga = servicio(async () => ({ jugadores: [{ nombre: 'Joselu', apellido: 'Mato', equipo: 'espanyol', imagen: 'foto', goles: 1 }] }));
    await liga.cargar('2022-23');
    const j = liga.jugador('espanyol-joselu')!;
    expect([j.imagen, j.goles]).toEqual(['foto', 16]);
  });
});
