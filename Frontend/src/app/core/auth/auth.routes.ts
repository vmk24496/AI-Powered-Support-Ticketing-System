import { Routes } from '@angular/router';

import { AuthLayoutComponent } from './pages/auth-layout/auth-layout-component';
import { PAGE_URL } from '@core/constants/page-urls.constant';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: PAGE_URL.AUTH.LOGIN },
      {
        path: PAGE_URL.AUTH.REGISTER,
        loadComponent: () => import('./components/register/register-component').then((m) => m.RegisterComponent),
      },
      {
        path: PAGE_URL.AUTH.LOGIN,
        loadComponent: () => import('./components/login/login-component').then((m) => m.LoginComponent),
      },
      {
        path: PAGE_URL.AUTH.FORGOT_PASSWORD,
        loadComponent: () => import('./components/forgot-password/forgot-password-component').then((m) => m.ForgotPasswordComponent),
      },
    ],
  },
];
