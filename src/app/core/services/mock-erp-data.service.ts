import { Injectable } from '@angular/core';
import {
  AuditLog,
  Branch,
  InventoryMovement,
  PurchaseOrder,
  ReportSummary,
  Role,
  Sale,
  StockItem,
  StockTransfer,
  Supplier,
  SyncDevice,
  User,
  Warehouse
} from '../models/erp.models';

@Injectable({ providedIn: 'root' })
export class MockErpDataService {
  readonly branches: Branch[] = [
    { id: 'main', name: 'Main Branch', type: 'Main', status: 'Online', lastSync: 'Today, 10:30', pendingSync: 0 },
    { id: 'downtown', name: 'Downtown Branch', type: 'Branch', status: 'Syncing', lastSync: 'Today, 10:12', pendingSync: 18 },
    { id: 'warehouse', name: 'Warehouse Branch', type: 'Warehouse', status: 'Online', lastSync: 'Today, 10:28', pendingSync: 2 }
  ];

  readonly warehouses: Warehouse[] = [
    { id: 'wh-main', name: 'Main Warehouse', branchId: 'main', manager: 'Ari Santos', stockValue: 1285600, lowStockSkus: 4, status: 'Active' },
    { id: 'wh-b', name: 'Warehouse B', branchId: 'warehouse', manager: 'Tala Ramos', stockValue: 412800, lowStockSkus: 6, status: 'Active' },
    { id: 'wh-c', name: 'Warehouse C', branchId: 'warehouse', manager: 'Iris Lim', stockValue: 268400, lowStockSkus: 1, status: 'Maintenance' }
  ];

  readonly stock: StockItem[] = [
    { sku: 'RAW-AL-22', item: 'Aluminum Sheet 2.2mm', branch: 'Main Branch', category: 'Raw Materials', warehouse: 'Main Warehouse', location: 'WH-A1', qty: 4200, reorderPoint: 1200, unitCost: 18.5, status: 'In Stock', lastMovement: 'Received 420 units' },
    { sku: 'PKG-BX-09', item: 'Shipping Carton Medium', branch: 'Downtown Branch', category: 'Packaging', warehouse: 'Warehouse B', location: 'WH-B3', qty: 1140, reorderPoint: 600, unitCost: 1.2, status: 'In Stock', lastMovement: 'Issued 80 units' },
    { sku: 'FG-PNL-14', item: 'Finished Panel Assembly', branch: 'Warehouse Branch', category: 'Finished Goods', warehouse: 'Warehouse C', location: 'WH-C2', qty: 86, reorderPoint: 120, unitCost: 74, status: 'Low Stock', lastMovement: 'Transferred 24 units' },
    { sku: 'RAW-ST-08', item: 'Steel Bracket 8mm', branch: 'Main Branch', category: 'Raw Materials', warehouse: 'Main Warehouse', location: 'WH-A1', qty: 540, reorderPoint: 900, unitCost: 4.8, status: 'Critical', lastMovement: 'Cycle count adjustment' },
    { sku: 'PKG-LBL-31', item: 'Thermal Shipping Label', branch: 'Downtown Branch', category: 'Packaging', warehouse: 'Warehouse B', location: 'WH-B3', qty: 9200, reorderPoint: 2500, unitCost: 0.08, status: 'In Stock', lastMovement: 'Received 3,000 units' },
    { sku: 'FG-KIT-02', item: 'Installation Hardware Kit', branch: 'Warehouse Branch', category: 'Finished Goods', warehouse: 'Warehouse C', location: 'WH-C2', qty: 214, reorderPoint: 180, unitCost: 12.75, status: 'In Stock', lastMovement: 'Issued 36 units' },
    { sku: 'MRO-GLV-10', item: 'Nitrile Safety Gloves', branch: 'Warehouse Branch', category: 'MRO Supplies', warehouse: 'Warehouse B', location: 'WH-D4', qty: 310, reorderPoint: 500, unitCost: 6.4, status: 'Low Stock', lastMovement: 'Issued 12 boxes' },
    { sku: 'RAW-CU-16', item: 'Copper Wire 16 AWG', branch: 'Main Branch', category: 'Raw Materials', warehouse: 'Main Warehouse', location: 'WH-A1', qty: 760, reorderPoint: 700, unitCost: 28.9, status: 'In Stock', lastMovement: 'Received 180 spools' }
  ];

  readonly suppliers: Supplier[] = [
    { id: 'sup-apex', name: 'Apex Metals', category: 'Raw Materials', contact: 'procurement@apex.local', status: 'Active' },
    { id: 'sup-key', name: 'Keystone Packaging', category: 'Packaging', contact: 'orders@keystone.local', status: 'Active' },
    { id: 'sup-prime', name: 'Prime Tools', category: 'MRO Supplies', contact: 'sales@prime.local', status: 'Review' }
  ];

  readonly sales: Sale[] = [
    { order: 'SO-1048', customer: 'Northstar Retail', branch: 'Main Branch', cashier: 'Leo Reyes', total: 18420, status: 'Ready to ship', soldAt: 'Today, 09:12' },
    { order: 'SO-1049', customer: 'Metro Industrial', branch: 'Downtown Branch', cashier: 'Mina Cruz', total: 7850, status: 'Awaiting payment', soldAt: 'Today, 09:44' },
    { order: 'SO-1050', customer: 'Brightline Supply', branch: 'Warehouse Branch', cashier: 'Sam Navarro', total: 24100, status: 'Picking', soldAt: 'Today, 10:03' },
    { order: 'SO-1051', customer: 'Atlas Hardware', branch: 'Main Branch', cashier: 'Leo Reyes', total: 11340, status: 'Paid', soldAt: 'Today, 10:21' }
  ];

