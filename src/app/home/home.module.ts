import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CompartidoModule } from '../compartido/compartido.module';
import { HomePage } from './home.page';
import { HomePageRoutingModule } from './home-routing.module';

@NgModule({ imports: [CompartidoModule, FormsModule, HomePageRoutingModule], declarations: [HomePage] })
export class HomePageModule {}
