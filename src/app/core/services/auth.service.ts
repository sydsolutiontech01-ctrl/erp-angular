import { Injectable, signal } from '@angular/core';
import { UserRole } from '../models/erp.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly signedIn = signal(true);
  readonly currentUser = signal({
    name: 'Ari Santos',
    role: 'Admin' as UserRole,
    branch: 'Main Branch',
    token: 'frontend-mock-token'
  });

  readonly permissionsByRole: Record<UserRole, string[]> = {
    Admin: ['all'],
    'Branch Manager': ['dashboard', 'sales', 'inventory', 'purchasing', 'people', 'reports', 'sync'],
    Cashier: ['dashboard', 'sales', 'sync'],
    'Inventory Staff': ['dashboard', 'inventory', 'warehouses', 'purchasing', 'sync'],
    Finance: ['dashboard', 'finance', 'reports']
  };

  login(): void {
    this.signedIn.set(true);
  }

  logout(): void {
    this.signedIn.set(false);
  }

  canAccess(permission: string): boolean {
    const permissions = this.permissionsByRole[this.currentUser().role] ?? [];
    return permissions.includes('all') || permissions.includes(permission);
  }
}
