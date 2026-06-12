import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SyncDevice } from '../models/erp.models';
import { MockErpDataService } from './mock-erp-data.service';

@Injectable({ providedIn: 'root' })
export class SyncApiService {
  constructor(private readonly mockData: MockErpDataService) {}

  listDevices(): Observable<SyncDevice[]> {
    return of(this.mockData.syncDevices);
  }
}
