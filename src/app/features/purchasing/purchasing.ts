import { Component } from '@angular/core';
import { PurchasingApiService } from '../../core/services/purchasing-api.service';
import {
  DataTable,
  DataTableActionEvent,
  DataTableColumn,
  TableRow
} from '../../shared/data-table/data-table';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';

@Component({
  selector: 'app-purchasing',
  imports: [DataTable, ModalDialog],
  templateUrl: './purchasing.html',
  styleUrl: '../shared/section-page.scss'
})
export class Purchasing {
  protected readonly requestColumns: DataTableColumn[] = [
    { header: 'PO', field: 'po' },
    { header: 'Vendor', field: 'vendor' },
    { header: 'Branch', field: 'branch' },
    { header: 'Warehouse', field: 'warehouse' },
    { header: 'Total', field: 'total', align: 'end' },
    { header: 'Status', field: 'status', badge: true }
  ];

  protected readonly supplierColumns: DataTableColumn[] = [
    { header: 'Supplier', field: 'supplier' },
    { header: 'Category', field: 'category' },
    { header: 'Contact', field: 'contact' },
    { header: 'Status', field: 'status', badge: true }
  ];

  protected requests: TableRow[] = [];
  protected suppliers: TableRow[] = [];

  protected dialogOpen = false;
  protected dialogTitle = '';
  protected dialogDescription = '';
  protected dialogConfirmLabel = 'Save';
  protected selectedRow: TableRow | null = null;

  constructor(private readonly purchasingApi: PurchasingApiService) {
    this.purchasingApi.listPurchaseOrders().subscribe((orders) => {
      this.requests = orders.map((order) => ({
        po: order.po,
        vendor: order.vendor,
        branch: order.branch,
        warehouse: order.warehouse,
        total: this.formatCurrency(order.total),
        status: order.status
      }));
    });
    this.purchasingApi.listSuppliers().subscribe((suppliers) => {
      this.suppliers = suppliers.map((supplier) => ({
        supplier: supplier.name,
        category: supplier.category,
        contact: supplier.contact,
        status: supplier.status
      }));
    });
  }

  protected openCreateDialog(): void {
    this.selectedRow = null;
    this.dialogTitle = 'New purchase order';
    this.dialogDescription = 'Mock frontend form for a new purchase order.';
    this.dialogConfirmLabel = 'Create';
    this.dialogOpen = true;
  }

  protected openRowDialog(event: DataTableActionEvent): void {
    this.selectedRow = event.row;
    const rowLabel = event.row['po'] ?? event.row['supplier'] ?? 'record';
    this.dialogTitle = `${event.action.label} ${rowLabel}`;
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
