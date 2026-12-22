import { TestBed } from '@angular/core/testing';
import { Cambio, FirestoreService } from './firestore.service';
import { Futbol } from './futbol';
import { LigaService, mezclar } from './liga.service';

class FirestoreFalso {
  datos = new Map<string, Cambio>();
  falla = false;
  async leerCambios() { return new Map(this.datos); }
  async guardar(_: string, id: string, c: Cambio) { if (this.falla) { throw new Error(); } this.datos.set(id, c); }
  async quitar(_: string, ids: string[]) { ids.forEach(id => this.datos.delete(id)); }
}

describe('LigaService', () => {
  let liga: LigaService;
  let nube: FirestoreFalso;
  const nuevo = { nombre: 'Ana', apellido: 'Prueba', equipo: 'betis', posicion: 'Portero', nacionalidad: '', edad: 20, goles: 0, asistencias: 0 } as Futbol;

  beforeEach(async () => {
    nube = new FirestoreFalso();
    TestBed.configureTestingModule({ providers: [{ provide: FirestoreService, useValue: nube }] });
    liga = TestBed.inject(LigaService);
    await liga.cargar();
  });

  it('añade, edita y borra con deshacer', async () => {
    const id = liga.nuevoId(nuevo);
    await liga.guardar({ ...nuevo, id });
    expect(liga.actual!.jugadores.length).toBe(41);
    await liga.guardar({ ...liga.jugador(id)!, goles: 3 });
    const deshacer = await liga.borrar(id);
    expect(liga.jugador(id)).toBeUndefined();
    expect(nube.datos.size).toBe(0);
    await deshacer();
    expect(liga.jugador(id)!.goles).toBe(3);
  });
  it('recupera lo guardado al volver', async () => {
    await liga.guardar({ ...nuevo, id: 'ana' });
    await liga.borrar(liga.actual!.jugadores[0].id);
    const otra = new LigaService(nube as unknown as FirestoreService);
    await otra.cargar();
    expect(otra.jugador('ana')!.nombre).toBe('Ana');
    expect(otra.actual!.jugadores.length).toBe(40);
  });
  it('si Firebase falla, avisa y no cambia el álbum', async () => {
    nube.falla = true;
    await expectAsync(liga.guardar({ ...nuevo, id: 'ana' })).toBeRejected();
    expect(liga.jugador('ana')).toBeUndefined();
  });
  it('conserva solo lo editado y actualiza el resto', async () => {
    const j = liga.actual!.jugadores[0];
    await liga.guardar({ ...j, imagen: 'foto' });
    const guardado = nube.datos.get(j.id)!;
    expect(guardado.campos).toEqual(['imagen']);
    const r = mezclar({ ...j, goles: j.goles + 5 }, guardado);
    expect([r.goles, r.imagen]).toEqual([j.goles + 5, 'foto']);
    await liga.guardar({ ...liga.jugador(j.id)!, goles: 99 });
    expect(mezclar({ ...j, goles: 1 }, nube.datos.get(j.id)!).goles).toBe(99);
    await liga.guardar(j);
    expect(nube.datos.size).toBe(0);
  });
  it('mantiene a un editado que ya no está entre los dos primeros', async () => {
    nube.datos.set('fuera', { ...nuevo, id: 'fuera', campos: ['imagen'] });
    const otra = new LigaService(nube as unknown as FirestoreService);
    await otra.cargar();
    expect(otra.jugador('fuera')!.nombre).toBe('Ana');
  });
  it('restablece', async () => {
    const j = liga.actual!.jugadores[0];
    await liga.guardar({ ...j, goles: 50 });
    await liga.restablecer();
    expect(liga.jugador(j.id)!.goles).toBe(j.goles);
    expect(liga.hayCambios).toBeFalse();
  });
});
