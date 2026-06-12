import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Warehouse } from '../models/erp.models';
import { MockErpDataService } from './mock-erp-data.service';

@Injectable({ providedIn: 'root' })
export class WarehouseApiService {
  constructor(private readonly mockData: MockErpDataService) {}

  listWarehouses(): Observable<Warehouse[]> {
    return of(this.mockData.warehouses);
  }
}
