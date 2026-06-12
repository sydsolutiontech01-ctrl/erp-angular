import { Component } from '@angular/core';
import {
  DataTable,
  DataTableActionEvent,
  DataTableColumn,
  TableRow
} from '../../shared/data-table/data-table';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';

@Component({
  selector: 'app-finance',
  imports: [DataTable, ModalDialog],
  templateUrl: './finance.html',
  styleUrl: '../shared/section-page.scss'
})
export class Finance {
  protected readonly accountColumns: DataTableColumn[] = [
    { header: 'Account', field: 'account' },
    { header: 'Branch', field: 'branch' },
    { header: 'Current', field: 'current', align: 'end' },
    { header: 'Overdue', field: 'overdue', align: 'end' }
  ];

  protected readonly accounts: TableRow[] = [
    { account: 'Accounts Receivable', branch: 'Main Branch', current: '$218,900', overdue: '$42,100' },
    { account: 'Accounts Payable', branch: 'Downtown Branch', current: '$156,400', overdue: '$8,700' },
    { account: 'Cash Position', branch: 'Main Branch', current: '$734,250', overdue: '$0' },
    { account: 'Operating Expenses', branch: 'Warehouse Branch', current: '$84,600', overdue: '$2,200' },
    { account: 'Payroll Accruals', branch: 'Downtown Branch', current: '$119,300', overdue: '$0' },
    { account: 'Vendor Deposits', branch: 'Warehouse Branch', current: '$37,950', overdue: '$4,800' },
    { account: 'Tax Liabilities', branch: 'Main Branch', current: '$63,700', overdue: '$1,400' },
    { account: 'Customer Credits', branch: 'Downtown Branch', current: '$21,800', overdue: '$0' }
  ];

  protected dialogOpen = false;
  protected dialogTitle = '';
  protected dialogDescription = '';
  protected dialogConfirmLabel = 'Save';
  protected selectedRow: TableRow | null = null;

  protected openCreateDialog(): void {
    this.selectedRow = null;
    this.dialogTitle = 'Record payment';
    this.dialogDescription = 'Mock frontend form for payment entry.';
    this.dialogConfirmLabel = 'Record';
    this.dialogOpen = true;
  }

  protected openRowDialog(event: DataTableActionEvent): void {
    this.selectedRow = event.row;
    this.dialogTitle = `${event.action.label} ${event.row['account']}`;
    this.dialogDescription = 'Mock row action. Static table data will not be changed.';
    this.dialogConfirmLabel = event.action.destructive ? 'Delete' : 'Save';
    this.dialogOpen = true;
  }

  protected closeDialog(): void {
    this.dialogOpen = false;
  }
}
