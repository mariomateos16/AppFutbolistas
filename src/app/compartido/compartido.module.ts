import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CabeceraComponent } from './cabecera.component';
import { CamisetaComponent } from './camiseta.component';
import { CromoComponent } from './cromo.component';
import { FormularioComponent } from './formulario.component';

@NgModule({
  imports: [CommonModule, IonicModule, RouterModule, ReactiveFormsModule],
  declarations: [CabeceraComponent, CamisetaComponent, CromoComponent, FormularioComponent],
  exports: [CommonModule, IonicModule, RouterModule, CabeceraComponent, CamisetaComponent, CromoComponent],
})
export class CompartidoModule {}
