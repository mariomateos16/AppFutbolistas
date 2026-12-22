import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Pagina2Page } from './pagina2.page';

@NgModule({ imports: [RouterModule.forChild([{ path: '', component: Pagina2Page }])], exports: [RouterModule] })
export class Pagina2PageRoutingModule {}
