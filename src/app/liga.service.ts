import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cambio, FirestoreService } from './firestore.service';
import { equipoPorNombre } from './equipos';
import { Equipo, Futbol, Temporada, slug } from './futbol';
import { TEMPORADA_BASE } from './temporada-base';

const EDITABLES: (keyof Futbol)[] =
  ['nombre', 'apellido', 'equipo', 'posicion', 'nacionalidad', 'edad', 'dorsal', 'goles', 'asistencias', 'imagen'];

/** Pone sobre el original solo lo que se cambió a mano. */
export function mezclar(original: Futbol, guardado: Futbol): Futbol {
  if (!guardado.campos) { return guardado; }
  const cambios = Object.fromEntries(guardado.campos.map(c => [c, guardado[c] ?? undefined]));
  return { ...original, ...cambios, propio: true, porConfirmar: false };
}

/** Une los datos en vivo con los incluidos en la app. */
export function unirConBase(vivo: any, base: Temporada): Temporada {
  const equipos: Equipo[] = vivo.equipos.map((n: string) => equipoPorNombre(n))
    .sort((a: Equipo, b: Equipo) => a.nombre.localeCompare(b.nombre, 'es'));
  const jugadores: Futbol[] = vivo.jugadores.map((j: any) => {
    const equipo = equipoPorNombre(j.equipo).id;
    const { nombreCorto, ...resto } = j;
    return { ...resto, equipo, id: `${equipo}-${slug(nombreCorto)}` };
  });
  if (vivo.id === base.id) {
    const clave = (j: Futbol) => slug(j.apellido || j.nombre);
    for (const e of equipos) {
      const suyos = jugadores.filter(j => j.equipo === e.id);
      base.jugadores
        .filter(j => j.equipo === e.id && !suyos.some(s => slug(`${s.nombre} ${s.apellido} ${s.id}`).includes(clave(j))))
        .slice(0, Math.max(0, 2 - suyos.length))
        .forEach(j => jugadores.push(j));
    }
  }
  return {
    id: vivo.id, nombre: vivo.nombre, inicio: vivo.inicio, fin: vivo.fin, estado: vivo.estado,
    campeon: vivo.campeon ? equipoPorNombre(vivo.campeon).nombre : null,
    actualizado: vivo.actualizado, equipos, jugadores,
  };
}

@Injectable({ providedIn: 'root' })
export class LigaService {
  /** Temporada que se está viendo, con los cambios de este navegador aplicados */
  readonly temporada$ = new BehaviorSubject<Temporada | null>(null);

  /** false si no se ha podido leer el álbum guardado en Firebase */
  conectado = true;

  private originales = new Map<string, Temporada>();
  private pendientes = new Map<string, Promise<Temporada>>();
  private cambios = new Map<string, Map<string, Cambio>>();
  private leyendo = new Map<string, Promise<void>>();
  private pedida = '';
  private conFotos = false;

  constructor(private firestore: FirestoreService) {}

  get actual() { return this.temporada$.value; }

  /** Muestra los datos cuanto antes y después aplica lo guardado en Firebase. */
  async cargar(id = 'actual'): Promise<Temporada> {
    this.pedida = id;
    if (!this.pendientes.has(id)) {
      const p = id === 'actual' ? this.enVivo() : this.terminada(id);
      this.pendientes.set(id, p);
      p.catch(() => this.pendientes.delete(id));
    }
    const t = await this.pendientes.get(id)!;
    this.originales.set(t.id, t);
    const emitir = () => { if (this.pedida === id) { this.temporada$.next(this.aplicar(t)); } };
    emitir();
    if (!t.soloLectura) {
      await this.leerCambios(t.id);
      emitir();
    } else if (id === '2022-23' && !this.conFotos) {
      await this.ponerFotos(t);
      emitir();
    }
    return this.aplicar(t);
  }

  equipo(id: string) { return this.actual?.equipos.find(e => e.id === id); }
  jugador(id: string) { return this.actual?.jugadores.find(j => j.id === id); }
  get hayCambios() { return !!this.cambios.get(this.actual?.id ?? '')?.size; }

  nuevoId(j: Futbol) { return `${j.equipo}-${slug(`${j.nombre} ${j.apellido}`)}-${Date.now().toString(36)}`; }

