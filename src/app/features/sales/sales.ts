import { Component } from '@angular/core';
import { SalesApiService } from '../../core/services/sales-api.service';
import {
  DataTable,
  DataTableActionEvent,
  DataTableColumn,
  TableRow
} from '../../shared/data-table/data-table';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';

@Component({
  selector: 'app-sales',
  imports: [DataTable, ModalDialog],
  templateUrl: './sales.html',
  styleUrl: '../shared/section-page.scss'
})
export class Sales {
  protected readonly orderColumns: DataTableColumn[] = [
    { header: 'Order', field: 'order' },
    { header: 'Customer', field: 'customer' },
    { header: 'Branch', field: 'branch' },
    { header: 'Total', field: 'total', align: 'end' },
    { header: 'Status', field: 'status', badge: true }
  ];

  protected orders: TableRow[] = [];

  protected dialogOpen = false;
  protected dialogTitle = '';
  protected dialogDescription = '';
  protected dialogConfirmLabel = 'Save';
  protected selectedRow: TableRow | null = null;

  constructor(private readonly salesApi: SalesApiService) {
    this.salesApi.listSales().subscribe((sales) => {
      this.orders = sales.map((sale) => ({
        order: sale.order,
        customer: sale.customer,
        branch: sale.branch,
        total: this.formatCurrency(sale.total),
        status: sale.status
      }));
    });
  }

  protected openCreateDialog(): void {
    this.selectedRow = null;
    this.dialogTitle = 'Create order';
    this.dialogDescription = 'Mock frontend form for a new sales order.';
    this.dialogConfirmLabel = 'Create';
    this.dialogOpen = true;
  }

  protected openRowDialog(event: DataTableActionEvent): void {
    this.selectedRow = event.row;
    this.dialogTitle = `${event.action.label} ${event.row['order']}`;
    this.dialogDescription = 'Mock row action. Static table data will not be changed.';
    this.dialogConfirmLabel = event.action.destructive ? 'Delete' : 'Save';
    this.dialogOpen = true;
  }

  protected closeDialog(): void {
    this.dialogOpen = false;
  }

  private formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }
}
