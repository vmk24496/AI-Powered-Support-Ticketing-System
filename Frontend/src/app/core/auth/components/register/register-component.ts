import { Component, DestroyRef, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { MatSnackBar } from '@angular/material/snack-bar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { AuthService } from '../../services/auth-service';
import { PAGE_URL } from '@core/constants/page-urls.constant';
import { ApiErrorInfo, getApiError } from '@core/utils/api-error';
import {
  matchesControl,
  passwordStrength,
} from '@shared/validators/password.validators';
import { finalize } from 'rxjs';
import { API_LABELS } from '../../../constants/api-labels.constant';

@Component({
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule
  ],
  selector: 'app-register-component',
  styles: ``,
  templateUrl: './register-component.html',
})
export class RegisterComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  readonly pageUrl = PAGE_URL;
  readonly loading = signal(false);
  readonly hidePassword = signal(true);
  readonly hideCnfPassword = signal(true);
  readonly apiError = signal<ApiErrorInfo | null>(null);

  readonly form = this.fb.group({
    username: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    email: ['', [Validators.required, Validators.email]],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(60),
        passwordStrength,
      ],
    ],
    confirmPassword: ['', [Validators.required, matchesControl('password')]],
    phone: ['', [Validators.required]],
  });

  constructor() {
    // re-check "confirm" whenever password changes
    this.form.controls.password.valueChanges
      .pipe(takeUntilDestroyed(inject(DestroyRef)))
      .subscribe(() =>
        this.form.controls.confirmPassword.updateValueAndValidity(),
      );
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, email, password, phone } = this.form.getRawValue();
    this.loading.set(true);
    this.apiError.set(null);

    this.authService
      .register({ username, email, password, phone })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (res) => {
          this.snackBar.open(res.status.customMessage, 'OK', {
            duration: 4000,
          });
          this.router.navigateByUrl(PAGE_URL.AUTH.LOGIN);
        },
        error: (err) =>
          this.apiError.set(getApiError(err, API_LABELS.REGISTRATION_FAILED)),
      });
  }
}
