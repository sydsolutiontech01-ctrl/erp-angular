import { Component } from '@angular/core';

@Component({
  selector: 'app-sales',
  imports: [],
  templateUrl: './sales.html',
  styleUrl: '../shared/section-page.scss'
})
export class Sales {
  protected readonly orders = [
    { order: 'SO-1048', customer: 'Northstar Retail', total: '$18,420', status: 'Ready to ship' },
    { order: 'SO-1049', customer: 'Metro Industrial', total: '$7,850', status: 'Awaiting payment' },
    { order: 'SO-1050', customer: 'Brightline Supply', total: '$24,100', status: 'Picking' }
  ];
}
