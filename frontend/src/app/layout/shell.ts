import { Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { LabelPipe } from '../core/display.pipes';
import { Role } from '../core/models';

interface NavItem {
  path: string;
  icon: string;
  label: string;
  roles: Role[];
}

const NAV_ITEMS: NavItem[] = [
  { path: '/dashboard', icon: 'space_dashboard', label: 'Dashboard', roles: ['SUPERVISOR', 'ADMIN'] },
  { path: '/tickets', icon: 'confirmation_number', label: 'Tickets', roles: ['SUPERVISOR', 'ADMIN'] },
  { path: '/tickets', icon: 'confirmation_number', label: 'My tickets', roles: ['TECHNICIAN'] },
  { path: '/equipment', icon: 'conveyor_belt', label: 'Equipment', roles: ['TECHNICIAN', 'SUPERVISOR', 'ADMIN'] },
  { path: '/maintenance', icon: 'event_repeat', label: 'Maintenance', roles: ['SUPERVISOR', 'ADMIN'] },
  { path: '/audit-log', icon: 'history', label: 'Audit log', roles: ['ADMIN'] },
];

/**
 * Frame around every page after login.
 * Desktop: sidebar with navigation and the signed-in user. Phone: top bar + navigation at the bottom.
 */
@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule, LabelPipe],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {
  protected readonly auth = inject(AuthService);

  /** Only the pages the current role may open. */
  readonly navItems = computed(() => NAV_ITEMS.filter((item) => this.auth.hasRole(...item.roles)));
}
