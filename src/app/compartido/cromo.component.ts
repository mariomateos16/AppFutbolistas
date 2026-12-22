import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Equipo, Futbol, nombreCompleto, tintaSobre } from '../futbol';

@Component({
  selector: 'app-cromo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <article class="cromo" [style.--fondo]="equipo.fondo" [style.--tinta]="tinta">
    <div class="imagen" [class.con-foto]="jugador.imagen && !fallo">
      <img *ngIf="jugador.imagen && !fallo; else camiseta" [src]="jugador.imagen" alt="" loading="lazy" (error)="fallo = true">
      <ng-template #camiseta>
        <app-camiseta [equipo]="equipo" [texto]="jugador.apellido || jugador.nombre" [dorsal]="jugador.dorsal"></app-camiseta>
      </ng-template>
    </div>
    <div class="pie">
      <strong class="nombre">{{ nombre }}</strong>
      <span class="posicion">{{ jugador.porConfirmar ? 'Equipo por confirmar' : jugador.posicion }}</span>
      <span class="cifras">
        <span><b>{{ jugador.goles }}</b> {{ jugador.goles === 1 ? 'gol' : 'goles' }}</span>
        <span><b>{{ jugador.asistencias }}</b> asist.</span>
      </span>
    </div>
  </article>`,
  styleUrls: ['./cromo.component.scss'],
})
export class CromoComponent {
  @Input() jugador!: Futbol;
  @Input() equipo!: Equipo;
  fallo = false;
  get nombre() { return nombreCompleto(this.jugador); }
  get tinta() { return tintaSobre(this.equipo.fondo); }
}
