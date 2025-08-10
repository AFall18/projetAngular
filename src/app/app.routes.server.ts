import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {ProduitListComponent} from './components/produit/produit-list/produit-list.component';
import {ProduitAddComponent} from './components/produit/produit-add/produit-add.component';

let NotFoundComponent;
const routes: Routes = [
  { path: '', redirectTo: 'produits', pathMatch: 'full' },
  { path: 'produits', component: ProduitListComponent },
  { path: 'ajouter', component: ProduitAddComponent },
  { path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