  readonly purchaseOrders: PurchaseOrder[] = [
    { po: 'PO-7781', vendor: 'Apex Metals', branch: 'Main Branch', warehouse: 'Main Warehouse', total: 31600, status: 'Needs approval', expectedDate: 'Jun 14, 2026' },
    { po: 'PO-7782', vendor: 'Keystone Packaging', branch: 'Downtown Branch', warehouse: 'Warehouse B', total: 6240, status: 'Sent', expectedDate: 'Jun 16, 2026' },
    { po: 'PO-7783', vendor: 'Prime Tools', branch: 'Warehouse Branch', warehouse: 'Warehouse C', total: 12880, status: 'Receiving', expectedDate: 'Jun 12, 2026' },
    { po: 'PO-7784', vendor: 'Northline Freight', branch: 'Main Branch', warehouse: 'Main Warehouse', total: 4950, status: 'Draft', expectedDate: 'Jun 18, 2026' }
  ];

  readonly users: User[] = [
    { name: 'Ari Santos', role: 'Admin', branch: 'Main Branch', status: 'Active' },
    { name: 'Mina Cruz', role: 'Branch Manager', branch: 'Downtown Branch', status: 'Active' },
    { name: 'Leo Reyes', role: 'Cashier', branch: 'Main Branch', status: 'On shift' },
    { name: 'Tala Ramos', role: 'Inventory Staff', branch: 'Warehouse Branch', status: 'On shift' },
    { name: 'Paolo Reyes', role: 'Finance', branch: 'Main Branch', status: 'Remote' }
  ];

  readonly roles: Role[] = [
    { id: 'admin', name: 'Admin', description: 'System Administrator', permissions: ['all'] },
    { id: 'manager', name: 'Branch Manager', description: 'Manage branch operations', permissions: ['sales', 'inventory', 'reports'] },
    { id: 'cashier', name: 'Cashier', description: 'Process sales and returns', permissions: ['sales'] },
    { id: 'inventory', name: 'Inventory Staff', description: 'Manage inventory and stock', permissions: ['inventory', 'warehouses'] },
    { id: 'finance', name: 'Finance', description: 'Manage finance and reports', permissions: ['finance', 'reports'] }
  ];

  readonly auditLogs: AuditLog[] = [
    { action: 'Updated permissions', actor: 'Ari Santos', branch: 'Main Branch', target: 'Cashier', time: 'Today, 09:24' },
    { action: 'Received purchase order', actor: 'Tala Ramos', branch: 'Warehouse Branch', target: 'PO-7783', time: 'Today, 09:48' },
    { action: 'Voided POS sale', actor: 'Mina Cruz', branch: 'Downtown Branch', target: 'SO-1049', time: 'Yesterday, 16:10' }
  ];

  readonly movements: InventoryMovement[] = [
    { id: 'MOV-1001', sku: 'RAW-AL-22', item: 'Aluminum Sheet 2.2mm', branch: 'Main Branch', movement: 'Received', quantity: 420, time: 'Today, 08:40' },
    { id: 'MOV-1002', sku: 'PKG-BX-09', item: 'Shipping Carton Medium', branch: 'Downtown Branch', movement: 'Sold', quantity: -80, time: 'Today, 09:05' },
    { id: 'MOV-1003', sku: 'FG-PNL-14', item: 'Finished Panel Assembly', branch: 'Warehouse Branch', movement: 'Transferred', quantity: -24, time: 'Today, 09:31' },
    { id: 'MOV-1004', sku: 'RAW-ST-08', item: 'Steel Bracket 8mm', branch: 'Main Branch', movement: 'Adjusted', quantity: -18, time: 'Today, 10:01' }
  ];

  readonly transfers: StockTransfer[] = [
    { id: 'TR-2101', sku: 'FG-PNL-14', item: 'Finished Panel Assembly', from: 'Warehouse C', to: 'Main Warehouse', quantity: 24, status: 'Completed' },
    { id: 'TR-2102', sku: 'MRO-GLV-10', item: 'Nitrile Safety Gloves', from: 'Warehouse B', to: 'Downtown Branch', quantity: 40, status: 'Pending' },
    { id: 'TR-2103', sku: 'RAW-CU-16', item: 'Copper Wire 16 AWG', from: 'Main Warehouse', to: 'Warehouse C', quantity: 60, status: 'Draft' }
  ];

  readonly syncDevices: SyncDevice[] = [
    { id: 'POS-MAIN-01', device: 'POS Android Main Branch', branch: 'Main Branch', status: 'Online', lastSync: 'Today, 10:30', pendingRecords: 0, failedMessage: '' },
    { id: 'POS-DTN-02', device: 'POS Android Branch B', branch: 'Downtown Branch', status: 'Syncing', lastSync: 'Today, 10:12', pendingRecords: 18, failedMessage: 'Retrying inventory movement upload' },
    { id: 'POS-WH-03', device: 'POS Android Branch C', branch: 'Warehouse Branch', status: 'Online', lastSync: 'Today, 10:28', pendingRecords: 2, failedMessage: '' }
  ];

  readonly reports: ReportSummary[] = [
    { report: 'Sales Summary', branch: 'Main Branch', period: 'Q2 2026', value: '$482,000', status: 'Ready' },
    { report: 'Inventory Valuation', branch: 'Warehouse Branch', period: 'Q2 2026', value: '$1,966,800', status: 'Ready' },
    { report: 'Purchase Commitments', branch: 'Downtown Branch', period: 'June 2026', value: '$56,720', status: 'Export queued' },
    { report: 'Finance Snapshot', branch: 'Main Branch', period: 'Q2 2026', value: '$734,250 cash', status: 'Draft' }
  ];
}
