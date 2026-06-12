import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoComplete } from 'primeng/autocomplete';
import { Pagination } from '../pagination/pagination';
import { Select } from 'primeng/select';

export type TableCellValue = string | number | boolean | null | undefined;
export type TableRow = Record<string, TableCellValue>;

export interface DataTableColumn {
  header: string;
  field: string;
  badge?: boolean;
  align?: 'start' | 'end';
}

export interface DataTableAction {
  label: string;
  value: string;
  destructive?: boolean;
}

export interface DataTableActionEvent {
  action: DataTableAction;
  row: TableRow;
}

interface SelectOption {
  label: string;
  value: string;
}

@Component({
  selector: 'app-data-table',
  imports: [AutoComplete, FormsModule, Pagination, Select],
  templateUrl: './data-table.html',
  styleUrl: './data-table.scss'
})
export class DataTable {
  @Input() title = '';
  @Input() columns: DataTableColumn[] = [];
  @Input() rows: TableRow[] = [];
  @Input() rowLabelField = '';
  @Input() emptyMessage = 'No records to display.';
  @Input() pageSize = 5;
  @Input() actions: DataTableAction[] = [
    { label: 'View', value: 'view' },
    { label: 'Edit', value: 'edit' },
    { label: 'Delete', value: 'delete', destructive: true }
  ];

  @Output() actionSelected = new EventEmitter<DataTableActionEvent>();

  protected searchTerm = '';
  protected filterField = '';
  protected filterValue = '';
  protected selectedBranch = '';
  protected sortField = '';
  protected sortDirection: 'asc' | 'desc' = 'asc';
  protected page = 1;
  protected searchSuggestions: string[] = [];

  protected get filterableColumns(): DataTableColumn[] {
    return this.columns.filter((column) => this.filterValues(column.field).length > 1);
  }

  protected get filterFieldOptions(): SelectOption[] {
    return this.filterableColumns.map((column) => ({ label: column.header, value: column.field }));
  }

  protected get filterValueOptions(): SelectOption[] {
    return this.filterValues(this.filterField).map((value) => ({ label: value, value }));
  }

  protected get hasBranchFilter(): boolean {
    return this.branchOptions.length > 1;
  }

  protected get branchOptions(): SelectOption[] {
    const branches = this.filterValues('branch');
    return branches.length > 0
      ? [{ label: 'All Branches', value: '' }, ...branches.map((branch) => ({ label: branch, value: branch }))]
      : [];
  }

  protected get hasActiveControls(): boolean {
    return Boolean(this.searchTerm || this.selectedBranch || this.filterField || this.filterValue || this.sortField);
  }

  protected get filteredRows(): TableRow[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.rows
      .filter((row) => {
        if (!query) {
          return true;
        }
        return Object.values(row).some((value) => String(value ?? '').toLowerCase().includes(query));
      })
      .filter((row) => !this.selectedBranch || String(row['branch'] ?? '') === this.selectedBranch)
      .filter((row) => !this.filterField || !this.filterValue || String(row[this.filterField] ?? '') === this.filterValue)
      .sort((first, second) => this.compareRows(first, second));
  }

  protected get pagedRows(): TableRow[] {
    const start = (this.page - 1) * this.pageSize;
    return this.filteredRows.slice(start, start + this.pageSize);
  }

  protected updateSearch(value: string): void {
    this.searchTerm = value ?? '';
    this.page = 1;
  }

  protected updateFilterField(value: string): void {
    this.filterField = value;
    this.filterValue = '';
    this.page = 1;
  }

  protected updateFilterValue(value: string): void {
    this.filterValue = value;
    this.page = 1;
  }

  protected updateBranch(value: string): void {
    this.selectedBranch = value;
    this.page = 1;
  }

  protected clearControls(): void {
    this.searchTerm = '';
    this.selectedBranch = '';
    this.filterField = '';
    this.filterValue = '';
    this.sortField = '';
    this.sortDirection = 'asc';
    this.page = 1;
  }

  protected sortBy(field: string): void {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }
  }

  protected sortArrow(field: string): string {
    return this.sortField === field && this.sortDirection === 'desc' ? '▼' : '▲';
  }

  protected filterValues(field: string): string[] {
    return Array.from(new Set(this.rows.map((row) => String(row[field] ?? '')).filter(Boolean))).sort();
  }

  protected completeSearch(event: { query: string }): void {
    const query = event.query.toLowerCase();
    this.searchSuggestions = Array.from(
      new Set(this.rows.flatMap((row) => Object.values(row).map((value) => String(value ?? ''))))
    )
      .filter((value) => value.toLowerCase().includes(query))
      .slice(0, 8);
  }

  protected rowLabel(row: TableRow): string {
    const value = this.rowLabelField ? row[this.rowLabelField] : Object.values(row)[0];
    return value == null ? 'record' : String(value);
  }

  private compareRows(first: TableRow, second: TableRow): number {
    if (!this.sortField) {
      return 0;
    }

    const firstValue = first[this.sortField];
    const secondValue = second[this.sortField];
    const result =
      typeof firstValue === 'number' && typeof secondValue === 'number'
        ? firstValue - secondValue
        : String(firstValue ?? '').localeCompare(String(secondValue ?? ''));
    return this.sortDirection === 'asc' ? result : -result;
  }
}
