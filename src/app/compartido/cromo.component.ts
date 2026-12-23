import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Equipo, Futbol, nombreCompleto, tintaSobre } from '../futbol';

@Component({
  selector: 'app-cromo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <article class="cromo" [style.--equipo]="'var(--team-' + equipo.id + ', var(--suave))'" [style.--fondo]="equipo.fondo" [style.--tinta]="tinta">
    <div class="imagen" [class.con-foto]="jugador.imagen && !fallo">
      <img *ngIf="jugador.imagen && !fallo; else camiseta" [src]="jugador.imagen" alt="" loading="lazy" (error)="fallo = true">
      <ng-template #camiseta>
        <app-camiseta [equipo]="equipo"></app-camiseta>
      </ng-template>
      <span class="dorsal" *ngIf="jugador.dorsal"><span class="sr">Dorsal </span>{{ jugador.dorsal }}</span>
    </div>
    <div class="pie">
      <strong class="nombre">{{ nombre }}</strong>
      <span class="posicion" [class.duda]="jugador.porConfirmar">{{ jugador.porConfirmar ? 'Equipo por confirmar' : jugador.posicion }}</span>
      <span class="pais">{{ jugador.nacionalidad }}</span>
      <span class="cifras">
        <span><b>{{ jugador.goles }}</b> {{ jugador.goles === 1 ? 'gol' : 'goles' }}</span>
        <span><b>{{ jugador.asistencias }}</b> asist.</span>
      </span>
    </div>
    <span class="foil" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><b></b></span>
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
