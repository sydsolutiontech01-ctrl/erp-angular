import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { ReportSummary } from '../models/erp.models';
import { MockErpDataService } from './mock-erp-data.service';

@Injectable({ providedIn: 'root' })
export class ReportsApiService {
  constructor(private readonly mockData: MockErpDataService) {}

  listReports(): Observable<ReportSummary[]> {
    return of(this.mockData.reports);
  }
}
