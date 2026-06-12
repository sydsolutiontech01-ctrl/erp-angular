export type BranchStatus = 'Online' | 'Syncing' | 'Offline';
export type StockStatus = 'In Stock' | 'Low Stock' | 'Critical';
export type TransferStatus = 'Draft' | 'Pending' | 'Completed' | 'Cancelled';
export type PurchaseOrderStatus = 'Draft' | 'Needs approval' | 'Sent' | 'Receiving' | 'Received';
export type SaleStatus = 'Draft' | 'Paid' | 'Ready to ship' | 'Awaiting payment' | 'Picking' | 'Voided' | 'Returned';
export type UserRole = 'Admin' | 'Branch Manager' | 'Cashier' | 'Inventory Staff' | 'Finance';

export interface Branch {
  id: string;
  name: string;
  type: 'Main' | 'Branch' | 'Warehouse';
  status: BranchStatus;
  lastSync: string;
  pendingSync: number;
}

export interface Warehouse {
  id: string;
  name: string;
  branchId: string;
  manager: string;
  stockValue: number;
  lowStockSkus: number;
  status: 'Active' | 'Maintenance';
}

export interface Product {
  sku: string;
  name: string;
  category: string;
  unitCost: number;
  reorderPoint: number;
}

export interface StockItem {
  sku: string;
  item: string;
  branch: string;
  category: string;
  warehouse: string;
  location: string;
  qty: number;
  reorderPoint: number;
  unitCost: number;
  status: StockStatus;
  lastMovement: string;
}

export interface Supplier {
  id: string;
  name: string;
  category: string;
  contact: string;
  status: 'Active' | 'Review' | 'Paused';
}

export interface Sale {
  order: string;
  customer: string;
  branch: string;
  cashier: string;
  total: number;
  status: SaleStatus;
  soldAt: string;
}

export interface PurchaseOrder {
  po: string;
  vendor: string;
  branch: string;
  warehouse: string;
  total: number;
  status: PurchaseOrderStatus;
  expectedDate: string;
}

export interface User {
  name: string;
  role: UserRole;
  branch: string;
  status: 'Active' | 'On shift' | 'Remote' | 'Off shift';
}

export interface Role {
  id: string;
  name: UserRole;
  description: string;
  permissions: string[];
}

export interface AuditLog {
  action: string;
  actor: string;
  branch: string;
  target: string;
  time: string;
}

export interface InventoryMovement {
  id: string;
  sku: string;
  item: string;
  branch: string;
  movement: 'Received' | 'Sold' | 'Transferred' | 'Adjusted' | 'Returned';
  quantity: number;
  time: string;
}

export interface StockTransfer {
  id: string;
  sku: string;
  item: string;
  from: string;
  to: string;
  quantity: number;
  status: TransferStatus;
}

export interface SyncDevice {
  id: string;
  device: string;
  branch: string;
  status: BranchStatus;
  lastSync: string;
  pendingRecords: number;
  failedMessage: string;
}

export interface ReportSummary {
  report: string;
  branch: string;
  period: string;
  value: string;
  status: 'Ready' | 'Draft' | 'Export queued';
}
