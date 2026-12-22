import { NgModule } from '@angular/core';
import { CompartidoModule } from '../compartido/compartido.module';
import { DetallePage } from './detalle.page';
import { DetallePageRoutingModule } from './detalle-routing.module';

@NgModule({ imports: [CompartidoModule, DetallePageRoutingModule], declarations: [DetallePage] })
export class DetallePageModule {}
