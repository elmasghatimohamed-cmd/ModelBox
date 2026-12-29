import { Routes } from '@angular/router';
import { CataloguePage } from './pages/catalogue-page/catalogue-page';
import { ComparePage } from './pages/compare-page/compare-page';
import { ModelDetailPage } from './pages/model-detail-page/model-detail-page';

export const routes: Routes = [
  { path: '', component: CataloguePage, title: 'Catalogue | ModelBox' },
  { path: 'models/:id', component: ModelDetailPage, title: 'Fiche du modèle | ModelBox' },
  { path: 'compare', component: ComparePage, title: 'Comparateur | ModelBox' },
];
