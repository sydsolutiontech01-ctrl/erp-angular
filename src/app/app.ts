import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ModalDialog } from './shared/modal-dialog/modal-dialog';
import { ImageModule } from 'primeng/image';
import { Select } from 'primeng/select';
import { AuthService } from './core/services/auth.service';
import { MockErpDataService } from './core/services/mock-erp-data.service';
import { NotificationService } from './core/services/notification.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule, RouterLink, RouterLinkActive, RouterOutlet, ModalDialog, ImageModule, Select],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected logoutDialogOpen = false;
  protected selectedBranch = 'Main Branch';
  protected selectedPeriod = 'Q2 2026';

  constructor(
    protected readonly router: Router,
    protected readonly auth: AuthService,
    protected readonly data: MockErpDataService,
    protected readonly notifications: NotificationService
  ) {}

  protected readonly navItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard', permission: 'dashboard' },
    { label: 'Sales', route: '/sales', icon: 'payments', permission: 'sales' },
    { label: 'Inventory', route: '/inventory', icon: 'inventory_2', permission: 'inventory' },
    { label: 'Warehouses', route: '/warehouses', icon: 'warehouse', permission: 'warehouses' },
    { label: 'Purchasing', route: '/purchasing', icon: 'shopping_cart', permission: 'purchasing' },
    { label: 'Finance', route: '/finance', icon: 'account_balance', permission: 'finance' },
    { label: 'Reports', route: '/reports', icon: 'analytics', permission: 'reports' },
    { label: 'Sync', route: '/sync', icon: 'sync', permission: 'sync' },
    { label: 'People', route: '/people', icon: 'group', permission: 'people' },
    { label: 'Settings', route: '/settings', icon: 'settings', permission: 'settings' }
  ];

  protected readonly periods = ['Q2 2026', 'This month', 'This week'];
  protected readonly periodOptions = this.periods.map((period) => ({ label: period, value: period }));

  protected get branchOptions() {
    return this.data.branches.map((branch) => ({ label: branch.name, value: branch.name }));
  }

  protected isLoginRoute(): boolean {
    return this.router.url.startsWith('/login');
  }

  protected visibleNavItems() {
    return this.navItems.filter((item) => this.auth.canAccess(item.permission));
  }

  protected changeBranch(): void {
    this.notifications.show(`Workspace branch changed to ${this.selectedBranch}. Mock filters remain page-local.`);
  }

  protected changePeriod(): void {
    this.notifications.show(`Workspace period changed to ${this.selectedPeriod}. Reports remain mock data.`);
  }

  protected confirmLogout(): void {
    this.logoutDialogOpen = false;
    this.auth.logout();
    void this.router.navigateByUrl('/login');
  }
}
