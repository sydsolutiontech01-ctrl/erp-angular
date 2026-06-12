import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoComplete } from 'primeng/autocomplete';
import { MockErpDataService } from '../../core/services/mock-erp-data.service';
import { ModalDialog } from '../../shared/modal-dialog/modal-dialog';
import { Pagination } from '../../shared/pagination/pagination';
import { Select } from 'primeng/select';

type SortField = 'sku' | 'item' | 'location' | 'qty' | 'status';
type StockAction = 'View' | 'Edit' | 'Delete';

interface SelectOption {
  label: string;
  value: string;
}

interface StockItem {
  sku: string;
  item: string;
  branch: string;
  category: string;
  location: string;
  qty: number;
  reorderPoint: number;
  unitCost: number;
  status: 'In Stock' | 'Low Stock' | 'Critical';
  lastMovement: string;
}

@Component({
  selector: 'app-inventory',
  imports: [AutoComplete, FormsModule, ModalDialog, Pagination, Select],
  templateUrl: './inventory.html',
  styleUrl: './inventory.scss'
})
export class Inventory {
  private readonly data = inject(MockErpDataService);
  protected readonly pageSize = 5;
  protected readonly stock: StockItem[] = this.data.stock;

  protected searchTerm = '';
  protected selectedBranch = '';
  protected selectedLocation = '';
  protected selectedCategory = '';
  protected currentPage = 1;
  protected sortField: SortField = 'sku';
  protected sortDirection: 'asc' | 'desc' = 'asc';
  protected searchSuggestions: string[] = [];
  protected dialogOpen = false;
  protected dialogTitle = '';
  protected dialogDescription = '';
  protected dialogConfirmLabel = 'Save';
  protected selectedItem: StockItem | null = null;

  protected get locations(): string[] {
    return Array.from(new Set(this.stock.map((item) => item.location)));
  }

  protected get branchOptions(): SelectOption[] {
    const branches = Array.from(new Set(this.stock.map((item) => item.branch))).sort();
    return [{ label: 'All Branches', value: '' }, ...branches.map((branch) => ({ label: branch, value: branch }))];
  }

  protected get locationOptions(): string[] {
    return this.locations;
  }

  protected get categories(): string[] {
    return Array.from(new Set(this.stock.map((item) => item.category)));
  }

  protected get categoryOptions(): string[] {
    return this.categories;
  }

  protected get filteredStock(): StockItem[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.stock
      .filter((item) => !this.selectedBranch || item.branch === this.selectedBranch)
      .filter((item) => !this.selectedLocation || item.location === this.selectedLocation)
      .filter((item) => !this.selectedCategory || item.category === this.selectedCategory)
      .filter((item) => {
        if (!query) {
          return true;
        }
        return [item.sku, item.item, item.category, item.location, item.status].some((value) =>
          value.toLowerCase().includes(query)
        );
      })
      .sort((first, second) => this.compareStock(first, second));
  }

  protected get pagedStock(): StockItem[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredStock.slice(start, start + this.pageSize);
  }

  protected get hasActiveControls(): boolean {
    return Boolean(
        this.searchTerm ||
        this.selectedBranch ||
        this.selectedLocation ||
        this.selectedCategory ||
        this.sortField !== 'sku' ||
        this.sortDirection !== 'asc'
    );
  }

  protected updateSearch(value: string): void {
    this.searchTerm = value ?? '';
    this.currentPage = 1;
  }

  protected updateBranch(value: string): void {
    this.selectedBranch = value;
    this.currentPage = 1;
  }

  protected completeSearch(event: { query: string }): void {
    const query = event.query.toLowerCase();
    this.searchSuggestions = Array.from(
      new Set(
        this.stock.flatMap((item) => [
          item.sku,
          item.item,
          item.category,
          item.location,
          item.status,
          item.lastMovement
        ])
      )
    )
      .filter((value) => value.toLowerCase().includes(query))
      .slice(0, 8);
  }

  protected updateLocation(value: string): void {
    this.selectedLocation = value;
    this.currentPage = 1;
  }

  protected updateCategory(value: string): void {
    this.selectedCategory = value;
    this.currentPage = 1;
  }

  protected clearFilters(): void {
    this.searchTerm = '';
    this.selectedBranch = '';
    this.selectedLocation = '';
    this.selectedCategory = '';
    this.sortField = 'sku';
    this.sortDirection = 'asc';
    this.currentPage = 1;
  }

  protected sortBy(field: SortField): void {
    if (this.sortField === field) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortField = field;
      this.sortDirection = 'asc';
    }
  }

  protected openCreateDialog(): void {
    this.selectedItem = null;
    this.dialogTitle = 'Adjust stock';
    this.dialogDescription = 'Mock frontend form for stock adjustment.';
    this.dialogConfirmLabel = 'Save';
    this.dialogOpen = true;
  }

  protected openRowDialog(action: StockAction, item: StockItem): void {
    this.selectedItem = item;
    this.dialogTitle = `${action} ${item.sku}`;
    this.dialogDescription = 'Mock inventory action. Static table data will not be changed.';
    this.dialogConfirmLabel = action === 'Delete' ? 'Delete' : 'Save';
    this.dialogOpen = true;
  }

  protected closeDialog(): void {
    this.dialogOpen = false;
  }

  protected formatNumber(value: number): string {
    return new Intl.NumberFormat('en-US').format(value);
  }

  protected formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }

  private compareStock(first: StockItem, second: StockItem): number {
    const firstValue = first[this.sortField];
    const secondValue = second[this.sortField];
    const result =
      typeof firstValue === 'number' && typeof secondValue === 'number'
        ? firstValue - secondValue
        : String(firstValue).localeCompare(String(secondValue));
    return this.sortDirection === 'asc' ? result : -result;
  }
}
