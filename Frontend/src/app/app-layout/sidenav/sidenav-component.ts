import { Component, computed, inject, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { AuthService } from '@core/auth/services/auth-service';
import { PAGE_URL } from '@core/constants/page-urls.constant';
import { Role } from '@core/models/auth.model';

interface NavItem {
  label: string;
  icon: string;
  link: string;
  roles?: Role[]; // omit = visible to everyone
}

@Component({
  imports: [
    MatListModule, 
    MatIconModule, 
    RouterLink, 
    RouterLinkActive
  ],
  selector: 'app-sidenav-component',
  styles: ``,
  templateUrl: './sidenav-component.html',
})
export class SidenavComponent {
  private readonly auth = inject(AuthService);

  readonly navigated = output<void>();

  NAV_ITEMS: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', link: PAGE_URL.HOME.DASHBOARD },
    {
      label: 'Tickets',
      icon: 'confirmation_number',
      link: PAGE_URL.TICKETS.LIST,
    },
  ];

  protected readonly items = computed(() => {
    const role = this.auth.role();
    return this.NAV_ITEMS.filter(
      (item) => !item.roles || (role !== null && item.roles.includes(role)),
    );
  });
}
