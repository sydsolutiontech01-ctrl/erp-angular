import { Component } from '@angular/core';

@Component({
  selector: 'app-finance',
  imports: [],
  templateUrl: './finance.html',
  styleUrl: '../shared/section-page.scss'
})
export class Finance {
  protected readonly accounts = [
    { account: 'Accounts Receivable', current: '$218,900', overdue: '$42,100' },
    { account: 'Accounts Payable', current: '$156,400', overdue: '$8,700' },
    { account: 'Cash Position', current: '$734,250', overdue: '$0' }
  ];
}
