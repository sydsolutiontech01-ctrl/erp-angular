import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly message = signal('Frontend-only ERP workspace using mock data.');

  show(message: string): void {
    this.message.set(message);
  }
}
