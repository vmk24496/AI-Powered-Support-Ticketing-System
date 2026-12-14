import { Component, computed, inject, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';

import { AuthService } from '@core/auth/services/auth-service';

@Component({
  imports: [
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatToolbarModule
  ],
  selector: 'app-header-component',
  styles: ``,
  templateUrl: './header-component.html',
})
export class HeaderComponent {
  protected readonly auth = inject(AuthService);

  readonly menuToggle = output<void>();

  protected readonly initial = computed(
    () => this.auth.user()?.username?.charAt(0).toUpperCase() ?? '?',
  );

  protected logout(): void {
    this.auth.logout();
  }
}
