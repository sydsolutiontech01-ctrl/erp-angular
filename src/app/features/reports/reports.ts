import { Component } from '@angular/core';
import { DataTable, DataTableActionEvent, DataTableColumn, TableRow } from '../../shared/data-table/data-table';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';
import { ReportsApiService } from '../../core/services/reports-api.service';

@Component({
  selector: 'app-reports',
  imports: [DataTable, ModalDialog],
  templateUrl: './reports.html',
  styleUrl: '../shared/section-page.scss'
})
export class Reports {
  protected readonly reportColumns: DataTableColumn[] = [
    { header: 'Report', field: 'report' },
    { header: 'Branch', field: 'branch' },
    { header: 'Period', field: 'period' },
    { header: 'Value', field: 'value', align: 'end' },
    { header: 'Status', field: 'status', badge: true }
  ];

  protected reports: TableRow[] = [];
  protected dialogOpen = false;
  protected selectedRow: TableRow | null = null;

  constructor(reportsApi: ReportsApiService) {
    reportsApi.listReports().subscribe((reports) => {
      this.reports = reports.map((report) => ({ ...report }));
    });
  }

  protected openCreateDialog(): void {
    this.selectedRow = null;
    this.dialogOpen = true;
  }

  protected openRowDialog(event: DataTableActionEvent): void {
    this.selectedRow = event.row;
    this.dialogOpen = true;
  }

  protected closeDialog(): void {
    this.dialogOpen = false;
  }
}
