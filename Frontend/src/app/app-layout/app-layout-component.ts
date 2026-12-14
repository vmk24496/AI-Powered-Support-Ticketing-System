import { Component, inject, linkedSignal } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatSidenavModule } from '@angular/material/sidenav';

import { HeaderComponent } from './header/header-component';
import { SidenavComponent } from './sidenav/sidenav-component';
import { FooterComponent } from './footer/footer-component';
import { map } from 'rxjs';

const MOBILE_QUERY = '(max-width: 1023px)';

@Component({
  imports: [
    MatSidenavModule,
    RouterOutlet,
    HeaderComponent,
    SidenavComponent,
    FooterComponent,
  ],
  selector: 'app-app-layout-component',
  styles: ``,
  templateUrl: './app-layout-component.html',
})
export class AppLayoutComponent {
  private readonly breakpoints = inject(BreakpointObserver);

  protected readonly isMobile = toSignal(
    this.breakpoints.observe(MOBILE_QUERY).pipe(map((state) => state.matches)),
    {
      initialValue: this.breakpoints.isMatched(MOBILE_QUERY),
    },
  );

  // open on desktop, closed on mobile; resets whenever the screen size class changes
  protected readonly opened = linkedSignal(() => !this.isMobile());

  protected toggle(): void {
    this.opened.update((open) => !open);
  }

  protected onNavigated(): void {
    if (this.isMobile()) this.opened.set(false);
  }
}
