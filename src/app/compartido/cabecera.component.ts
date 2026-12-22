import { Component } from '@angular/core';

@Component({
  selector: 'app-cabecera',
  template: `
  <div class="barra">
    <a class="marca" routerLink="/home">Álbum de Liga</a>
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
