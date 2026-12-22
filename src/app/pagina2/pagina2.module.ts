import { NgModule } from '@angular/core';
import { CompartidoModule } from '../compartido/compartido.module';
import { Pagina2Page } from './pagina2.page';
import { Pagina2PageRoutingModule } from './pagina2-routing.module';

@NgModule({ imports: [CompartidoModule, Pagina2PageRoutingModule], declarations: [Pagina2Page] })
export class Pagina2PageModule {}
