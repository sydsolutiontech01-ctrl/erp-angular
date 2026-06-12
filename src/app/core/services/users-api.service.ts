import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AuditLog, Role, User } from '../models/erp.models';
import { MockErpDataService } from './mock-erp-data.service';

@Injectable({ providedIn: 'root' })
export class UsersApiService {
  constructor(private readonly mockData: MockErpDataService) {}

  listUsers(): Observable<User[]> {
    return of(this.mockData.users);
  }

  listRoles(): Observable<Role[]> {
    return of(this.mockData.roles);
  }

  listAuditLogs(): Observable<AuditLog[]> {
    return of(this.mockData.auditLogs);
  }
}
