import { Component } from '@angular/core';
import { UsersApiService } from '../../core/services/users-api.service';
import {
  DataTable,
  DataTableActionEvent,
  DataTableColumn,
  TableRow
} from '../../shared/data-table/data-table';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';

@Component({
  selector: 'app-people',
  imports: [DataTable, ModalDialog],
  templateUrl: './people.html',
  styleUrl: '../shared/section-page.scss'
})
export class People {
  protected readonly teamColumns: DataTableColumn[] = [
    { header: 'Name', field: 'name' },
    { header: 'Role', field: 'role' },
    { header: 'Branch', field: 'branch' },
    { header: 'Status', field: 'status', badge: true }
  ];

  protected team: TableRow[] = [];

  protected dialogOpen = false;
  protected dialogTitle = '';
  protected dialogDescription = '';
  protected dialogConfirmLabel = 'Save';
  protected selectedRow: TableRow | null = null;

  constructor(private readonly usersApi: UsersApiService) {
    this.usersApi.listUsers().subscribe((users) => {
      this.team = users.map((user) => ({
        name: user.name,
        role: user.role,
        branch: user.branch,
        status: user.status
      }));
    });
  }

  protected openCreateDialog(): void {
    this.selectedRow = null;
    this.dialogTitle = 'Add employee';
    this.dialogDescription = 'Mock frontend form for a new employee.';
    this.dialogConfirmLabel = 'Add';
    this.dialogOpen = true;
  }

  protected openRowDialog(event: DataTableActionEvent): void {
    this.selectedRow = event.row;
    this.dialogTitle = `${event.action.label} ${event.row['name']}`;
    this.dialogDescription = 'Mock row action. Static table data will not be changed.';
    this.dialogConfirmLabel = event.action.destructive ? 'Delete' : 'Save';
    this.dialogOpen = true;
  }

  protected closeDialog(): void {
    this.dialogOpen = false;
  }
}
