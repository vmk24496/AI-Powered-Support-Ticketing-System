import { HttpClient } from "@angular/common/http";
import { computed, inject, Service, signal } from "@angular/core";
import { Router } from "@angular/router";
import { catchError, finalize, map, Observable, of, shareReplay, tap } from "rxjs";

import { API_URL } from "@core/constants/api-urls.constant";
import { PAGE_URL } from "@core/constants/page-urls.constant";
import { ApiResponse } from "@core/models/api-response.model";
import { AuthPayload, LoginRequest, RegisterRequest, Role, User } from "@core/models/auth.model";

@Service()
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _user = signal<User | null>(null);
  private accessToken: string | null = null; //memory only, never use inside localStorage
  private refresh$?: Observable<string>;

  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);
  readonly role =  computed<Role | null>(() => this._user()?.role ?? null)

  getAccessToken(): string | null {
    return this.accessToken;
  }

  private setSession(payload: AuthPayload) {
    this._user.set(payload.user);
    this.accessToken = payload.accessToken;
  }

  clearSession() {
    this.accessToken = null;
    this._user.set(null);
  }

  /** Runs at app start: the access token lives in memory, so a page reload restores it from the cookie. */
  restoreSession() {
    return this.refresh().pipe(catchError(() => of(null)));
  }

  /** Single-flight: parallel callers share ONE refresh request. */
  refresh(): Observable<string> {
    if (!this.refresh$) {
      this.refresh$ = this.http
        .post<ApiResponse<AuthPayload>>(API_URL.AUTH.REFRESH, {})
        .pipe(
          tap((res) => this.setSession(res.data)),
          map((res) => res.data.accessToken),
          finalize(() => (this.refresh$ = undefined)),
          shareReplay({ bufferSize: 1, refCount: false }),
        );
    }
    return this.refresh$;
  }

  register(payload: RegisterRequest) {
    return this.http.post<ApiResponse<User>>(API_URL.AUTH.REGISTER, payload);
  }

  login(payload: LoginRequest) {
    return this.http
      .post<ApiResponse<AuthPayload>>(API_URL.AUTH.LOGIN, payload)
      .pipe(tap((res) => this.setSession(res.data)));
  }

  logout() {
    this.http
      .post(API_URL.AUTH.LOGOUT, {})
      .pipe(
        catchError(() => of(null)),
        finalize(() => {
          this.clearSession();
          this.router.navigateByUrl(PAGE_URL.AUTH.LOGIN);
        }),
      )
      .subscribe();
  }
}