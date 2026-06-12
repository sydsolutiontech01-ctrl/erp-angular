export interface PageRequest {
  page: number;
  pageSize: number;
  search?: string;
  sort?: string;
}

export interface PageResponse<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
}

export interface ApiError {
  message: string;
  status?: number;
  traceId?: string;
}

export interface CreateStockAdjustmentRequest {
  sku: string;
  branchId: string;
  warehouseId: string;
  quantity: number;
  reason: string;
}
