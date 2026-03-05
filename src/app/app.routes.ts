import { Routes } from '@angular/router';
import { ListAtelierNkComponent } from './atelierNourKooli/list-atelier-nk/list-atelier-nk.component';
import { AddAtelierNkComponent } from './atelierNourKooli/add-atelier-nk/add-atelier-nk.component';
import { EditAtelierNkComponent } from './atelierNourKooli/edit-atelier-nk/edit-atelier-nk.component';
import { DetailAtelierNkComponent } from './atelierNourKooli/detail-atelier-nk/detail-atelier-nk.component';

export const routes: Routes = [
  { path: '', redirectTo: 'list-atelier', pathMatch: 'full' },
  { path: 'list-atelier',   component: ListAtelierNkComponent },
  { path: 'add-atelier',    component: AddAtelierNkComponent },
  { path: 'edit-atelier/:id',   component: EditAtelierNkComponent },
  { path: 'detail-atelier/:id', component: DetailAtelierNkComponent },
];
