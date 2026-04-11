import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, RouterOutlet, RouterLink, RouterLinkActive,
    MatSidenavModule, MatToolbarModule, MatListModule,
    MatIconModule, MatButtonModule, MatMenuModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  menuItems = [
    { label: 'Usuarios',       icon: 'manage_accounts', route: '/dashboard/users' },
    { label: 'Clientes',       icon: 'people',           route: '/dashboard/clients' },
    { label: 'Pólizas',        icon: 'article',          route: '/dashboard/policies' },
    { label: 'Reclamaciones',  icon: 'report_problem',   route: '/dashboard/claims' },
    { label: 'Pagos',          icon: 'payments',         route: '/dashboard/payments' },
    { label: 'Siniestros',     icon: 'emergency',        route: '/dashboard/incidents' },
    { label: 'Notificaciones', icon: 'notifications',    route: '/dashboard/notifications' }
  ];

  constructor(public authService: AuthService, private router: Router) {}

  logout(): void {
    this.authService.logout();
  }
}