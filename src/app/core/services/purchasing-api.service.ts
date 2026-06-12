import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PurchaseOrder, Supplier } from '../models/erp.models';
import { MockErpDataService } from './mock-erp-data.service';

@Injectable({ providedIn: 'root' })
export class PurchasingApiService {
  constructor(private readonly mockData: MockErpDataService) {}

  listPurchaseOrders(): Observable<PurchaseOrder[]> {
    return of(this.mockData.purchaseOrders);
  }

  listSuppliers(): Observable<Supplier[]> {
    return of(this.mockData.suppliers);
  }
}
