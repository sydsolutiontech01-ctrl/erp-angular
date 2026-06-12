import { Component, inject } from '@angular/core';
import { MockErpDataService } from '../../core/services/mock-erp-data.service';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';

@Component({
  selector: 'app-dashboard',
  imports: [ModalDialog],
  templateUrl: './dashboard.html',
  styleUrl: '../shared/section-page.scss'
})
export class Dashboard {
  private readonly data = inject(MockErpDataService);
  protected reportDialogOpen = false;

  protected readonly metrics = [
    { label: 'Sales', value: '$61.7K', detail: '4 active POS branches' },
    { label: 'Inventory Value', value: '$1.97M', detail: 'Across 3 warehouses' },
    { label: 'Low Stock', value: '11', detail: 'SKUs below reorder point' },
    { label: 'Open POs', value: '4', detail: '1 receiving today' }
  ];

  protected readonly workQueue = [
    { title: 'Approve purchase orders', owner: 'Procurement', status: '7 pending' },
    { title: 'Review overdue invoices', owner: 'Finance', status: '$42K risk' },
    { title: 'Replenish critical stock', owner: 'Warehouse', status: '11 SKUs' }
  ];

  protected readonly recentActivity = this.data.auditLogs;
  protected readonly syncDevices = this.data.syncDevices;
}
