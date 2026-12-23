import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', title: 'Álbum de LaLiga', loadChildren: () => import('./home/home.module').then(m => m.HomePageModule) },
  { path: 'detalle/:id', title: 'Futbolista | Álbum de LaLiga', loadChildren: () => import('./detalle/detalle.module').then(m => m.DetallePageModule) },
  { path: 'liga', title: 'La liga | Álbum de LaLiga', loadChildren: () => import('./pagina2/pagina2.module').then(m => m.Pagina2PageModule) },
  { path: 'pagina2', redirectTo: 'liga' },
  { path: '**', redirectTo: 'home' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
