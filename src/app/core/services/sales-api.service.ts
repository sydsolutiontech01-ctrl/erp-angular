import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Sale } from '../models/erp.models';
import { MockErpDataService } from './mock-erp-data.service';

@Injectable({ providedIn: 'root' })
export class SalesApiService {
  constructor(private readonly mockData: MockErpDataService) {}

  listSales(): Observable<Sale[]> {
    return of(this.mockData.sales);
  }
}
