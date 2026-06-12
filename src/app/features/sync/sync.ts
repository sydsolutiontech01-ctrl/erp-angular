import { Component } from '@angular/core';
import { DataTable, DataTableActionEvent, DataTableColumn, TableRow } from '../../shared/data-table/data-table';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';
import { SyncApiService } from '../../core/services/sync-api.service';

@Component({
  selector: 'app-sync',
  imports: [DataTable, ModalDialog],
  templateUrl: './sync.html',
  styleUrl: '../shared/section-page.scss'
})
export class Sync {
  protected readonly syncColumns: DataTableColumn[] = [
    { header: 'Device', field: 'device' },
    { header: 'Branch', field: 'branch' },
    { header: 'Last Sync', field: 'lastSync' },
    { header: 'Pending', field: 'pendingRecords', align: 'end' },
    { header: 'Status', field: 'status', badge: true },
    { header: 'Message', field: 'message' }
  ];

  protected devices: TableRow[] = [];
  protected dialogOpen = false;
  protected selectedRow: TableRow | null = null;

  constructor(syncApi: SyncApiService) {
    syncApi.listDevices().subscribe((devices) => {
      this.devices = devices.map((device) => ({
        device: device.device,
        branch: device.branch,
        lastSync: device.lastSync,
        pendingRecords: device.pendingRecords,
        status: device.status,
        message: device.failedMessage || 'No sync errors'
      }));
    });
  }

  protected openRowDialog(event: DataTableActionEvent): void {
    this.selectedRow = event.row;
    this.dialogOpen = true;
  }

  protected closeDialog(): void {
    this.dialogOpen = false;
  }
}
