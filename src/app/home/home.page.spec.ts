import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CompartidoModule } from '../compartido/compartido.module';
import { FirestoreService } from '../firestore.service';
import { HomePage } from './home.page';

describe('HomePage', () => {
  it('muestra los 20 equipos con dos futbolistas cada uno', async () => {
    await TestBed.configureTestingModule({
      declarations: [HomePage], imports: [IonicModule.forRoot(), RouterTestingModule, FormsModule, CompartidoModule],
      providers: [{ provide: FirestoreService, useValue: { leerCambios: async () => new Map() } }],
    }).compileComponents();
    const f = TestBed.createComponent(HomePage);
    f.detectChanges();
    await f.componentInstance.cargar();
    expect(f.componentInstance.grupos.length).toBe(20);
    expect(f.componentInstance.grupos.every(g => g.jugadores.length === 2)).toBeTrue();
  });
});
