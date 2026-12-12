import { Routes } from '@angular/router';
import { PAGE_URLS } from './core/constants/page-urls.constant';

export const routes: Routes = [
  { path: '', redirectTo: PAGE_URLS.AUTH.AUTH, pathMatch: 'full' },
  {
    path: '',
    loadChildren: () => import('./core/auth/auth.routes').then((r) => r.AUTH_ROUTES),
  },
];
