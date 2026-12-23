import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AccionesService } from '../compartido/acciones.service';
import { Equipo, Futbol, Temporada, nombreCompleto, tintaSobre } from '../futbol';
import { LigaService } from '../liga.service';
import { pasada } from '../temporadas';

@Component({ selector: 'app-detalle', templateUrl: './detalle.page.html', styleUrls: ['./detalle.page.scss'] })
export class DetallePage implements OnInit, OnDestroy {
  temporada: Temporada | null = null;
  jugador?: Futbol;
  equipo?: Equipo;
  companeros: Futbol[] = [];
  cargando = true;
  fotoRota = false;
  archivo = pasada(this.ruta.snapshot.queryParamMap.get('temporada'));
  private id = this.ruta.snapshot.paramMap.get('id')!;
  private sub?: Subscription;

  constructor(private ruta: ActivatedRoute, private router: Router,
              private liga: LigaService, private acciones: AccionesService) {}

  async ngOnInit() {
    this.sub = this.liga.temporada$.subscribe(t => {
      if (t && (t.soloLectura ? t.id : '') === this.archivo) { this.mostrar(t); }
    });
    try { await this.liga.cargar(this.archivo || 'actual'); } catch { /* se muestra "no encontrado" */ }
    this.cargando = false;
  }
  ngOnDestroy() { this.sub?.unsubscribe(); }

  private mostrar(t: Temporada) {
    this.temporada = t;
    this.fotoRota = false;
    this.jugador = t.jugadores.find(j => j.id === this.id);
    this.equipo = t.equipos.find(e => e.id === this.jugador?.equipo);
    this.companeros = t.jugadores.filter(j => j.equipo === this.jugador?.equipo && j.id !== this.id);
  }

  get nombre() { return nombreCompleto(this.jugador!); }
  get tinta() { return tintaSobre(this.equipo!.fondo); }
  get params() { return this.archivo ? { temporada: this.archivo } : {}; }
  nombreDe(j: Futbol) { return nombreCompleto(j); }

  editar() { this.acciones.formulario(this.jugador); }
  async borrar() {
    if (await this.acciones.borrar(this.jugador!)) { this.router.navigate(['/home']); }
  }
}
