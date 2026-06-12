import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';
import { Pagination } from '../../shared/pagination/pagination';
import { Select } from 'primeng/select';

type RbacTab = 'Users' | 'Roles' | 'Permissions' | 'Branch Access' | 'Audit Logs';
type PermissionAction = 'view' | 'create' | 'update' | 'delete' | 'void' | 'refund' | 'export';
type PaginatedTable = 'permissions' | 'branches' | 'users' | 'audit';

interface Role {
  id: string;
  name: string;
  description: string;
  icon: string;
  active: boolean;
}

interface PermissionModule {
  id: string;
  name: string;
  description: string;
  icon: string;
  permissions: Record<PermissionAction, boolean>;
}

interface BranchAccess {
  branch: string;
  description: string;
  roles: string[];
  assignedUsers: number;
  active: boolean;
}

interface UserAssignment {
  name: string;
  role: string;
  branch: string;
  status: string;
}

interface AuditEntry {
  action: string;
  actor: string;
  branch: string;
  target: string;
  time: string;
}

interface SelectOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-settings',
  imports: [FormsModule, ModalDialog, Pagination, Select],
  templateUrl: './settings.html',
  styleUrl: './settings.scss'
})
export class Settings {
  protected readonly tabs: RbacTab[] = ['Users', 'Roles', 'Permissions', 'Branch Access', 'Audit Logs'];
  protected readonly branches = ['Main Branch', 'Downtown Branch', 'Warehouse Branch'];
  protected readonly branchOptions: SelectOption[] = [
    { label: 'All Branches', value: '' },
    ...this.branches.map((branch) => ({ label: branch, value: branch }))
  ];
  protected readonly actions: { id: PermissionAction; label: string }[] = [
    { id: 'view', label: 'View' },
    { id: 'create', label: 'Create' },
    { id: 'update', label: 'Update' },
    { id: 'delete', label: 'Delete' },
    { id: 'void', label: 'Void' },
    { id: 'refund', label: 'Refund' },
    { id: 'export', label: 'Export' }
  ];

  protected readonly roles: Role[] = [
    { id: 'admin', name: 'Admin', description: 'System Administrator', icon: 'verified_user', active: true },
    { id: 'manager', name: 'Branch Manager', description: 'Manage branch operations', icon: 'badge', active: true },
    { id: 'cashier', name: 'Cashier', description: 'Process sales and returns', icon: 'point_of_sale', active: true },
    { id: 'inventory', name: 'Inventory Staff', description: 'Manage inventory and stock', icon: 'inventory_2', active: true }
  ];

  protected readonly branchAccess: BranchAccess[] = [
    {
      branch: 'Main Branch',
      description: 'Head Office Operations',
      roles: ['Admin', 'Branch Manager', 'Cashier'],
      assignedUsers: 12,
      active: true
    },
    {
      branch: 'Downtown Branch',
      description: 'South-side Express Store',
      roles: ['Branch Manager', 'Cashier'],
      assignedUsers: 8,
      active: true
    },
    {
      branch: 'Warehouse Branch',
      description: 'Receiving and stock transfer',
      roles: ['Admin', 'Inventory Staff'],
      assignedUsers: 6,
      active: true
    }
  ];

  protected readonly users: UserAssignment[] = [
    { name: 'Ari Santos', role: 'Admin', branch: 'Main Branch', status: 'Active' },
    { name: 'Mina Cruz', role: 'Branch Manager', branch: 'Downtown Branch', status: 'Active' },
    { name: 'Leo Reyes', role: 'Cashier', branch: 'Main Branch', status: 'Active' },
    { name: 'Tala Ramos', role: 'Inventory Staff', branch: 'Warehouse Branch', status: 'Active' }
  ];

  protected readonly auditLogs: AuditEntry[] = [
    { action: 'Updated permissions', actor: 'Ari Santos', branch: 'Main Branch', target: 'Cashier', time: 'Today, 09:24' },
    { action: 'Added branch access', actor: 'Mina Cruz', branch: 'Downtown Branch', target: 'Downtown Branch', time: 'Yesterday, 16:10' },
    { action: 'Reviewed role matrix', actor: 'Ari Santos', branch: 'Warehouse Branch', target: 'Inventory Staff', time: 'Jun 9, 2026' }
  ];

  protected activeTab: RbacTab = 'Roles';
  protected selectedBranch = '';
  protected selectedRoleId = 'cashier';
  protected readonly pageSize = 3;
  protected readonly pages: Record<PaginatedTable, number> = {
    permissions: 1,
    branches: 1,
    users: 1,
    audit: 1
  };
  protected notice = '';
  protected dialogOpen = false;
  protected dialogTitle = '';
  protected dialogDescription = '';
  protected dialogConfirmLabel = 'Close';

