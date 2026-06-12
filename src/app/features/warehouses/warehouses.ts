import { Component } from '@angular/core';
import { DataTable, DataTableActionEvent, DataTableColumn, TableRow } from '../../shared/data-table/data-table';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';
import { MockErpDataService } from '../../core/services/mock-erp-data.service';

@Component({
  selector: 'app-warehouses',
  imports: [DataTable, ModalDialog],
  templateUrl: './warehouses.html',
  styleUrl: '../shared/section-page.scss'
})
export class Warehouses {
  protected readonly warehouseColumns: DataTableColumn[] = [
    { header: 'Warehouse', field: 'warehouse' },
    { header: 'Branch', field: 'branch' },
    { header: 'Manager', field: 'manager' },
    { header: 'Stock Value', field: 'stockValue', align: 'end' },
    { header: 'Low Stock', field: 'lowStock', align: 'end' },
    { header: 'Status', field: 'status', badge: true }
  ];

  protected readonly transferColumns: DataTableColumn[] = [
    { header: 'Transfer', field: 'transfer' },
    { header: 'SKU', field: 'sku' },
    { header: 'From', field: 'from' },
    { header: 'To', field: 'to' },
    { header: 'Qty', field: 'quantity', align: 'end' },
    { header: 'Status', field: 'status', badge: true }
  ];

  protected readonly stockColumns: DataTableColumn[] = [
    { header: 'SKU', field: 'sku' },
    { header: 'Item', field: 'item' },
    { header: 'Branch', field: 'branch' },
    { header: 'Warehouse', field: 'warehouse' },
    { header: 'Qty', field: 'qty', align: 'end' },
    { header: 'Status', field: 'status', badge: true }
  ];

  protected readonly warehouses: TableRow[];
  protected readonly transfers: TableRow[];
  protected readonly warehouseStock: TableRow[];
  protected dialogOpen = false;
  protected dialogTitle = '';
  protected selectedRow: TableRow | null = null;

  constructor(data: MockErpDataService) {
    const branchById = new Map(data.branches.map((branch) => [branch.id, branch.name]));
    this.warehouses = data.warehouses.map((warehouse) => ({
      warehouse: warehouse.name,
      branch: branchById.get(warehouse.branchId) ?? warehouse.branchId,
      manager: warehouse.manager,
      stockValue: this.formatCurrency(warehouse.stockValue),
      lowStock: warehouse.lowStockSkus,
      status: warehouse.status
    }));
    this.transfers = data.transfers.map((transfer) => ({
      transfer: transfer.id,
      sku: transfer.sku,
      from: transfer.from,
      to: transfer.to,
      quantity: transfer.quantity,
      status: transfer.status
    }));
    this.warehouseStock = data.stock.map((item) => ({
      sku: item.sku,
      item: item.item,
      branch: item.branch,
      warehouse: item.warehouse,
      qty: item.qty,
      status: item.status
    }));
  }

  protected openCreateDialog(): void {
    this.selectedRow = null;
    this.dialogTitle = 'Create stock transfer';
    this.dialogOpen = true;
  }

  protected openRowDialog(event: DataTableActionEvent): void {
    this.selectedRow = event.row;
    this.dialogTitle = `${event.action.label} ${event.row['transfer'] ?? event.row['warehouse'] ?? event.row['sku']}`;
    this.dialogOpen = true;
  }

  protected closeDialog(): void {
    this.dialogOpen = false;
  }

  private formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }
}
