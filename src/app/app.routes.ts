import { Routes } from '@angular/router';
import { CataloguePage } from './pages/catalogue-page/catalogue-page';
import { ModelDetailPage } from './pages/model-detail-page/model-detail-page';

export const routes: Routes = [
  { path: '', component: CataloguePage, title: 'Catalogue | ModelBox' },
  { path: 'models/:id', component: ModelDetailPage, title: 'Fiche du modèle | ModelBox' },
];