  protected permissionsByRole: Record<string, PermissionModule[]> = {
    admin: this.createPermissionSet([true, true, true, true, true, true, true]),
    manager: this.createPermissionSet([true, true, true, false, true, true, true]),
    cashier: [
      this.module('sales', 'Sales', 'Transactions, Returns', 'shopping_basket', [true, true, false, false, true, true, false]),
      this.module('products', 'Products', 'Listings, Categories', 'inventory', [true, true, true, false, false, false, true]),
      this.module('inventory', 'Inventory', 'Stock Levels, Transfer', 'warehouse', [true, true, false, false, false, false, false]),
      this.module('reports', 'Reports', 'Sales & Inventory Data', 'analytics', [true, false, false, false, false, false, true])
    ],
    inventory: this.createPermissionSet([true, true, true, false, false, false, true])
  };

  protected get selectedRole(): Role {
    return this.roles.find((role) => role.id === this.selectedRoleId) ?? this.roles[0];
  }

  protected get selectedPermissions(): PermissionModule[] {
    return this.permissionsByRole[this.selectedRoleId] ?? [];
  }

  protected get pagedPermissions(): PermissionModule[] {
    return this.paginate(this.selectedPermissions, 'permissions');
  }

  protected get pagedBranchAccess(): BranchAccess[] {
    return this.paginate(this.filteredBranchAccess, 'branches');
  }

  protected get pagedUsers(): UserAssignment[] {
    return this.paginate(this.filteredUsers, 'users');
  }

  protected get pagedAuditLogs(): AuditEntry[] {
    return this.paginate(this.filteredAuditLogs, 'audit');
  }

  protected get filteredBranchAccess(): BranchAccess[] {
    return this.selectedBranch
      ? this.branchAccess.filter((access) => access.branch === this.selectedBranch)
      : this.branchAccess;
  }

  protected get filteredUsers(): UserAssignment[] {
    return this.selectedBranch ? this.users.filter((user) => user.branch === this.selectedBranch) : this.users;
  }

  protected get filteredAuditLogs(): AuditEntry[] {
    return this.selectedBranch ? this.auditLogs.filter((entry) => entry.branch === this.selectedBranch) : this.auditLogs;
  }

  protected selectTab(tab: RbacTab): void {
    this.activeTab = tab;
  }

  protected selectRole(roleId: string): void {
    this.selectedRoleId = roleId;
    this.activeTab = 'Roles';
    this.pages.permissions = 1;
    this.notice = '';
  }

  protected setPage(table: PaginatedTable, page: number): void {
    this.pages[table] = page;
  }

  protected changeBranch(value: string): void {
    this.selectedBranch = value;
    this.pages.branches = 1;
    this.pages.users = 1;
    this.pages.audit = 1;
    this.notice = value ? `Viewing mock access controls for ${value}.` : 'Viewing mock access controls for all branches.';
  }

  protected togglePermission(moduleId: string, action: PermissionAction, checked: boolean): void {
    const permissionModule = this.selectedPermissions.find((module) => module.id === moduleId);
    if (permissionModule) {
      permissionModule.permissions[action] = checked;
      this.notice = `${this.selectedRole.name} ${action} permission updated locally.`;
    }
  }

  protected openMockDialog(title: string, description: string, confirmLabel = 'Close'): void {
    this.dialogTitle = title;
    this.dialogDescription = description;
    this.dialogConfirmLabel = confirmLabel;
    this.dialogOpen = true;
  }

  protected savePermissions(): void {
    this.notice = `${this.selectedRole.name} permissions saved locally for this screen.`;
  }

  protected refreshPermissions(): void {
    this.notice = `Mock permission matrix refreshed for ${this.selectedRole.name}.`;
  }

  protected closeDialog(): void {
    this.dialogOpen = false;
  }

  private createPermissionSet(values: boolean[]): PermissionModule[] {
    return [
      this.module('sales', 'Sales', 'Transactions, Returns', 'shopping_basket', values),
      this.module('products', 'Products', 'Listings, Categories', 'inventory', values),
      this.module('inventory', 'Inventory', 'Stock Levels, Transfer', 'warehouse', values),
      this.module('reports', 'Reports', 'Sales & Inventory Data', 'analytics', values)
    ];
  }

  private module(
    id: string,
    name: string,
    description: string,
    icon: string,
    values: boolean[]
  ): PermissionModule {
    return {
      id,
      name,
      description,
      icon,
      permissions: {
        view: values[0],
        create: values[1],
        update: values[2],
        delete: values[3],
        void: values[4],
        refund: values[5],
        export: values[6]
      }
    };
  }

  private paginate<T>(items: T[], table: PaginatedTable): T[] {
    const start = (this.pages[table] - 1) * this.pageSize;
    return items.slice(start, start + this.pageSize);
  }
}
