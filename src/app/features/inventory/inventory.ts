import { Component } from '@angular/core';

@Component({
  selector: 'app-inventory',
  imports: [],
  templateUrl: './inventory.html',
  styleUrl: '../shared/section-page.scss'
})
export class Inventory {
  protected readonly stock = [
    { sku: 'RAW-AL-22', item: 'Aluminum Sheet 2.2mm', location: 'WH-A1', qty: '4,200' },
    { sku: 'PKG-BX-09', item: 'Shipping Carton Medium', location: 'WH-B3', qty: '1,140' },
    { sku: 'FG-PNL-14', item: 'Finished Panel Assembly', location: 'WH-C2', qty: '86' }
  ];
}
