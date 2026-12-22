import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import * as L from 'leaflet';
import { equipoPorNombre } from '../equipos';
import { Futbol, Temporada, nombreCompleto } from '../futbol';
import { LigaService } from '../liga.service';

@Component({ selector: 'app-pagina2', templateUrl: './pagina2.page.html', styleUrls: ['./pagina2.page.scss'] })
export class Pagina2Page implements OnInit, OnDestroy {
  @ViewChild('mapa') mapa!: ElementRef<HTMLElement>;
  temporada: Temporada | null = null;
  goleadores: Futbol[] = [];
  asistentes: Futbol[] = [];
  readonly campeones = [
    ['2025/26', 'Barcelona'], ['2024/25', 'Barcelona'], ['2023/24', 'Real Madrid'],
    ['2022/23', 'Barcelona'], ['2021/22', 'Real Madrid'], ['2020/21', 'Atlético'],
  ].map(([anio, nombre]) => ({ anio, equipo: equipoPorNombre(nombre) }));
  private map?: L.Map;

  constructor(private liga: LigaService, private router: Router) {}

  async ngOnInit() {
    const t = this.temporada = await this.liga.cargar();
    const top = (campo: 'goles' | 'asistencias') =>
      [...t.jugadores].filter(j => j[campo] > 0).sort((a, b) => b[campo] - a[campo]).slice(0, 5);
    this.goleadores = top('goles');
    this.asistentes = top('asistencias');
    if (t.campeon && !this.campeones.some(c => c.anio === t.nombre)) {
      this.campeones.unshift({ anio: t.nombre, equipo: equipoPorNombre(t.campeon) });
    }
    this.marcar();
  }

  ionViewDidEnter() {
    if (this.map) { this.map.invalidateSize(); return; }
    this.map = L.map(this.mapa.nativeElement, { scrollWheelZoom: false, maxZoom: 12, minZoom: 5 });
    this.map.fitBounds([[36.4, -9], [43.7, 2.6]]);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.map);
    this.marcar();
  }
  ngOnDestroy() { this.map?.remove(); }

  equipoDe(j: Futbol) { return this.liga.actual?.equipos.find(e => e.id === j.equipo) ?? equipoPorNombre(j.equipo); }
  nombre(j: Futbol) { return nombreCompleto(j); }

  private marcar() {
    if (!this.map || !this.temporada) { return; }
    for (const e of this.temporada.equipos.filter(x => x.coords)) {
      const icon = L.divIcon({ className: '', iconSize: [24, 24], html:
        `<span class="chincheta" style="background:linear-gradient(90deg, ${e.c1} 50%, ${e.c2} 50%)"></span>` });
      L.marker(e.coords!, { icon, title: e.nombre, alt: `${e.nombre}, ${e.ciudad}` })
        .on('click', () => this.router.navigate(['/home'], { queryParams: { equipo: e.id } }))
        .bindTooltip(e.nombre).addTo(this.map);
    }
  }
}