  /** Crea o actualiza en Firebase. Falla si no se ha podido guardar. */
  async guardar(j: Futbol) {
    const { campos: _, ...datos } = { ...j, propio: true, porConfirmar: false };
    const original = this.original(j.id);
    if (!original) { return this.poner(j.id, datos); }
    const campos = EDITABLES.filter(c => (j[c] ?? '') !== (original[c] ?? ''));
    await this.poner(j.id, campos.length ? { ...datos, campos } : undefined);
  }

  /** Borra en Firebase y devuelve una función para deshacerlo. */
  async borrar(id: string): Promise<() => Promise<void>> {
    const antes = this.suyos().get(id);
    await this.poner(id, this.original(id) ? null : undefined);
    return () => this.poner(id, antes);
  }

  async restablecer() {
    const t = this.actual!.id;
    await this.firestore.quitar(t, [...this.suyos().keys()]);
    this.cambios.get(t)!.clear();
    this.publicar(t);
  }

  /** undefined quita el cambio y deja el futbolista como estaba en origen */
  private async poner(id: string, cambio: Cambio | undefined) {
    const t = this.actual!.id;
    const suyos = this.suyos();
    if (cambio === undefined) {
      await this.firestore.quitar(t, [id]);
      suyos.delete(id);
    } else {
      await this.firestore.guardar(t, id, cambio);
      suyos.set(id, cambio);
    }
    this.publicar(t);
  }

  private publicar(t: string) {
    if (this.actual?.id === t) { this.temporada$.next(this.aplicar(this.originales.get(t)!)); }
  }

  private suyos(t = this.actual!.id) {
    if (!this.cambios.has(t)) { this.cambios.set(t, new Map()); }
    return this.cambios.get(t)!;
  }

  private leerCambios(t: string): Promise<void> {
    if (!this.leyendo.has(t)) {
      this.leyendo.set(t, this.firestore.leerCambios(t).then(m => {
        this.conectado = true;
        // Lo que se haya guardado mientras se leía es más reciente
        this.cambios.set(t, new Map([...m, ...this.suyos(t)]));
      }).catch(() => {
        this.conectado = false;
        this.leyendo.delete(t);
      }));
    }
    return this.leyendo.get(t)!;
  }

  private original(id: string) {
    return this.originales.get(this.actual!.id)?.jugadores.find(x => x.id === id);
  }

  private async terminada(id: string): Promise<Temporada> {
    const { TEMPORADAS_PASADAS } = await import('./temporadas-pasadas');
    const t = TEMPORADAS_PASADAS.find(x => x.id === id)!;
    return { ...t, jugadores: [...t.jugadores] };
  }

  /** La 2022/23 fue el primer álbum: sus fotos siguen en Firestore. Sin conexión se ve sin ellas. */
  private async ponerFotos(t: Temporada) {
    try {
      const { jugadores } = await this.firestore.temporadaOriginal();
      const clave = (j: Futbol) => slug(`${j.nombre} ${j.apellido}`);
      for (const o of jugadores.filter(x => x.imagen)) {
        const i = t.jugadores.findIndex(j => j.equipo === o.equipo && clave(o).startsWith(clave(j)));
        if (i >= 0) { t.jugadores[i] = { ...t.jugadores[i], imagen: o.imagen }; }
      }
      this.conFotos = true;
    } catch { /* se reintenta la próxima vez */ }
  }

  private async enVivo(): Promise<Temporada> {
    try {
      const r = await fetch('/api/liga', { signal: (AbortSignal as any).timeout?.(5000) });
      const vivo = await r.json();
      if (vivo.disponible) { return unirConBase(vivo, TEMPORADA_BASE); }
    } catch { /* sin función o sin conexión: se usan los datos incluidos */ }
    const hoy = new Date().toISOString().slice(0, 10);
    return { ...TEMPORADA_BASE, estado: hoy > TEMPORADA_BASE.fin ? 'finalizada' : 'en_curso' };
  }

  private aplicar(t: Temporada): Temporada {
    const c = this.cambios.get(t.id);
    if (!c?.size) { return t; }
    const ids = new Set(t.jugadores.map(j => j.id));
    const jugadores = [
      ...t.jugadores.map(j => {
        const guardado = c.get(j.id);
        return guardado === undefined ? j : guardado && mezclar(j, guardado);
      }),
      ...[...c].filter(([id]) => !ids.has(id)).map(([, j]) => j),
    ].filter((j): j is Futbol => !!j);
    return { ...t, jugadores };
  }
}
