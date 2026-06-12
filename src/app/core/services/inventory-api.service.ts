import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { StockItem, StockTransfer } from '../models/erp.models';
import { MockErpDataService } from './mock-erp-data.service';

@Injectable({ providedIn: 'root' })
export class InventoryApiService {
  constructor(private readonly mockData: MockErpDataService) {}

  listStock(): Observable<StockItem[]> {
    return of(this.mockData.stock);
  }

  listTransfers(): Observable<StockTransfer[]> {
    return of(this.mockData.transfers);
  }
}
