import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Paginator, PaginatorState } from 'primeng/paginator';

@Component({
  selector: 'app-pagination',
  imports: [Paginator],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss'
})
export class Pagination {
  @Input() page = 1;
  @Input() pageSize = 5;
  @Input() totalItems = 0;
  @Input() label = 'records';

  @Output() pageChange = new EventEmitter<number>();

  protected get totalPages(): number {
    return Math.max(1, Math.ceil(this.totalItems / this.pageSize));
  }

  protected get startItem(): number {
    return this.totalItems === 0 ? 0 : (this.page - 1) * this.pageSize + 1;
  }

  protected get endItem(): number {
    return Math.min(this.page * this.pageSize, this.totalItems);
  }

  protected get pages(): number[] {
    return Array.from({ length: this.totalPages }, (_, index) => index + 1);
  }

  protected get first(): number {
    return (this.page - 1) * this.pageSize;
  }

  protected onPrimePageChange(event: PaginatorState): void {
    this.goToPage((event.page ?? 0) + 1);
  }

  protected goToPage(page: number): void {
    const nextPage = Math.min(Math.max(page, 1), this.totalPages);
    if (nextPage !== this.page) {
      this.pageChange.emit(nextPage);
    }
  }
}
