import { Routes } from '@angular/router';

import { AuthLayoutComponent } from './pages/auth-layout/auth-layout-component';
import { PAGE_URLS } from '../constants/page-urls.constant';
import { LoginComponent } from './components/login/login-component';
import { RegisterComponent } from './components/register/register-component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password-component';

export const AUTH_ROUTES: Routes = [
  {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      { path: '', redirectTo: PAGE_URLS.AUTH.LOGIN, pathMatch: 'full' },
      { path: PAGE_URLS.AUTH.LOGIN, component: LoginComponent },
      { path: PAGE_URLS.AUTH.REGISTER, component: RegisterComponent },
      { path: PAGE_URLS.AUTH.FORGOT_PASSWORD, component: ForgotPasswordComponent },
    ],
  },
];
