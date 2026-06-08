import { Component } from '@angular/core';

@Component({
  selector: 'app-purchasing',
  imports: [],
  templateUrl: './purchasing.html',
  styleUrl: '../shared/section-page.scss'
})
export class Purchasing {
  protected readonly requests = [
    { po: 'PO-7781', vendor: 'Apex Metals', total: '$31,600', status: 'Needs approval' },
    { po: 'PO-7782', vendor: 'Keystone Packaging', total: '$6,240', status: 'Sent' },
    { po: 'PO-7783', vendor: 'Prime Tools', total: '$12,880', status: 'Receiving' }
  ];
}
