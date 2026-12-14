import { Component, inject } from '@angular/core';
import { AuthService } from '@core/auth/services/auth-service';

@Component({
  imports: [],
  selector: 'app-dashboard-component',
  styles: ``,
  templateUrl: './dashboard-component.html',
})
export class DashboardComponent {
  readonly authService = inject(AuthService);
}
