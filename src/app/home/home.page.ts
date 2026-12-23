import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AccionesService } from '../compartido/acciones.service';
import { Equipo, Futbol, POSICIONES, Temporada, nombreCompleto, slug } from '../futbol';
import { LigaService } from '../liga.service';
import { PASADAS, pasada } from '../temporadas';

type Vista = 'equipos' | 'goles' | 'asistencias';

@Component({ selector: 'app-home', templateUrl: 'home.page.html', styleUrls: ['home.page.scss'] })
export class HomePage implements OnInit, OnDestroy {
  readonly posiciones = POSICIONES;
  readonly pasadas = PASADAS;
  readonly vistas: { id: Vista; texto: string }[] = [
    { id: 'equipos', texto: 'Por equipos' }, { id: 'goles', texto: 'Por goles' }, { id: 'asistencias', texto: 'Por asistencias' },
  ];

  temporada: Temporada | null = null;
  error = false;
  /** Id de la temporada pasada que se ve; vacío en la actual */
  archivo = '';
  equipo = '';
  posicion = '';
  busqueda = '';
  vista: Vista = 'equipos';

  grupos: { equipo: Equipo; jugadores: Futbol[] }[] = [];
  lista: Futbol[] = [];
  private subs = new Subscription();

  constructor(private liga: LigaService, private acciones: AccionesService,
              private ruta: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.subs.add(this.liga.temporada$.subscribe(t => {
      if (t && (t.soloLectura ? t.id : '') === this.archivo) { this.temporada = t; this.calcular(); }
    }));
    this.subs.add(this.ruta.queryParamMap.subscribe(p => {
      const archivo = pasada(p.get('temporada'));
      this.equipo = p.get('equipo') ?? '';
      this.posicion = p.get('posicion') ?? '';
      this.busqueda = p.get('buscar') ?? '';
      this.vista = this.vistas.find(v => v.id === p.get('ver'))?.id ?? 'equipos';
      if (archivo !== this.archivo || !this.temporada) {
        this.archivo = archivo;
        this.temporada = null;
        this.cargar();
      } else { this.calcular(); }
    }));
  }
  ngOnDestroy() { this.subs.unsubscribe(); }

  /** Al volver de la ficha, la temporada activa debe ser la de esta página */
  ionViewWillEnter() { this.cargar(); }

  async cargar() {
    this.error = false;
    try { await this.liga.cargar(this.archivo || 'actual'); }
    catch { this.error = true; }
  }

  get hayCambios() { return !this.archivo && !!this.temporada && this.liga.hayCambios; }
  get nombreArchivo() { return this.pasadas.find(t => t.id === this.archivo)?.nombre; }
  get conectado() { return this.liga.conectado; }
  get filtrando() { return !!(this.equipo || this.posicion || this.busqueda); }
  get equipoElegido() { return this.temporada?.equipos.find(e => e.id === this.equipo); }
  get estado() {
    const t = this.temporada!;
    if (t.estado === 'provisional') { return 'Por empezar'; }
    if (t.estado === 'finalizada') { return `Terminada${t.campeon ? `. Campeón: ${t.campeon}` : ''}`; }
    return 'En juego';
  }
  get fecha() {
    return new Date(this.temporada!.actualizado).toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  filtrar(cambio: Record<string, string | null>) {
    const limpio = Object.fromEntries(Object.entries(cambio).map(([k, v]) => [k, v || null]));
    this.router.navigate([], { relativeTo: this.ruta, queryParams: limpio, queryParamsHandling: 'merge', replaceUrl: true });
  }
  elegirEquipo(id: string) { this.filtrar({ equipo: this.equipo === id ? null : id }); }
  verTemporada(id: string) {
    this.router.navigate([], { relativeTo: this.ruta, queryParams: pasada(id) ? { temporada: id } : {} });
  }
  limpiar() { this.filtrar({ equipo: null, posicion: null, buscar: null }); }

  anadir(equipo = this.equipo) { this.acciones.formulario(undefined, equipo); }
  restablecer() { this.acciones.restablecer(); }

  equipoDe(j: Futbol) { return this.temporada!.equipos.find(e => e.id === j.equipo) ?? this.temporada!.equipos[0]; }
  nombre(j: Futbol) { return nombreCompleto(j); }
  idEquipo(_: number, x: { equipo: Equipo }) { return x.equipo.id; }
  idJugador(_: number, j: Futbol) { return j.id; }

  private calcular() {
    if (!this.temporada) { return; }
    const texto = slug(this.busqueda);
    const visibles = this.temporada.jugadores.filter(j =>
      (!this.equipo || j.equipo === this.equipo) &&
      (!this.posicion || j.posicion === this.posicion) &&
      (!texto || slug(`${nombreCompleto(j)} ${j.nacionalidad} ${this.equipoDe(j).nombre}`).includes(texto)));
    const total = (j: Futbol) => j.goles + j.asistencias;
    this.lista = [...visibles].sort((a, b) => this.vista === 'asistencias'
      ? b.asistencias - a.asistencias || b.goles - a.goles
      : b.goles - a.goles || b.asistencias - a.asistencias);
    const conHuecos = !this.posicion && !texto;
    this.grupos = this.temporada.equipos
      .filter(e => !this.equipo || e.id === this.equipo)
      .map(equipo => ({ equipo, jugadores: visibles.filter(j => j.equipo === equipo.id).sort((a, b) => total(b) - total(a)) }))
      .filter(g => conHuecos || g.jugadores.length);
  }
}
