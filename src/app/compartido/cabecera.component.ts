import { Component } from '@angular/core';

@Component({
  selector: 'app-cabecera',
  template: `
  <div class="barra">
    <a class="marca" routerLink="/home">
      <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><g transform="rotate(-8 20 20)"><path fill="#ff7a2f" d="M9 3h16l8 8v23a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z"/><path fill="#ffd3b8" d="M25 3v5a3 3 0 0 0 3 3h5Z"/><path fill="#1d0d03" d="m15.500 13.500-6 4 2.500 4.500 2.500-1.200V31h10V20.800l2.500 1.200 2.500-4.500-6-4c-1.500 2.200-6.500 2.200-8 0Z"/></g></svg>Álbum de LaLiga</a>
    <nav aria-label="Principal">
      <a routerLink="/home" routerLinkActive="activo" ariaCurrentWhenActive="page">
        <ion-icon name="albums-outline" aria-hidden="true"></ion-icon>Futbolistas</a>
      <a routerLink="/liga" routerLinkActive="activo" ariaCurrentWhenActive="page">
        <ion-icon name="trophy-outline" aria-hidden="true"></ion-icon>La liga</a>
    </nav>
  </div>`,
  styleUrls: ['./cabecera.component.scss'],
})
export class CabeceraComponent {}
