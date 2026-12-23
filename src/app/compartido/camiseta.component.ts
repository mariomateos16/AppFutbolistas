import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { Equipo, tintaSobre } from '../futbol';

let siguiente = 0;

/** Espalda de una camiseta con los colores del equipo. */
@Component({
  selector: 'app-camiseta',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <svg viewBox="0 0 200 190" aria-hidden="true" focusable="false">
    <defs><clipPath [attr.id]="id"><path [attr.d]="silueta"/></clipPath></defs>
    <path [attr.d]="silueta" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
    <g [attr.clip-path]="'url(#' + id + ')'">
      <rect width="200" height="190" [attr.fill]="equipo.c1"/>
      <ng-container [ngSwitch]="equipo.patron">
        <g *ngSwitchCase="'rayas'" [attr.fill]="equipo.c2">
          <rect *ngFor="let x of rayas" [attr.x]="x" y="0" width="15" height="190"/>
        </g>
        <rect *ngSwitchCase="'franja'" y="96" width="200" height="34" [attr.fill]="equipo.c2"/>
        <path *ngSwitchCase="'banda'" d="M30 28 62 4 176 158 140 190Z" [attr.fill]="equipo.c2"/>
        <g *ngSwitchDefault [attr.fill]="equipo.c2">
          <path d="M0 66 14 56 48 88 36 100ZM200 66 186 56 152 88 164 100Z"/>
          <rect y="172" width="200" height="8"/>
        </g>
      </ng-container>
      <rect *ngIf="texto && equipo.patron !== 'liso'" x="56" y="40" width="88" [attr.height]="dorsal ? 96 : 28" rx="1" [attr.fill]="equipo.c1"/>
      <path d="M50 60V190H64Q56 130 62 84ZM150 60V190H136Q144 130 138 84ZM36 92 50 78 44 18 28 36Q40 60 24 80ZM164 92 150 78 156 18 172 36Q160 60 176 80Z" opacity=".14"/>
      <path d="M76 10Q100 30 124 10L120 6Q100 20 80 6Z" [attr.fill]="equipo.patron === 'liso' ? equipo.c2 : equipo.c1" stroke="#0003"/>
    </g>
    <ng-container *ngIf="texto">
      <text x="100" y="60" text-anchor="middle" class="apellido" [attr.fill]="tinta" [attr.font-size]="cuerpo"
        [attr.textLength]="ancho" lengthAdjust="spacingAndGlyphs">{{ texto }}</text>
      <text *ngIf="dorsal" x="100" y="126" text-anchor="middle" class="dorsal" [attr.fill]="tinta">{{ dorsal }}</text>
    </ng-container>
  </svg>`,
  styles: [`
    :host, svg { display: block; width: 100%; overflow: visible; }
    .apellido { font-family: 'Barlow Condensed', sans-serif; font-weight: 700; letter-spacing: .03em; text-transform: uppercase; }
    .dorsal { font: 700 74px 'Barlow Condensed', sans-serif; }
  `],
})
export class CamisetaComponent {
  @Input() equipo!: Equipo;
  @Input() texto = '';
  @Input() dorsal?: number | null;

  readonly id = `camiseta-${siguiente++}`;
  readonly rayas = [-8, 22, 52, 82, 112, 142, 172];
  readonly silueta = 'M74 6 44 18 6 62 36 92 50 78V184H150V78L164 92 194 62 156 18 126 6Q100 26 74 6Z';

  get tinta() { return tintaSobre(this.equipo.c1); }
  get cuerpo() { return Math.max(11, Math.min(18, 150 / this.texto.length)); }
  /** Solo se comprime si no cabe en la espalda */
  get ancho() { return this.texto.length > 9 ? 82 : null; }
}
