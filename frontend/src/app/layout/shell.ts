import { Component, computed, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { LabelPipe, TranslatePipe } from '../core/display.pipes';
import { Role } from '../core/models';
import { TextKey } from '../core/texts';
import { LanguageSwitch } from './language-switch';

interface NavItem {
  path: string;
  icon: string;
  label: TextKey;
  roles: Role[];
}

const NAV_ITEMS: NavItem[] = [
  { path: '/dashboard', icon: 'space_dashboard', label: 'nav.dashboard', roles: ['SUPERVISOR', 'ADMIN'] },
  { path: '/tickets', icon: 'confirmation_number', label: 'nav.tickets', roles: ['SUPERVISOR', 'ADMIN'] },
  { path: '/tickets', icon: 'confirmation_number', label: 'nav.myTickets', roles: ['TECHNICIAN'] },
  { path: '/equipment', icon: 'conveyor_belt', label: 'nav.equipment', roles: ['TECHNICIAN', 'SUPERVISOR', 'ADMIN'] },
  { path: '/maintenance', icon: 'event_repeat', label: 'nav.maintenance', roles: ['SUPERVISOR', 'ADMIN'] },
  { path: '/zones', icon: 'map', label: 'nav.zones', roles: ['ADMIN'] },
  { path: '/users', icon: 'group', label: 'nav.users', roles: ['ADMIN'] },
  { path: '/audit-log', icon: 'history', label: 'nav.audit', roles: ['ADMIN'] },
];

/**
 * Frame around every page after login.
 * Desktop: sidebar with navigation and the signed-in user. Phone: top bar + navigation at the bottom.
 */
@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatIconModule, LabelPipe, TranslatePipe, LanguageSwitch],
  templateUrl: './shell.html',
  styleUrl: './shell.scss',
})
export class Shell {
  protected readonly auth = inject(AuthService);

  /** Only the pages the current role may open. */
  readonly navItems = computed(() => NAV_ITEMS.filter((item) => this.auth.hasRole(...item.roles)));
}
