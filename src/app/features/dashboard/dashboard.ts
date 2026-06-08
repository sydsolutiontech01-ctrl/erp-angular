import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: '../shared/section-page.scss'
})
export class Dashboard {
  protected readonly metrics = [
    { label: 'Revenue', value: '$482K', detail: '12% above plan' },
    { label: 'Open Orders', value: '128', detail: '18 due this week' },
    { label: 'Inventory Value', value: '$1.8M', detail: '4.2 turns YTD' },
    { label: 'Headcount', value: '246', detail: '9 open roles' }
  ];

  protected readonly workQueue = [
    { title: 'Approve purchase orders', owner: 'Procurement', status: '7 pending' },
    { title: 'Review overdue invoices', owner: 'Finance', status: '$42K risk' },
    { title: 'Replenish critical stock', owner: 'Warehouse', status: '11 SKUs' }
  ];
}
