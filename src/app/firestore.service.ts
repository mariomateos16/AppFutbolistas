import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { equipoPorNombre } from './equipos';
import { Equipo, Futbol, Posicion, Temporada } from './futbol';

/** Lo que un visitante ha hecho con un futbolista: guardarlo o borrarlo (null). */
export type Cambio = Futbol | null;

/**
 * Acceso a Firestore.
 *   futbolistas/{id}                                       temporada 2022/23, solo lectura
 *   visitantes/{visitante}/temporadas/{t}/cambios/{id}     álbum de cada visitante
 */
@Injectable({ providedIn: 'root' })
export class FirestoreService {
  async leerCambios(temporada: string): Promise<Map<string, Cambio>> {
    const { sdk, cambios } = await this.album(temporada);
    const docs = await conLimite(sdk.getDocs(cambios));
    return new Map(docs.docs.map(d => [d.id, d.data()['borrado'] ? null : { ...d.data(), id: d.id } as Futbol]));
  }

  async guardar(temporada: string, id: string, cambio: Cambio) {
    const { sdk, cambios } = await this.album(temporada);
    // Firestore no admite campos undefined
    const datos = cambio ? JSON.parse(JSON.stringify(cambio)) : { borrado: true };
    await conLimite(sdk.setDoc(sdk.doc(cambios, id), { ...datos, guardado: sdk.serverTimestamp() }));
  }

  async quitar(temporada: string, ids: string[]) {
    const { sdk, db, cambios } = await this.album(temporada);
    const lote = sdk.writeBatch(db);
    ids.forEach(id => lote.delete(sdk.doc(cambios, id)));
    await conLimite(lote.commit());
  }

  private async album(temporada: string) {
    const c = await this.conectar();
    return { ...c, cambios: c.sdk.collection(c.db, 'visitantes', await this.visitante(), 'temporadas', temporada, 'cambios') };
  }

  /** Con `loginAnonimo` identifica Firebase; sin él, un código aleatorio de este navegador. */
  private async visitante(): Promise<string> {
    if (environment.loginAnonimo) {
      const { app } = await this.conectar();
      const { getAuth, signInAnonymously } = await import('firebase/auth');
      const auth = getAuth(app);
      await (auth as any).authStateReady?.();
      return (auth.currentUser ?? (await signInAnonymously(auth)).user).uid;
    }
    let id = localStorage.getItem('album:visitante');
    if (!id) {
      id = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
      localStorage.setItem('album:visitante', id);
    }
    return id;
  }

  private async conectar() {
    const [{ initializeApp, getApps }, sdk] = await Promise.all([import('firebase/app'), import('firebase/firestore/lite')]);
    const app = getApps()[0] ?? initializeApp(environment.firebaseConfig);
    return { app, sdk, db: sdk.getFirestore(app) };
  }

  async temporadaOriginal(): Promise<Temporada> {
    const { sdk, db } = await this.conectar();
    const docs = await conLimite(sdk.getDocs(sdk.collection(db, 'futbolistas')));

    const equipos = new Map<string, Equipo>();
    const jugadores = docs.docs.map((d): Futbol => {
      const x = d.data() as Record<string, any>;
      const equipo = equipoPorNombre(String(x['equipo'] ?? 'Sin equipo'));
      equipos.set(equipo.id, equipo);
      return {
        id: d.id,
        nombre: x['nombre'] ?? '',
        apellido: String(x['apellido'] ?? '').replace('Lewandonwski', 'Lewandowski'),
        equipo: equipo.id,
        posicion: (x['posicion'] ?? 'Delantero') as Posicion,
        nacionalidad: x['nacionalidad'] ?? '',
        edad: parseInt(x['edad'], 10) || null,
        goles: Number(x['goles']) || 0,
        asistencias: Number(x['asistencias']) || 0,
        imagen: x['imagen'],
      };
    });
    return {
      id: '2022-23', nombre: '2022/23', inicio: '2022-08-12', fin: '2023-06-04',
      estado: 'finalizada', campeon: 'Barcelona', actualizado: '2023-06-04',
      equipos: [...equipos.values()], jugadores, soloLectura: true,
    };
  }
}

/** Sin red, el SDK puede quedarse esperando: a los 10 segundos se da por fallido. */
function conLimite<T>(p: Promise<T>): Promise<T> {
  return Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error('Sin respuesta de Firebase')), 10000))]);
}
