import { Component, inject, signal } from '@angular/core';
import {
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { finalize } from 'rxjs';

import { AuthService } from '../../services/auth-service';
import { PAGE_URL } from '@core/constants/page-urls.constant';
import { ApiErrorInfo, getApiError } from '@core/utils/api-error';
import { API_LABELS } from '../../../constants/api-labels.constant';

@Component({
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  selector: 'app-login-component',
  styles: ``,
  templateUrl: './login-component.html',
})
export class LoginComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly pageUrl = PAGE_URL;
  readonly loading = signal(false);
  readonly hidePassword = signal(true);
  readonly apiError = signal<ApiErrorInfo | null>(null);

  readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  // Only allow in-app paths, to prevent open-redirect attacks
  private safeReturnUrl(): string {
    const url = this.route.snapshot.queryParamMap.get('returnUrl');
    return url && url.startsWith('/') && !url.startsWith('//')
      ? url
      : PAGE_URL.HOME.DASHBOARD;
  }

  redirectUrl(pageUrl: string){
    this.router.navigateByUrl(pageUrl);
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.apiError.set(null);

    this.authService
      .login(this.form.getRawValue())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.router.navigateByUrl(this.safeReturnUrl());
        },
        error: (err) => {
          this.apiError.set(getApiError(err, API_LABELS.LOGIN_FAILED));
        },
      });
  }
}
