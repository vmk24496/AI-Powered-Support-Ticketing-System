import { Routes } from '@angular/router';

import { authGuard, guestGuard } from '@core/guards/auth-guard';
import { PAGE_URL } from '@core/constants/page-urls.constant';
import { AppLayoutComponent } from './app-layout/app-layout-component';

export const routes: Routes = [
  {
    path: '',
    canActivate: [guestGuard],
    loadChildren: () => import('./core/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '',
    component: AppLayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: PAGE_URL.HOME.DASHBOARD, pathMatch: 'full'},
      {
        path: PAGE_URL.HOME.DASHBOARD,
        loadComponent: () => import('./features/dashboard/pages/dashboard/dashboard-component').then((m) => m.DashboardComponent)
      },
    ],
  },
  { path: '**', redirectTo: PAGE_URL.AUTH.LOGIN },
];
