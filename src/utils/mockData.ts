import type { Employee, Product, Invoice, Customer, Vendor, PurchaseOrder, PurchaseRequest, PurchasePayment, Expense, Revenue, JournalEntry, GeneralLedgerEntry, ChartOfAccount, AccountsPayable, AccountsReceivable, Budget, TaxRecord, Project, Meeting, Workflow, Lead, FollowUp, Activity, Opportunity, Deal, Department, Role, Attendance, Payroll, HRRole, Category, Supplier, Warehouse, StockMovement, StockTransfer, StockAdjustment, StockLevel, SalesOrder, Quotation, Payment, Return, User } from '../types';

// Mock Employees
export const mockEmployees: Employee[] = [
  { id: '1', employeeId: 'EMP-001', name: 'John Doe', email: 'john@example.com', phone: '+1-555-0101', department: 'Sales', position: 'Sales Manager', salary: 75000, hireDate: '2023-01-15', status: 'active' },
  { id: '2', employeeId: 'EMP-002', name: 'Jane Smith', email: 'jane@example.com', phone: '+1-555-0102', department: 'HR', position: 'HR Manager', salary: 70000, hireDate: '2022-06-20', status: 'active' },
  { id: '3', employeeId: 'EMP-003', name: 'Bob Johnson', email: 'bob@example.com', phone: '+1-555-0103', department: 'IT', position: 'Developer', salary: 85000, hireDate: '2023-03-10', status: 'active' },
  { id: '4', employeeId: 'EMP-004', name: 'Alice Williams', email: 'alice@example.com', phone: '+1-555-0104', department: 'Finance', position: 'Accountant', salary: 65000, hireDate: '2022-11-05', status: 'active' },
  { id: '5', employeeId: 'EMP-005', name: 'Charlie Brown', email: 'charlie@example.com', phone: '+1-555-0105', department: 'Operations', position: 'Operations Manager', salary: 80000, hireDate: '2023-05-12', status: 'active' },
];

// Mock Categories
export const mockCategories: Category[] = [
  { id: '1', name: 'Electronics', code: 'ELC', description: 'Electronic devices and components', productCount: 15, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '2', name: 'Accessories', code: 'ACC', description: 'Computer and device accessories', productCount: 25, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '3', name: 'Office Supplies', code: 'OFS', description: 'Office equipment and supplies', productCount: 30, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '4', name: 'Furniture', code: 'FUR', description: 'Office furniture and seating', productCount: 12, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '5', name: 'Software', code: 'SFT', description: 'Software licenses and subscriptions', productCount: 8, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
];

// Mock Suppliers
export const mockSuppliers: Supplier[] = [
  { id: '1', name: 'Tech Supplies Inc', code: 'TSI-001', email: 'orders@techsupplies.com', phone: '+1-555-0201', address: '123 Tech St', city: 'San Francisco', state: 'CA', zipCode: '94102', country: 'USA', taxId: 'TAX-123456', contactPerson: 'John Smith', paymentTerms: 'Net 30', creditLimit: 50000, totalOrders: 45, totalSpent: 125000, status: 'active', rating: 4.5, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '2', name: 'Peripheral Co', code: 'PER-001', email: 'sales@peripheral.com', phone: '+1-555-0202', address: '456 Peripheral Ave', city: 'Los Angeles', state: 'CA', zipCode: '90001', country: 'USA', taxId: 'TAX-234567', contactPerson: 'Jane Doe', paymentTerms: 'Net 15', creditLimit: 30000, totalOrders: 28, totalSpent: 45000, status: 'active', rating: 4.2, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '3', name: 'Display Tech', code: 'DST-001', email: 'info@displaytech.com', phone: '+1-555-0203', address: '789 Display Blvd', city: 'Seattle', state: 'WA', zipCode: '98101', country: 'USA', taxId: 'TAX-345678', contactPerson: 'Bob Johnson', paymentTerms: 'Net 30', creditLimit: 40000, totalOrders: 15, totalSpent: 35000, status: 'active', rating: 4.8, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '4', name: 'Office Solutions', code: 'OFS-001', email: 'contact@officesolutions.com', phone: '+1-555-0204', address: '321 Office Way', city: 'Chicago', state: 'IL', zipCode: '60601', country: 'USA', taxId: 'TAX-456789', contactPerson: 'Alice Williams', paymentTerms: 'Net 30', creditLimit: 60000, totalOrders: 35, totalSpent: 85000, status: 'active', rating: 4.6, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
];

// Mock Warehouses
export const mockWarehouses: Warehouse[] = [
  { id: '1', name: 'Main Warehouse', code: 'WH-001', address: '100 Warehouse St', city: 'San Francisco', state: 'CA', zipCode: '94102', country: 'USA', manager: 'John Manager', managerId: '1', capacity: 10000, currentStock: 7500, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '2', name: 'East Coast Distribution', code: 'WH-002', address: '200 Distribution Ave', city: 'New York', state: 'NY', zipCode: '10001', country: 'USA', manager: 'Jane Manager', managerId: '2', capacity: 8000, currentStock: 5200, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '3', name: 'West Coast Hub', code: 'WH-003', address: '300 Hub Blvd', city: 'Los Angeles', state: 'CA', zipCode: '90001', country: 'USA', manager: 'Bob Manager', managerId: '3', capacity: 6000, currentStock: 3800, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
];

// Mock Products
export const mockProducts: Product[] = [
  { id: '1', name: 'Laptop Pro 15', description: 'High-performance laptop with 15" display', category: 'Electronics', categoryId: '1', sku: 'ELC-LP-001', barcode: '1234567890123', price: 1299, cost: 950, stock: 45, minStock: 20, maxStock: 100, supplier: 'Tech Supplies Inc', supplierId: '1', status: 'in_stock', unit: 'piece', weight: 2.5, dimensions: { length: 35, width: 24, height: 2 }, location: 'A-01-05', warehouseId: '1', reorderPoint: 20, reorderQuantity: 50, taxRate: 10, brand: 'TechBrand', model: 'LP-15-Pro', warrantyPeriod: 24, trackSerial: true, createdAt: '2024-01-01', updatedAt: '2024-01-15' },
  { id: '2', name: 'Wireless Mouse', description: 'Ergonomic wireless mouse with precision tracking', category: 'Accessories', categoryId: '2', sku: 'ACC-WM-002', barcode: '1234567890124', price: 29.99, cost: 15, stock: 150, minStock: 50, maxStock: 300, supplier: 'Tech Supplies Inc', supplierId: '1', status: 'in_stock', unit: 'piece', weight: 0.1, dimensions: { length: 10, width: 6, height: 4 }, location: 'B-02-10', warehouseId: '1', reorderPoint: 50, reorderQuantity: 100, taxRate: 10, brand: 'MouseTech', model: 'WM-2024', warrantyPeriod: 12, createdAt: '2024-01-01', updatedAt: '2024-01-10' },
  { id: '3', name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard with Cherry MX switches', category: 'Accessories', categoryId: '2', sku: 'ACC-MK-003', barcode: '1234567890125', price: 89.99, cost: 55, stock: 12, minStock: 15, maxStock: 50, supplier: 'Peripheral Co', supplierId: '2', status: 'low_stock', unit: 'piece', weight: 1.2, dimensions: { length: 45, width: 15, height: 3 }, location: 'B-02-15', warehouseId: '1', reorderPoint: 15, reorderQuantity: 30, taxRate: 10, brand: 'KeyTech', model: 'MK-RGB', warrantyPeriod: 18, createdAt: '2024-01-01', updatedAt: '2024-01-20' },
  { id: '4', name: 'Monitor 27"', description: '4K UHD 27-inch professional monitor', category: 'Electronics', categoryId: '1', sku: 'ELC-MN-004', barcode: '1234567890126', price: 349.99, cost: 250, stock: 8, minStock: 10, maxStock: 30, supplier: 'Display Tech', supplierId: '3', status: 'low_stock', unit: 'piece', weight: 5.5, dimensions: { length: 62, width: 36, height: 5 }, location: 'A-01-10', warehouseId: '1', reorderPoint: 10, reorderQuantity: 20, taxRate: 10, brand: 'DisplayPro', model: 'MN-27-4K', warrantyPeriod: 36, trackSerial: true, createdAt: '2024-01-01', updatedAt: '2024-01-18' },
  { id: '5', name: 'USB-C Hub', description: 'Multi-port USB-C hub with HDMI and Ethernet', category: 'Accessories', categoryId: '2', sku: 'ACC-UB-005', barcode: '1234567890127', price: 49.99, cost: 25, stock: 200, minStock: 30, maxStock: 400, supplier: 'Tech Supplies Inc', supplierId: '1', status: 'in_stock', unit: 'piece', weight: 0.2, dimensions: { length: 12, width: 8, height: 2 }, location: 'B-02-20', warehouseId: '1', reorderPoint: 30, reorderQuantity: 100, taxRate: 10, brand: 'HubTech', model: 'UB-C-Multi', warrantyPeriod: 12, createdAt: '2024-01-01', updatedAt: '2024-01-12' },
  { id: '6', name: 'Office Chair Ergonomic', description: 'Ergonomic office chair with lumbar support', category: 'Furniture', categoryId: '4', sku: 'FUR-OC-001', barcode: '1234567890128', price: 299.99, cost: 180, stock: 25, minStock: 10, maxStock: 50, supplier: 'Office Solutions', supplierId: '4', status: 'in_stock', unit: 'piece', weight: 15, dimensions: { length: 60, width: 60, height: 120 }, location: 'C-03-05', warehouseId: '1', reorderPoint: 10, reorderQuantity: 20, taxRate: 10, brand: 'ComfortSeat', model: 'OC-Ergo-2024', warrantyPeriod: 60, createdAt: '2024-01-01', updatedAt: '2024-01-14' },
  { id: '7', name: 'Standing Desk', description: 'Adjustable height standing desk 48x24', category: 'Furniture', categoryId: '4', sku: 'FUR-SD-001', barcode: '1234567890129', price: 499.99, cost: 320, stock: 15, minStock: 5, maxStock: 25, supplier: 'Office Solutions', supplierId: '4', status: 'in_stock', unit: 'piece', weight: 35, dimensions: { length: 122, width: 61, height: 75 }, location: 'C-03-10', warehouseId: '1', reorderPoint: 5, reorderQuantity: 10, taxRate: 10, brand: 'DeskPro', model: 'SD-48-24', warrantyPeriod: 60, createdAt: '2024-01-01', updatedAt: '2024-01-16' },
  { id: '8', name: 'Printer Paper A4', description: 'Premium A4 printer paper 500 sheets', category: 'Office Supplies', categoryId: '3', sku: 'OFS-PP-001', barcode: '1234567890130', price: 8.99, cost: 4, stock: 500, minStock: 100, maxStock: 1000, supplier: 'Office Solutions', supplierId: '4', status: 'in_stock', unit: 'pack', weight: 2.5, dimensions: { length: 30, width: 21, height: 5 }, location: 'D-04-01', warehouseId: '1', reorderPoint: 100, reorderQuantity: 200, taxRate: 10, brand: 'PaperPro', model: 'PP-A4-500', createdAt: '2024-01-01', updatedAt: '2024-01-11' },
];

// Mock Stock Movements
export const mockStockMovements: StockMovement[] = [
  { id: '1', productId: '1', productName: 'Laptop Pro 15', productSku: 'ELC-LP-001', movementType: 'in', quantity: 50, previousStock: 0, newStock: 50, warehouseId: '1', warehouseName: 'Main Warehouse', reference: 'PO-2024-001', referenceType: 'purchase_order', reason: 'Initial stock', createdBy: 'admin', createdAt: '2024-01-01T10:00:00Z' },
  { id: '2', productId: '1', productName: 'Laptop Pro 15', productSku: 'ELC-LP-001', movementType: 'out', quantity: 5, previousStock: 50, newStock: 45, warehouseId: '1', warehouseName: 'Main Warehouse', reference: 'SO-2024-001', referenceType: 'sales_order', reason: 'Sale', createdBy: 'admin', createdAt: '2024-01-15T14:30:00Z' },
  { id: '3', productId: '3', productName: 'Mechanical Keyboard', productSku: 'ACC-MK-003', movementType: 'in', quantity: 30, previousStock: 0, newStock: 30, warehouseId: '1', warehouseName: 'Main Warehouse', reference: 'PO-2024-002', referenceType: 'purchase_order', reason: 'Restock', createdBy: 'admin', createdAt: '2024-01-05T09:00:00Z' },
  { id: '4', productId: '3', productName: 'Mechanical Keyboard', productSku: 'ACC-MK-003', movementType: 'out', quantity: 18, previousStock: 30, newStock: 12, warehouseId: '1', warehouseName: 'Main Warehouse', reference: 'SO-2024-002', referenceType: 'sales_order', reason: 'Sale', createdBy: 'admin', createdAt: '2024-01-20T16:00:00Z' },
];

// Mock Stock Transfers
export const mockStockTransfers: StockTransfer[] = [
  { id: '1', transferNumber: 'TRF-2024-001', productId: '2', productName: 'Wireless Mouse', productSku: 'ACC-WM-002', quantity: 50, fromWarehouseId: '1', fromWarehouseName: 'Main Warehouse', toWarehouseId: '2', toWarehouseName: 'East Coast Distribution', status: 'completed', requestedBy: 'admin', approvedBy: 'manager', approvedAt: '2024-01-10T10:00:00Z', shippedAt: '2024-01-10T14:00:00Z', receivedAt: '2024-01-12T09:00:00Z', createdAt: '2024-01-10T09:00:00Z', updatedAt: '2024-01-12T09:00:00Z' },
  { id: '2', transferNumber: 'TRF-2024-002', productId: '5', productName: 'USB-C Hub', productSku: 'ACC-UB-005', quantity: 30, fromWarehouseId: '1', fromWarehouseName: 'Main Warehouse', toWarehouseId: '3', toWarehouseName: 'West Coast Hub', status: 'in_transit', requestedBy: 'admin', approvedBy: 'manager', approvedAt: '2024-01-18T10:00:00Z', shippedAt: '2024-01-18T15:00:00Z', createdAt: '2024-01-18T09:00:00Z', updatedAt: '2024-01-18T15:00:00Z' },
];

// Mock Stock Adjustments
export const mockStockAdjustments: StockAdjustment[] = [
  { id: '1', adjustmentNumber: 'ADJ-2024-001', productId: '4', productName: 'Monitor 27"', productSku: 'ELC-MN-004', warehouseId: '1', warehouseName: 'Main Warehouse', adjustmentType: 'decrease', quantity: 2, previousStock: 10, newStock: 8, reason: 'Damaged during handling', notes: 'Two units damaged, removed from inventory', createdBy: 'admin', approvedBy: 'manager', approvedAt: '2024-01-18T11:00:00Z', status: 'approved', createdAt: '2024-01-18T10:00:00Z', updatedAt: '2024-01-18T11:00:00Z' },
  { id: '2', adjustmentNumber: 'ADJ-2024-002', productId: '6', productName: 'Office Chair Ergonomic', productSku: 'FUR-OC-001', warehouseId: '1', warehouseName: 'Main Warehouse', adjustmentType: 'increase', quantity: 5, previousStock: 20, newStock: 25, reason: 'Found in storage', notes: 'Found 5 units in storage area', createdBy: 'admin', approvedBy: 'manager', approvedAt: '2024-01-14T14:00:00Z', status: 'approved', createdAt: '2024-01-14T13:00:00Z', updatedAt: '2024-01-14T14:00:00Z' },
];

// Mock Stock Levels
export const mockStockLevels: StockLevel[] = [
  { id: '1', productId: '1', productName: 'Laptop Pro 15', productSku: 'ELC-LP-001', warehouseId: '1', warehouseName: 'Main Warehouse', quantity: 45, reservedQuantity: 2, availableQuantity: 43, minStock: 20, maxStock: 100, reorderPoint: 20, lastUpdated: '2024-01-15T14:30:00Z' },
  { id: '2', productId: '2', productName: 'Wireless Mouse', productSku: 'ACC-WM-002', warehouseId: '1', warehouseName: 'Main Warehouse', quantity: 100, reservedQuantity: 5, availableQuantity: 95, minStock: 50, maxStock: 300, reorderPoint: 50, lastUpdated: '2024-01-10T14:00:00Z' },
  { id: '3', productId: '2', productName: 'Wireless Mouse', productSku: 'ACC-WM-002', warehouseId: '2', warehouseName: 'East Coast Distribution', quantity: 50, reservedQuantity: 0, availableQuantity: 50, minStock: 30, maxStock: 150, reorderPoint: 30, lastUpdated: '2024-01-12T09:00:00Z' },
];

// Mock Invoices
export const mockInvoices: Invoice[] = [
  { id: '1', invoiceNumber: 'INV-2024-001', customer: 'Acme Corp', customerId: '1', date: '2024-01-15', dueDate: '2024-02-15', amount: 12500, tax: 1250, discount: 500, total: 13250, status: 'paid', paymentMethod: 'bank_transfer', paymentDate: '2024-01-20', items: [{ id: '1', product: 'Laptop Pro 15', productId: '1', sku: 'ELC-LP-001', description: 'High-performance laptop', quantity: 5, unitPrice: 2500, discount: 0, tax: 250, total: 12500 }], shippingAddress: '123 Main St, San Francisco, CA 94102', billingAddress: '123 Main St, San Francisco, CA 94102', terms: 'Net 30', notes: 'Priority customer', createdBy: 'admin' },
  { id: '2', invoiceNumber: 'INV-2024-002', customer: 'Tech Solutions', customerId: '2', date: '2024-01-20', dueDate: '2024-02-20', amount: 8500, tax: 850, discount: 0, total: 9350, status: 'sent', items: [{ id: '2', product: 'Wireless Mouse', productId: '2', sku: 'ACC-WM-002', description: 'Ergonomic wireless mouse', quantity: 100, unitPrice: 29.99, discount: 0, tax: 3, total: 2999 }, { id: '3', product: 'USB-C Hub', productId: '5', sku: 'ACC-UB-005', description: 'Multi-port USB-C hub', quantity: 50, unitPrice: 49.99, discount: 0, tax: 5, total: 2499.5 }], shippingAddress: '456 Tech Ave, Los Angeles, CA 90001', billingAddress: '456 Tech Ave, Los Angeles, CA 90001', terms: 'Net 15', createdBy: 'admin' },
  { id: '3', invoiceNumber: 'INV-2024-003', customer: 'Global Industries', customerId: '3', date: '2024-02-01', dueDate: '2024-03-01', amount: 15200, tax: 1520, discount: 1000, total: 15720, status: 'overdue', items: [{ id: '4', product: 'Monitor 27"', productId: '4', sku: 'ELC-MN-004', description: '4K UHD monitor', quantity: 10, unitPrice: 349.99, discount: 0, tax: 35, total: 3499.9 }], shippingAddress: '789 Global Blvd, New York, NY 10001', billingAddress: '789 Global Blvd, New York, NY 10001', terms: 'Net 30', createdBy: 'admin' },
  { id: '4', invoiceNumber: 'INV-2024-004', customer: 'Startup Inc', customerId: '4', date: '2024-02-10', dueDate: '2024-03-10', amount: 3200, tax: 320, discount: 0, total: 3520, status: 'draft', items: [{ id: '5', product: 'Mechanical Keyboard', productId: '3', sku: 'ACC-MK-003', description: 'RGB mechanical keyboard', quantity: 20, unitPrice: 89.99, discount: 0, tax: 9, total: 1799.8 }], shippingAddress: '321 Startup Way, Seattle, WA 98101', billingAddress: '321 Startup Way, Seattle, WA 98101', createdBy: 'admin' },
];

// Mock Sales Orders
export const mockSalesOrders: SalesOrder[] = [
  { id: '1', orderNumber: 'SO-2024-001', customer: 'Acme Corp', customerId: '1', date: '2024-01-10', expectedDate: '2024-01-25', amount: 15000, tax: 1500, discount: 750, total: 15750, status: 'confirmed', paymentStatus: 'partial', items: [{ id: '1', product: 'Laptop Pro 15', productId: '1', sku: 'ELC-LP-001', description: 'High-performance laptop', quantity: 6, unitPrice: 2500, discount: 0, tax: 250, total: 15000 }], shippingAddress: '123 Main St, San Francisco, CA 94102', shippingMethod: 'Express', shippingCost: 150, notes: 'Rush order', terms: 'Net 30', createdBy: 'admin', createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-01-12T14:00:00Z' },
  { id: '2', orderNumber: 'SO-2024-002', customer: 'Tech Solutions', customerId: '2', date: '2024-01-18', expectedDate: '2024-02-05', amount: 12000, tax: 1200, discount: 0, total: 13200, status: 'processing', paymentStatus: 'unpaid', items: [{ id: '2', product: 'Office Chair Ergonomic', productId: '6', sku: 'FUR-OC-001', description: 'Ergonomic office chair', quantity: 40, unitPrice: 299.99, discount: 0, tax: 30, total: 11999.6 }], shippingAddress: '456 Tech Ave, Los Angeles, CA 90001', shippingMethod: 'Standard', shippingCost: 200, createdBy: 'admin', createdAt: '2024-01-18T09:00:00Z', updatedAt: '2024-01-20T11:00:00Z' },
  { id: '3', orderNumber: 'SO-2024-003', customer: 'Global Industries', customerId: '3', date: '2024-01-25', expectedDate: '2024-02-15', amount: 25000, tax: 2500, discount: 2000, total: 25500, status: 'shipped', paymentStatus: 'paid', items: [{ id: '3', product: 'Standing Desk', productId: '7', sku: 'FUR-SD-001', description: 'Adjustable height standing desk', quantity: 50, unitPrice: 499.99, discount: 0, tax: 50, total: 24999.5 }], shippingAddress: '789 Global Blvd, New York, NY 10001', shippingMethod: 'Freight', shippingCost: 500, createdBy: 'admin', createdAt: '2024-01-25T08:00:00Z', updatedAt: '2024-01-30T16:00:00Z' },
];

// Mock Quotations
export const mockQuotations: Quotation[] = [
  { id: '1', quotationNumber: 'QUO-2024-001', customer: 'Acme Corp', customerId: '1', date: '2024-01-05', validUntil: '2024-02-05', amount: 18000, tax: 1800, discount: 1000, total: 18800, status: 'accepted', items: [{ id: '1', product: 'Laptop Pro 15', productId: '1', sku: 'ELC-LP-001', description: 'High-performance laptop', quantity: 6, unitPrice: 3000, discount: 0, tax: 300, total: 18000 }], notes: 'Bulk order discount applied', terms: 'Net 30', createdBy: 'admin', createdAt: '2024-01-05T10:00:00Z', updatedAt: '2024-01-08T14:00:00Z' },
  { id: '2', quotationNumber: 'QUO-2024-002', customer: 'Tech Solutions', customerId: '2', date: '2024-01-12', validUntil: '2024-02-12', amount: 15000, tax: 1500, discount: 500, total: 16000, status: 'sent', items: [{ id: '2', product: 'Monitor 27"', productId: '4', sku: 'ELC-MN-004', description: '4K UHD monitor', quantity: 30, unitPrice: 349.99, discount: 0, tax: 35, total: 10499.7 }], notes: 'Volume pricing available', terms: 'Net 15', createdBy: 'admin', createdAt: '2024-01-12T09:00:00Z', updatedAt: '2024-01-12T09:00:00Z' },
  { id: '3', quotationNumber: 'QUO-2024-003', customer: 'Startup Inc', customerId: '4', date: '2024-01-20', validUntil: '2024-02-20', amount: 8000, tax: 800, discount: 0, total: 8800, status: 'expired', items: [{ id: '3', product: 'USB-C Hub', productId: '5', sku: 'ACC-UB-005', description: 'Multi-port USB-C hub', quantity: 100, unitPrice: 49.99, discount: 0, tax: 5, total: 4999 }], createdBy: 'admin', createdAt: '2024-01-20T11:00:00Z', updatedAt: '2024-02-21T10:00:00Z' },
];

// Mock Payments
export const mockPayments: Payment[] = [
  { id: '1', paymentNumber: 'PAY-2024-001', invoiceId: '1', invoiceNumber: 'INV-2024-001', customer: 'Acme Corp', customerId: '1', amount: 13250, paymentMethod: 'bank_transfer', paymentDate: '2024-01-20', reference: 'TXN-123456', notes: 'Full payment received', status: 'completed', createdBy: 'admin', createdAt: '2024-01-20T10:00:00Z', updatedAt: '2024-01-20T10:00:00Z' },
  { id: '2', paymentNumber: 'PAY-2024-002', invoiceId: '2', invoiceNumber: 'INV-2024-002', customer: 'Tech Solutions', customerId: '2', amount: 5000, paymentMethod: 'credit_card', paymentDate: '2024-01-25', reference: 'CC-789012', notes: 'Partial payment', status: 'completed', createdBy: 'admin', createdAt: '2024-01-25T14:00:00Z', updatedAt: '2024-01-25T14:00:00Z' },
  { id: '3', paymentNumber: 'PAY-2024-003', invoiceId: '3', invoiceNumber: 'INV-2024-003', customer: 'Global Industries', customerId: '3', amount: 15720, paymentMethod: 'check', paymentDate: '2024-02-05', reference: 'CHK-345678', status: 'pending', createdBy: 'admin', createdAt: '2024-02-05T09:00:00Z', updatedAt: '2024-02-05T09:00:00Z' },
];

// Mock Returns
export const mockReturns: Return[] = [
  { id: '1', returnNumber: 'RET-2024-001', invoiceId: '1', invoiceNumber: 'INV-2024-001', customer: 'Acme Corp', customerId: '1', date: '2024-01-25', reason: 'Defective product', amount: 2500, tax: 250, total: 2750, status: 'approved', items: [{ id: '1', product: 'Laptop Pro 15', productId: '1', sku: 'ELC-LP-001', description: 'High-performance laptop', quantity: 1, unitPrice: 2500, reason: 'Screen defect', total: 2500 }], notes: 'Customer reported screen flickering', approvedBy: 'admin', approvedAt: '2024-01-26T10:00:00Z', createdBy: 'admin', createdAt: '2024-01-25T15:00:00Z', updatedAt: '2024-01-26T10:00:00Z' },
  { id: '2', returnNumber: 'RET-2024-002', invoiceId: '2', invoiceNumber: 'INV-2024-002', customer: 'Tech Solutions', customerId: '2', date: '2024-01-28', reason: 'Wrong item received', amount: 29.99, tax: 3, total: 32.99, status: 'processed', items: [{ id: '2', product: 'Wireless Mouse', productId: '2', sku: 'ACC-WM-002', description: 'Ergonomic wireless mouse', quantity: 1, unitPrice: 29.99, reason: 'Wrong color', total: 29.99 }], notes: 'Customer ordered black, received white', approvedBy: 'admin', approvedAt: '2024-01-28T11:00:00Z', createdBy: 'admin', createdAt: '2024-01-28T09:00:00Z', updatedAt: '2024-01-29T14:00:00Z' },
];

// Mock Customers
export const mockCustomers: Customer[] = [
  { id: '1', name: 'Acme Corp', email: 'contact@acme.com', phone: '+1-555-0101', company: 'Acme Corporation', totalOrders: 25, totalRevenue: 125000, status: 'active', customerType: 'business', createdAt: '2023-01-01', updatedAt: '2024-01-15' },
  { id: '2', name: 'Tech Solutions', email: 'info@techsol.com', phone: '+1-555-0102', company: 'Tech Solutions LLC', totalOrders: 18, totalRevenue: 89000, status: 'active', customerType: 'business', createdAt: '2023-02-01', updatedAt: '2024-01-20' },
  { id: '3', name: 'Global Industries', email: 'sales@global.com', phone: '+1-555-0103', company: 'Global Industries Inc', totalOrders: 32, totalRevenue: 156000, status: 'active', customerType: 'business', createdAt: '2023-01-15', updatedAt: '2024-02-01' },
  { id: '4', name: 'Startup Inc', email: 'hello@startup.com', phone: '+1-555-0104', company: 'Startup Inc', totalOrders: 8, totalRevenue: 15000, status: 'active', customerType: 'business', createdAt: '2023-12-01', updatedAt: '2024-02-10' },
];

// Mock Vendors
export const mockVendors: Vendor[] = [
  { id: '1', name: 'Tech Supplies Inc', email: 'orders@techsupplies.com', phone: '+1-555-0201', address: '123 Tech St, City, State', totalOrders: 45, totalSpent: 125000, status: 'active', createdAt: '2023-01-01', updatedAt: '2024-01-01' },
  { id: '2', name: 'Peripheral Co', email: 'sales@peripheral.com', phone: '+1-555-0202', address: '456 Peripheral Ave, City, State', totalOrders: 28, totalSpent: 45000, status: 'active', createdAt: '2023-01-01', updatedAt: '2024-01-01' },
  { id: '3', name: 'Display Tech', email: 'info@displaytech.com', phone: '+1-555-0203', address: '789 Display Blvd, City, State', totalOrders: 15, totalSpent: 35000, status: 'active', createdAt: '2023-01-01', updatedAt: '2024-01-01' },
];

// Mock Purchase Requests
export const mockPurchaseRequests: PurchaseRequest[] = [
  { id: '1', requestNumber: 'PR-2024-001', requestedBy: 'John Doe', requestedById: '1', department: 'Sales', date: '2024-01-05', requiredDate: '2024-01-20', priority: 'high', reason: 'Urgent need for office supplies', amount: 5000, tax: 500, discount: 0, total: 5500, status: 'approved', items: [{ id: '1', product: 'Printer Paper A4', productId: '8', sku: 'OFS-PP-001', description: 'Premium A4 printer paper 500 sheets', quantity: 100, unitPrice: 8.99, discount: 0, tax: 0.9, total: 989 }], notes: 'Urgent delivery required', shippingAddress: '123 Main St, San Francisco, CA 94102', billingAddress: '123 Main St, San Francisco, CA 94102', approvedBy: 'Admin', approvedById: 'admin', approvedAt: '2024-01-06T10:00:00Z', convertedToOrderId: '1', convertedToOrderNumber: 'PO-2024-001', createdAt: '2024-01-05T09:00:00Z', updatedAt: '2024-01-06T10:00:00Z' },
  { id: '2', requestNumber: 'PR-2024-002', requestedBy: 'Jane Smith', requestedById: '2', department: 'HR', date: '2024-01-08', requiredDate: '2024-01-25', priority: 'medium', reason: 'New employee onboarding supplies', amount: 2500, tax: 250, discount: 0, total: 2750, status: 'pending_approval', items: [{ id: '2', product: 'Office Chair Ergonomic', productId: '6', sku: 'FUR-OC-001', description: 'Ergonomic office chair with lumbar support', quantity: 5, unitPrice: 299.99, discount: 0, tax: 30, total: 1649.95 }], notes: 'Standard delivery acceptable', shippingAddress: '456 HR Ave, San Francisco, CA 94102', billingAddress: '456 HR Ave, San Francisco, CA 94102', createdAt: '2024-01-08T10:00:00Z', updatedAt: '2024-01-08T10:00:00Z' },
  { id: '3', requestNumber: 'PR-2024-003', requestedBy: 'Bob Johnson', requestedById: '3', department: 'IT', date: '2024-01-12', requiredDate: '2024-02-01', priority: 'low', reason: 'IT equipment upgrade', amount: 15000, tax: 1500, discount: 500, total: 16000, status: 'rejected', items: [{ id: '3', product: 'Laptop Pro 15', productId: '1', sku: 'ELC-LP-001', description: 'High-performance laptop with 15" display', quantity: 10, unitPrice: 1299, discount: 0, tax: 129.9, total: 14289 }], notes: 'Budget approval required', shippingAddress: '789 IT Blvd, San Francisco, CA 94102', billingAddress: '789 IT Blvd, San Francisco, CA 94102', rejectedBy: 'Admin', rejectedById: 'admin', rejectedAt: '2024-01-13T14:00:00Z', rejectionReason: 'Budget exceeded', createdAt: '2024-01-12T11:00:00Z', updatedAt: '2024-01-13T14:00:00Z' },
  { id: '4', requestNumber: 'PR-2024-004', requestedBy: 'Alice Williams', requestedById: '4', department: 'Finance', date: '2024-01-15', requiredDate: '2024-01-30', priority: 'medium', reason: 'Accounting software licenses', amount: 8000, tax: 800, discount: 0, total: 8800, status: 'draft', items: [{ id: '4', product: 'USB-C Hub', productId: '5', sku: 'ACC-UB-005', description: 'Multi-port USB-C hub with HDMI and Ethernet', quantity: 50, unitPrice: 49.99, discount: 0, tax: 5, total: 2749.5 }], notes: 'Draft request', shippingAddress: '321 Finance Way, San Francisco, CA 94102', billingAddress: '321 Finance Way, San Francisco, CA 94102', createdAt: '2024-01-15T09:00:00Z', updatedAt: '2024-01-15T09:00:00Z' },
];

// Mock Purchase Payments
export const mockPurchasePayments: PurchasePayment[] = [
  { id: '1', paymentNumber: 'PP-2024-001', purchaseOrderId: '1', purchaseOrderNumber: 'PO-2024-001', vendor: 'Tech Supplies Inc', vendorId: '1', amount: 5500, paymentMethod: 'bank_transfer', paymentDate: '2024-01-18', dueDate: '2024-01-20', reference: 'TXN-2024-001', bankName: 'First National Bank', accountNumber: '****1234', notes: 'Payment for urgent delivery', status: 'completed', createdBy: 'admin', createdAt: '2024-01-18T10:00:00Z', updatedAt: '2024-01-18T10:00:00Z' },
  { id: '2', paymentNumber: 'PP-2024-002', purchaseOrderId: '2', purchaseOrderNumber: 'PO-2024-002', vendor: 'Peripheral Co', vendorId: '2', amount: 9350, paymentMethod: 'check', paymentDate: '2024-02-05', dueDate: '2024-02-10', checkNumber: 'CHK-2024-001', notes: 'Standard payment', status: 'pending', createdBy: 'admin', createdAt: '2024-02-05T09:00:00Z', updatedAt: '2024-02-05T09:00:00Z' },
  { id: '3', paymentNumber: 'PP-2024-003', purchaseOrderId: '3', purchaseOrderNumber: 'PO-2024-003', vendor: 'Display Tech', vendorId: '3', amount: 12200, paymentMethod: 'wire_transfer', paymentDate: '2024-02-15', dueDate: '2024-02-20', reference: 'WIRE-2024-001', bankName: 'Global Bank', accountNumber: '****5678', notes: 'Wire transfer for large order', status: 'pending', createdBy: 'admin', createdAt: '2024-02-15T11:00:00Z', updatedAt: '2024-02-15T11:00:00Z' },
  { id: '4', paymentNumber: 'PP-2024-004', vendor: 'Tech Supplies Inc', vendorId: '1', amount: 2500, paymentMethod: 'credit_card', paymentDate: '2024-02-20', reference: 'CC-2024-001', notes: 'Partial payment for ongoing order', status: 'completed', createdBy: 'admin', createdAt: '2024-02-20T14:00:00Z', updatedAt: '2024-02-20T14:00:00Z' },
];

// Mock Purchase Orders
export const mockPurchaseOrders: PurchaseOrder[] = [
  { id: '1', orderNumber: 'PO-2024-001', requestId: '1', requestNumber: 'PR-2024-001', vendor: 'Tech Supplies Inc', vendorId: '1', date: '2024-01-10', expectedDate: '2024-01-20', amount: 5000, tax: 500, discount: 0, total: 5500, status: 'received', paymentStatus: 'paid', items: [{ id: '1', product: 'Printer Paper A4', productId: '8', sku: 'OFS-PP-001', description: 'Premium A4 printer paper 500 sheets', quantity: 100, unitPrice: 8.99, discount: 0, tax: 0.9, total: 989, receivedQuantity: 100 }], notes: 'Urgent delivery', shippingAddress: '123 Main St, San Francisco, CA 94102', billingAddress: '123 Main St, San Francisco, CA 94102', createdBy: 'admin', approvedBy: 'Admin', approvedById: 'admin', approvedAt: '2024-01-10T10:00:00Z', sentAt: '2024-01-10T11:00:00Z', receivedAt: '2024-01-18T14:00:00Z', createdAt: '2024-01-10T09:00:00Z', updatedAt: '2024-01-18T14:00:00Z' },
  { id: '2', orderNumber: 'PO-2024-002', vendor: 'Peripheral Co', vendorId: '2', date: '2024-01-25', expectedDate: '2024-02-05', amount: 8500, tax: 850, discount: 0, total: 9350, status: 'approved', paymentStatus: 'unpaid', items: [{ id: '2', product: 'Wireless Mouse', productId: '2', sku: 'ACC-WM-002', description: 'Ergonomic wireless mouse with precision tracking', quantity: 200, unitPrice: 29.99, discount: 0, tax: 3, total: 6598, receivedQuantity: 0 }], notes: 'Standard order', shippingAddress: '456 Peripheral Ave, City, State', billingAddress: '456 Peripheral Ave, City, State', createdBy: 'admin', approvedBy: 'Admin', approvedById: 'admin', approvedAt: '2024-01-25T10:00:00Z', createdAt: '2024-01-25T09:00:00Z', updatedAt: '2024-01-25T10:00:00Z' },
  { id: '3', orderNumber: 'PO-2024-003', vendor: 'Display Tech', vendorId: '3', date: '2024-02-05', expectedDate: '2024-02-15', amount: 12000, tax: 1200, discount: 1000, total: 12200, status: 'pending', paymentStatus: 'unpaid', items: [{ id: '3', product: 'Monitor 27"', productId: '4', sku: 'ELC-MN-004', description: '4K UHD 27-inch professional monitor', quantity: 30, unitPrice: 349.99, discount: 0, tax: 35, total: 11549.7, receivedQuantity: 0 }], notes: 'Pending approval', shippingAddress: '789 Display Blvd, City, State', billingAddress: '789 Display Blvd, City, State', createdBy: 'admin', createdAt: '2024-02-05T09:00:00Z', updatedAt: '2024-02-05T09:00:00Z' },
];

// Mock Expenses
export const mockExpenses: Expense[] = [
  { id: '1', expenseNumber: 'EXP-2024-001', category: 'Office Supplies', subCategory: 'Stationery', description: 'Stationery and office materials', amount: 500, tax: 50, discount: 0, total: 550, date: '2024-01-15', dueDate: '2024-01-30', status: 'paid', paymentMethod: 'bank_transfer', paymentDate: '2024-01-15', receipt: 'https://example.com/receipt1.pdf', receiptNumber: 'RCP-001', vendor: 'Office Depot', vendorId: '1', department: 'Administration', departmentId: '1', accountCode: '6001', accountName: 'Office Supplies Expense', costCenter: 'CC-001', budgetCode: 'BG-2024-001', currency: 'USD', exchangeRate: 1, notes: 'Monthly office supplies order', attachments: [], createdBy: 'admin', createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
  { id: '2', expenseNumber: 'EXP-2024-002', category: 'Utilities', subCategory: 'Electricity', description: 'Electricity and water bills', amount: 1200, tax: 120, discount: 0, total: 1320, date: '2024-01-20', dueDate: '2024-02-05', status: 'paid', paymentMethod: 'bank_transfer', paymentDate: '2024-01-20', receipt: 'https://example.com/receipt2.pdf', receiptNumber: 'RCP-002', vendor: 'Utility Company', vendorId: '2', department: 'Operations', departmentId: '2', accountCode: '6002', accountName: 'Utilities Expense', costCenter: 'CC-002', budgetCode: 'BG-2024-002', currency: 'USD', exchangeRate: 1, notes: 'Monthly utilities payment', attachments: [], createdBy: 'admin', createdAt: '2024-01-20T10:00:00Z', updatedAt: '2024-01-20T10:00:00Z' },
  { id: '3', expenseNumber: 'EXP-2024-003', category: 'Marketing', subCategory: 'Digital Marketing', description: 'Digital marketing campaign', amount: 5000, tax: 500, discount: 200, total: 5300, date: '2024-02-01', dueDate: '2024-02-15', status: 'approved', paymentMethod: 'credit_card', paymentDate: '', receipt: '', receiptNumber: '', vendor: 'Marketing Agency', vendorId: '3', department: 'Marketing', departmentId: '3', accountCode: '6003', accountName: 'Marketing Expense', costCenter: 'CC-003', budgetCode: 'BG-2024-003', currency: 'USD', exchangeRate: 1, notes: 'Q1 digital marketing campaign', attachments: [], createdBy: 'admin', createdAt: '2024-02-01T10:00:00Z', updatedAt: '2024-02-01T10:00:00Z' },
  { id: '4', expenseNumber: 'EXP-2024-004', category: 'Travel', subCategory: 'Business Travel', description: 'Business trip expenses', amount: 2500, tax: 250, discount: 0, total: 2750, date: '2024-02-10', dueDate: '2024-02-25', status: 'pending', paymentMethod: 'credit_card', paymentDate: '', receipt: '', receiptNumber: '', vendor: 'Travel Agency', vendorId: '4', department: 'Sales', departmentId: '4', accountCode: '6004', accountName: 'Travel Expense', costCenter: 'CC-004', budgetCode: 'BG-2024-004', currency: 'USD', exchangeRate: 1, notes: 'Sales team business trip', attachments: [], createdBy: 'admin', createdAt: '2024-02-10T10:00:00Z', updatedAt: '2024-02-10T10:00:00Z' },
  { id: '5', expenseNumber: 'EXP-2024-005', category: 'Professional Services', subCategory: 'Legal', description: 'Legal consultation fees', amount: 3000, tax: 300, discount: 0, total: 3300, date: '2024-02-15', dueDate: '2024-03-01', status: 'approved', paymentMethod: 'check', paymentDate: '', receipt: '', receiptNumber: '', vendor: 'Law Firm', vendorId: '5', department: 'Legal', departmentId: '5', accountCode: '6005', accountName: 'Professional Services Expense', costCenter: 'CC-005', budgetCode: 'BG-2024-005', currency: 'USD', exchangeRate: 1, notes: 'Quarterly legal consultation', attachments: [], createdBy: 'admin', createdAt: '2024-02-15T10:00:00Z', updatedAt: '2024-02-15T10:00:00Z' },
];

// Mock Projects
export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Website Redesign',
    description: 'Complete redesign of company website',
    status: 'in_progress',
    progress: 65,
    startDate: '2024-01-01',
    endDate: '2024-03-31',
    priority: 'high',
    manager: 'Bob Johnson',
    team: ['Bob Johnson', 'Alice Williams'],
    tasks: [
      { id: '1', title: 'Design mockups', description: 'Create initial design mockups', status: 'completed', priority: 'high', assignee: 'Bob Johnson', assigneeId: '3', projectId: '1', dueDate: '2024-01-15' },
      { id: '2', title: 'Frontend development', description: 'Implement frontend components', status: 'in_progress', priority: 'high', assignee: 'Bob Johnson', assigneeId: '3', projectId: '1', dueDate: '2024-02-28' },
      { id: '3', title: 'Backend integration', description: 'Connect frontend to backend API', status: 'todo', priority: 'medium', assignee: 'Bob Johnson', assigneeId: '3', projectId: '1', dueDate: '2024-03-15' },
    ],
  },
  {
    id: '2',
    name: 'Mobile App Development',
    description: 'Develop mobile application for iOS and Android',
    status: 'in_progress',
    progress: 40,
    startDate: '2024-02-01',
    endDate: '2024-05-31',
    priority: 'high',
    manager: 'Charlie Brown',
    team: ['Charlie Brown', 'Alice Williams'],
    tasks: [
      { id: '4', title: 'UI/UX Design', description: 'Design app interface', status: 'completed', priority: 'high', assignee: 'Alice Williams', assigneeId: '4', projectId: '2', dueDate: '2024-02-15' },
      { id: '5', title: 'iOS Development', description: 'Develop iOS version', status: 'in_progress', priority: 'high', assignee: 'Charlie Brown', assigneeId: '5', projectId: '2', dueDate: '2024-04-30' },
    ],
  },
];

// Mock Meetings
export const mockMeetings: Meeting[] = [
  {
    id: '1',
    title: 'Project Kickoff Meeting',
    description: 'Initial project kickoff meeting with all stakeholders',
    startDate: '2024-02-15T10:00:00Z',
    endDate: '2024-02-15T11:30:00Z',
    location: 'Conference Room A',
    meetingType: 'project',
    projectId: '1',
    projectName: 'Website Redesign',
    organizer: 'Bob Johnson',
    organizerId: '3',
    attendees: ['Bob Johnson', 'Alice Williams', 'John Doe'],
    attendeeIds: ['3', '4', '1'],
    status: 'scheduled',
    agenda: '1. Project overview\n2. Timeline discussion\n3. Resource allocation\n4. Q&A',
    reminderMinutes: 15,
    createdBy: 'admin',
    createdAt: '2024-02-10T10:00:00Z',
    updatedAt: '2024-02-10T10:00:00Z',
  },
  {
    id: '2',
    title: 'Weekly Team Standup',
    description: 'Weekly team standup meeting',
    startDate: '2024-02-20T09:00:00Z',
    endDate: '2024-02-20T09:30:00Z',
    location: 'Virtual',
    meetingType: 'team',
    projectId: '1',
    projectName: 'Website Redesign',
    organizer: 'Bob Johnson',
    organizerId: '3',
    attendees: ['Bob Johnson', 'Alice Williams'],
    attendeeIds: ['3', '4'],
    status: 'scheduled',
    agenda: '1. Progress updates\n2. Blockers\n3. Next steps',
    reminderMinutes: 5,
    createdBy: 'admin',
    createdAt: '2024-02-15T10:00:00Z',
    updatedAt: '2024-02-15T10:00:00Z',
  },
  {
    id: '3',
    title: 'Client Review Meeting',
    description: 'Client review meeting for mobile app project',
    startDate: '2024-02-25T14:00:00Z',
    endDate: '2024-02-25T15:00:00Z',
    location: 'Client Office',
    meetingType: 'client',
    projectId: '2',
    projectName: 'Mobile App Development',
    organizer: 'Charlie Brown',
    organizerId: '5',
    attendees: ['Charlie Brown', 'Alice Williams'],
    attendeeIds: ['5', '4'],
    status: 'scheduled',
    agenda: '1. Demo presentation\n2. Feedback collection\n3. Next phase planning',
    reminderMinutes: 30,
    createdBy: 'admin',
    createdAt: '2024-02-18T10:00:00Z',
    updatedAt: '2024-02-18T10:00:00Z',
  },
  {
    id: '4',
    title: 'Sprint Planning',
    description: 'Sprint planning meeting for next sprint',
    startDate: '2024-03-01T10:00:00Z',
    endDate: '2024-03-01T12:00:00Z',
    location: 'Conference Room B',
    meetingType: 'team',
    projectId: '1',
    projectName: 'Website Redesign',
    organizer: 'Bob Johnson',
    organizerId: '3',
    attendees: ['Bob Johnson', 'Alice Williams', 'John Doe'],
    attendeeIds: ['3', '4', '1'],
    status: 'scheduled',
    agenda: '1. Sprint goals\n2. Task assignment\n3. Capacity planning',
    reminderMinutes: 15,
    createdBy: 'admin',
    createdAt: '2024-02-25T10:00:00Z',
    updatedAt: '2024-02-25T10:00:00Z',
  },
];

// Mock Workflows
export const mockWorkflows: Workflow[] = [
  {
    id: '1',
    name: 'Website Development Workflow',
    description: 'Standard workflow for website development projects',
    projectId: '1',
    projectName: 'Website Redesign',
    stages: [
      {
        id: '1',
        name: 'Planning',
        description: 'Project planning and requirements gathering',
        order: 1,
        status: 'completed',
        assignedTo: 'Bob Johnson',
        assignedToId: '3',
        dueDate: '2024-01-15',
        completedAt: '2024-01-14T10:00:00Z',
        tasks: ['1'],
      },
      {
        id: '2',
        name: 'Design',
        description: 'UI/UX design and mockups',
        order: 2,
        status: 'completed',
        assignedTo: 'Alice Williams',
        assignedToId: '4',
        dueDate: '2024-01-30',
        completedAt: '2024-01-28T10:00:00Z',
        tasks: ['1'],
      },
      {
        id: '3',
        name: 'Development',
        description: 'Frontend and backend development',
        order: 3,
        status: 'in_progress',
        assignedTo: 'Bob Johnson',
        assignedToId: '3',
        dueDate: '2024-02-28',
        tasks: ['2'],
      },
      {
        id: '4',
        name: 'Testing',
        description: 'Quality assurance and testing',
        order: 4,
        status: 'pending',
        assignedTo: 'Alice Williams',
        assignedToId: '4',
        dueDate: '2024-03-15',
        tasks: ['3'],
      },
      {
        id: '5',
        name: 'Deployment',
        description: 'Production deployment and launch',
        order: 5,
        status: 'pending',
        assignedTo: 'Bob Johnson',
        assignedToId: '3',
        dueDate: '2024-03-31',
        tasks: [],
      },
    ],
    currentStage: '3',
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-01-01T10:00:00Z',
    updatedAt: '2024-02-01T10:00:00Z',
  },
  {
    id: '2',
    name: 'Mobile App Development Workflow',
    description: 'Standard workflow for mobile app development',
    projectId: '2',
    projectName: 'Mobile App Development',
    stages: [
      {
        id: '6',
        name: 'Planning',
        description: 'Project planning and requirements',
        order: 1,
        status: 'completed',
        assignedTo: 'Charlie Brown',
        assignedToId: '5',
        dueDate: '2024-02-10',
        completedAt: '2024-02-08T10:00:00Z',
        tasks: ['4'],
      },
      {
        id: '7',
        name: 'UI/UX Design',
        description: 'App interface design',
        order: 2,
        status: 'completed',
        assignedTo: 'Alice Williams',
        assignedToId: '4',
        dueDate: '2024-02-20',
        completedAt: '2024-02-18T10:00:00Z',
        tasks: ['4'],
      },
      {
        id: '8',
        name: 'iOS Development',
        description: 'iOS app development',
        order: 3,
        status: 'in_progress',
        assignedTo: 'Charlie Brown',
        assignedToId: '5',
        dueDate: '2024-04-30',
        tasks: ['5'],
      },
      {
        id: '9',
        name: 'Android Development',
        description: 'Android app development',
        order: 4,
        status: 'pending',
        assignedTo: 'Charlie Brown',
        assignedToId: '5',
        dueDate: '2024-05-15',
        tasks: [],
      },
      {
        id: '10',
        name: 'Testing & Launch',
        description: 'Testing and app store submission',
        order: 5,
        status: 'pending',
        assignedTo: 'Alice Williams',
        assignedToId: '4',
        dueDate: '2024-05-31',
        tasks: [],
      },
    ],
    currentStage: '8',
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-02-15T10:00:00Z',
  },
];

// Mock Leads
export const mockLeads: Lead[] = [
  { id: '1', name: 'Sarah Connor', email: 'sarah@example.com', phone: '+1-555-0301', company: 'Future Tech', status: 'qualified', source: 'Website', value: 50000, probability: 75, expectedCloseDate: '2024-03-15', assignedTo: 'John Doe', assignedToId: '1', address: '123 Future St', city: 'San Francisco', state: 'CA', zipCode: '94102', country: 'USA', website: 'www.futuretech.com', industry: 'Technology', createdAt: '2024-01-15', updatedAt: '2024-01-20' },
  { id: '2', name: 'Mike Davis', email: 'mike@example.com', phone: '+1-555-0302', company: 'Innovation Labs', status: 'contacted', source: 'Referral', value: 35000, probability: 60, expectedCloseDate: '2024-03-20', assignedTo: 'John Doe', assignedToId: '1', address: '456 Innovation Ave', city: 'Los Angeles', state: 'CA', zipCode: '90001', country: 'USA', website: 'www.innovationlabs.com', industry: 'Software', createdAt: '2024-01-20', updatedAt: '2024-01-25' },
  { id: '3', name: 'Emily Chen', email: 'emily@example.com', phone: '+1-555-0303', company: 'Digital Solutions', status: 'new', source: 'Social Media', value: 25000, probability: 30, expectedCloseDate: '2024-04-01', assignedTo: 'John Doe', assignedToId: '1', address: '789 Digital Blvd', city: 'Seattle', state: 'WA', zipCode: '98101', country: 'USA', website: 'www.digitalsolutions.com', industry: 'Digital Marketing', createdAt: '2024-02-01', updatedAt: '2024-02-01' },
  { id: '4', name: 'David Wilson', email: 'david@example.com', phone: '+1-555-0304', company: 'Cloud Services', status: 'converted', source: 'Website', value: 75000, probability: 100, expectedCloseDate: '2024-01-05', assignedTo: 'John Doe', assignedToId: '1', address: '321 Cloud Way', city: 'Austin', state: 'TX', zipCode: '78701', country: 'USA', website: 'www.cloudservices.com', industry: 'Cloud Computing', createdAt: '2023-12-10', updatedAt: '2024-01-05' },
];

// Mock Follow-ups
export const mockFollowUps: FollowUp[] = [
  { id: '1', leadId: '1', leadName: 'Sarah Connor', type: 'call', subject: 'Follow-up call', description: 'Discuss pricing and implementation timeline', scheduledDate: '2024-02-15T10:00:00Z', status: 'scheduled', priority: 'high', assignedTo: 'John Doe', assignedToId: '1', reminderMinutes: 30, createdBy: 'admin', createdAt: '2024-02-10', updatedAt: '2024-02-10' },
  { id: '2', customerId: '1', customerName: 'Acme Corp', type: 'meeting', subject: 'Product demo', description: 'Show new features and capabilities', scheduledDate: '2024-02-20T14:00:00Z', status: 'scheduled', priority: 'medium', assignedTo: 'John Doe', assignedToId: '1', reminderMinutes: 60, createdBy: 'admin', createdAt: '2024-02-12', updatedAt: '2024-02-12' },
  { id: '3', leadId: '2', leadName: 'Mike Davis', type: 'email', subject: 'Send proposal', description: 'Email proposal document', scheduledDate: '2024-02-18T09:00:00Z', status: 'completed', completedDate: '2024-02-18T09:15:00Z', priority: 'medium', assignedTo: 'John Doe', assignedToId: '1', outcome: 'Proposal sent successfully', createdBy: 'admin', createdAt: '2024-02-15', updatedAt: '2024-02-18' },
];

// Mock Activities
export const mockActivities: Activity[] = [
  { id: '1', leadId: '1', leadName: 'Sarah Connor', type: 'call', subject: 'Initial discovery call', description: 'Discussed requirements and timeline', date: '2024-01-20T10:00:00Z', duration: 30, direction: 'outbound', status: 'completed', assignedTo: 'John Doe', assignedToId: '1', outcome: 'Positive response, interested in proposal', createdBy: 'admin', createdAt: '2024-01-20', updatedAt: '2024-01-20' },
  { id: '2', customerId: '1', customerName: 'Acme Corp', type: 'email', subject: 'Contract renewal discussion', description: 'Discussed renewal terms and pricing', date: '2024-02-10T14:00:00Z', direction: 'inbound', status: 'completed', assignedTo: 'John Doe', assignedToId: '1', outcome: 'Customer interested in renewal', createdBy: 'admin', createdAt: '2024-02-10', updatedAt: '2024-02-10' },
  { id: '3', leadId: '3', leadName: 'Emily Chen', type: 'meeting', subject: 'Product presentation', description: 'Presented product features and benefits', date: '2024-02-05T11:00:00Z', duration: 60, direction: 'outbound', status: 'completed', assignedTo: 'John Doe', assignedToId: '1', outcome: 'Follow-up scheduled', createdBy: 'admin', createdAt: '2024-02-05', updatedAt: '2024-02-05' },
];

// Mock Opportunities
export const mockOpportunities: Opportunity[] = [
  { id: '1', name: 'Future Tech Enterprise Deal', leadId: '1', leadName: 'Sarah Connor', value: 50000, probability: 75, stage: 'proposal', expectedCloseDate: '2024-03-15', source: 'Website', assignedTo: 'John Doe', assignedToId: '1', description: 'Enterprise software license deal', tags: ['enterprise', 'software'], createdAt: '2024-01-15', updatedAt: '2024-01-20' },
  { id: '2', name: 'Innovation Labs Partnership', leadId: '2', leadName: 'Mike Davis', value: 35000, probability: 60, stage: 'qualification', expectedCloseDate: '2024-03-20', source: 'Referral', assignedTo: 'John Doe', assignedToId: '1', description: 'Partnership opportunity', tags: ['partnership'], createdAt: '2024-01-20', updatedAt: '2024-01-25' },
  { id: '3', name: 'Digital Solutions Marketing', leadId: '3', leadName: 'Emily Chen', value: 25000, probability: 30, stage: 'prospecting', expectedCloseDate: '2024-04-01', source: 'Social Media', assignedTo: 'John Doe', assignedToId: '1', description: 'Digital marketing services', tags: ['marketing'], createdAt: '2024-02-01', updatedAt: '2024-02-01' },
];

// Mock Deals
export const mockDeals: Deal[] = [
  { id: '1', name: 'Cloud Services Enterprise', customerId: '1', customerName: 'Acme Corp', value: 75000, probability: 90, stage: 'negotiation', expectedCloseDate: '2024-03-01', assignedTo: 'John Doe', assignedToId: '1', description: 'Enterprise cloud services deal', tags: ['enterprise', 'cloud'], createdAt: '2024-01-10', updatedAt: '2024-01-15' },
  { id: '2', name: 'Tech Solutions Annual Contract', customerId: '2', customerName: 'Tech Solutions', value: 45000, probability: 85, stage: 'proposal', expectedCloseDate: '2024-03-10', assignedTo: 'John Doe', assignedToId: '1', description: 'Annual service contract', tags: ['annual', 'contract'], createdAt: '2024-01-20', updatedAt: '2024-01-25' },
];

// Mock Users
export const mockUsers: User[] = [
  { id: '1', name: 'Admin User', email: 'admin@erp.com', role: 'Admin', status: 'active', department: 'IT', position: 'System Administrator', phone: '+1-555-0001', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '2', name: 'Manager User', email: 'manager@erp.com', role: 'Manager', status: 'active', department: 'Sales', position: 'Sales Manager', phone: '+1-555-0002', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '3', name: 'Employee User', email: 'employee@erp.com', role: 'Employee', status: 'active', department: 'IT', position: 'Developer', phone: '+1-555-0003', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '4', name: 'Accountant User', email: 'accountant@erp.com', role: 'Accountant', status: 'active', department: 'Finance', position: 'Accountant', phone: '+1-555-0004', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
];

// Mock Departments
export const mockDepartments: Department[] = [
  { id: '1', name: 'Sales', code: 'SAL', manager: 'John Doe', managerId: '1', employeeCount: 12, status: 'active' },
  { id: '2', name: 'HR', code: 'HR', manager: 'Jane Smith', managerId: '2', employeeCount: 5, status: 'active' },
  { id: '3', name: 'IT', code: 'IT', manager: 'Bob Johnson', managerId: '3', employeeCount: 15, status: 'active' },
  { id: '4', name: 'Finance', code: 'FIN', manager: 'Alice Williams', managerId: '4', employeeCount: 8, status: 'active' },
  { id: '5', name: 'Operations', code: 'OPS', manager: 'Charlie Brown', managerId: '5', employeeCount: 10, status: 'active' },
];

// Mock Roles
export const mockRoles: Role[] = [
  { id: '1', name: 'Admin', description: 'System Administrator', permissions: ['all'], isSystem: true, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '2', name: 'Manager', description: 'Department Manager', permissions: ['view', 'edit', 'approve'], isSystem: true, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '3', name: 'Employee', description: 'Regular Employee', permissions: ['view'], isSystem: true, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '4', name: 'Accountant', description: 'Finance Accountant', permissions: ['view', 'edit'], isSystem: true, createdAt: '2024-01-01', updatedAt: '2024-01-01' },
];

// Mock HR Roles (Job Positions)
export const mockHRRoles: HRRole[] = [
  { id: '1', name: 'Sales Manager', code: 'SM-001', department: 'Sales', description: 'Manages sales team and operations', baseSalary: 75000, minSalary: 65000, maxSalary: 90000, responsibilities: ['Team Management', 'Sales Strategy', 'Client Relations'], requirements: ['Bachelor Degree', '5+ years experience'], skills: ['Leadership', 'Sales', 'Communication'], employeeCount: 3, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '2', name: 'Software Developer', code: 'SD-001', department: 'IT', description: 'Develops and maintains software applications', baseSalary: 85000, minSalary: 70000, maxSalary: 110000, responsibilities: ['Software Development', 'Code Review', 'Testing'], requirements: ['Computer Science Degree', '3+ years experience'], skills: ['JavaScript', 'React', 'Node.js'], employeeCount: 5, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '3', name: 'HR Manager', code: 'HRM-001', department: 'HR', description: 'Manages human resources operations', baseSalary: 70000, minSalary: 60000, maxSalary: 85000, responsibilities: ['Recruitment', 'Employee Relations', 'Policy Management'], requirements: ['HR Degree', '5+ years experience'], skills: ['HR Management', 'Recruitment', 'Communication'], employeeCount: 2, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
  { id: '4', name: 'Accountant', code: 'ACC-001', department: 'Finance', description: 'Handles financial records and reporting', baseSalary: 65000, minSalary: 55000, maxSalary: 80000, responsibilities: ['Financial Reporting', 'Tax Preparation', 'Auditing'], requirements: ['Accounting Degree', 'CPA Preferred'], skills: ['Accounting', 'Excel', 'Financial Analysis'], employeeCount: 2, status: 'active', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
];

// Mock Attendance
export const mockAttendance: Attendance[] = [
  { id: '1', employeeId: '1', employeeName: 'John Doe', date: '2024-01-15', checkIn: '09:00', checkOut: '18:00', breakStart: '12:00', breakEnd: '13:00', totalHours: 8, overtimeHours: 0, status: 'present', location: 'Office', ipAddress: '192.168.1.100', device: 'Desktop' },
  { id: '2', employeeId: '2', employeeName: 'Jane Smith', date: '2024-01-15', checkIn: '08:45', checkOut: '17:30', breakStart: '12:00', breakEnd: '13:00', totalHours: 7.75, overtimeHours: 0, status: 'present', location: 'Office', ipAddress: '192.168.1.101', device: 'Laptop' },
  { id: '3', employeeId: '3', employeeName: 'Bob Johnson', date: '2024-01-15', checkIn: '09:15', checkOut: '19:00', breakStart: '12:30', breakEnd: '13:30', totalHours: 8.75, overtimeHours: 1, status: 'late', location: 'Office', ipAddress: '192.168.1.102', device: 'Desktop' },
  { id: '4', employeeId: '4', employeeName: 'Alice Williams', date: '2024-01-15', checkIn: undefined, checkOut: undefined, totalHours: 0, overtimeHours: 0, status: 'leave', leaveType: 'sick', notes: 'Sick leave', approvedBy: 'Jane Smith', approvedAt: '2024-01-14T10:00:00Z' },
  { id: '5', employeeId: '5', employeeName: 'Charlie Brown', date: '2024-01-15', checkIn: '09:00', checkOut: '13:00', breakStart: undefined, breakEnd: undefined, totalHours: 4, overtimeHours: 0, status: 'half_day', notes: 'Half day leave', location: 'Office', ipAddress: '192.168.1.103', device: 'Mobile' },
  { id: '6', employeeId: '1', employeeName: 'John Doe', date: '2024-01-16', checkIn: '09:00', checkOut: '18:00', breakStart: '12:00', breakEnd: '13:00', totalHours: 8, overtimeHours: 0, status: 'present', location: 'Office', ipAddress: '192.168.1.100', device: 'Desktop' },
  { id: '7', employeeId: '2', employeeName: 'Jane Smith', date: '2024-01-16', checkIn: '08:50', checkOut: '17:45', breakStart: '12:00', breakEnd: '13:00', totalHours: 7.92, overtimeHours: 0, status: 'present', location: 'Office', ipAddress: '192.168.1.101', device: 'Laptop' },
  { id: '8', employeeId: '3', employeeName: 'Bob Johnson', date: '2024-01-16', checkIn: '09:00', checkOut: '20:00', breakStart: '12:00', breakEnd: '13:00', totalHours: 10, overtimeHours: 2, status: 'present', location: 'Office', ipAddress: '192.168.1.102', device: 'Desktop' },
];

// Mock Payroll
export const mockPayroll: Payroll[] = [
  { id: '1', employeeId: '1', employeeName: 'John Doe', employeeEmail: 'john@example.com', department: 'Sales', position: 'Sales Manager', payPeriod: '2024-01', payDate: '2024-02-01', baseSalary: 75000, hoursWorked: 160, overtimeHours: 0, overtimePay: 0, bonuses: 5000, allowances: 2000, deductions: 1500, tax: 12000, socialSecurity: 4650, healthInsurance: 1800, retirement: 3750, grossPay: 82000, netPay: 56300, status: 'paid', paymentMethod: 'direct_deposit', paymentDate: '2024-02-01', bankAccount: '****1234', createdBy: 'admin', approvedBy: 'Jane Smith', approvedAt: '2024-01-30T10:00:00Z' },
  { id: '2', employeeId: '2', employeeName: 'Jane Smith', employeeEmail: 'jane@example.com', department: 'HR', position: 'HR Manager', payPeriod: '2024-01', payDate: '2024-02-01', baseSalary: 70000, hoursWorked: 160, overtimeHours: 0, overtimePay: 0, bonuses: 3000, allowances: 1500, deductions: 1200, tax: 11000, socialSecurity: 4340, healthInsurance: 1680, retirement: 3500, grossPay: 74500, netPay: 52780, status: 'paid', paymentMethod: 'direct_deposit', paymentDate: '2024-02-01', bankAccount: '****5678', createdBy: 'admin', approvedBy: 'John Doe', approvedAt: '2024-01-30T10:00:00Z' },
  { id: '3', employeeId: '3', employeeName: 'Bob Johnson', employeeEmail: 'bob@example.com', department: 'IT', position: 'Developer', payPeriod: '2024-01', payDate: '2024-02-01', baseSalary: 85000, hoursWorked: 180, overtimeHours: 20, overtimePay: 8500, bonuses: 4000, allowances: 2500, deductions: 1800, tax: 14000, socialSecurity: 5270, healthInsurance: 2040, retirement: 4250, grossPay: 100000, netPay: 72640, status: 'paid', paymentMethod: 'direct_deposit', paymentDate: '2024-02-01', bankAccount: '****9012', createdBy: 'admin', approvedBy: 'Jane Smith', approvedAt: '2024-01-30T10:00:00Z' },
  { id: '4', employeeId: '4', employeeName: 'Alice Williams', employeeEmail: 'alice@example.com', department: 'Finance', position: 'Accountant', payPeriod: '2024-01', payDate: '2024-02-01', baseSalary: 65000, hoursWorked: 160, overtimeHours: 0, overtimePay: 0, bonuses: 2000, allowances: 1000, deductions: 1000, tax: 9500, socialSecurity: 4030, healthInsurance: 1560, retirement: 3250, grossPay: 68000, netPay: 48660, status: 'paid', paymentMethod: 'direct_deposit', paymentDate: '2024-02-01', bankAccount: '****3456', createdBy: 'admin', approvedBy: 'Jane Smith', approvedAt: '2024-01-30T10:00:00Z' },
  { id: '5', employeeId: '5', employeeName: 'Charlie Brown', employeeEmail: 'charlie@example.com', department: 'Operations', position: 'Operations Manager', payPeriod: '2024-01', payDate: '2024-02-01', baseSalary: 80000, hoursWorked: 160, overtimeHours: 0, overtimePay: 0, bonuses: 6000, allowances: 3000, deductions: 2000, tax: 13000, socialSecurity: 4960, healthInsurance: 1920, retirement: 4000, grossPay: 89000, netPay: 63120, status: 'approved', paymentMethod: 'direct_deposit', createdBy: 'admin', approvedBy: 'Jane Smith', approvedAt: '2024-01-30T10:00:00Z' },
];

// Mock Revenue
export const mockRevenues: Revenue[] = [
  { id: '1', revenueNumber: 'REV-2024-001', source: 'Sales', category: 'Product Sales', subCategory: 'Electronics', description: 'Product sales revenue', amount: 50000, tax: 5000, discount: 0, total: 55000, date: '2024-01-15', dueDate: '2024-01-30', status: 'received', paymentMethod: 'bank_transfer', paymentDate: '2024-01-15', customer: 'ABC Corp', customerId: '1', invoiceId: '1', invoiceNumber: 'INV-2024-001', department: 'Sales', departmentId: '1', accountCode: '4001', accountName: 'Sales Revenue', costCenter: 'CC-001', budgetCode: 'BG-2024-001', currency: 'USD', exchangeRate: 1, notes: 'Monthly sales revenue', attachments: [], createdBy: 'admin', createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
  { id: '2', revenueNumber: 'REV-2024-002', source: 'Services', category: 'Service Revenue', subCategory: 'Consulting', description: 'Consulting services revenue', amount: 30000, tax: 3000, discount: 1000, total: 32000, date: '2024-01-20', dueDate: '2024-02-05', status: 'confirmed', paymentMethod: 'credit_card', paymentDate: '', customer: 'XYZ Ltd', customerId: '2', department: 'Services', departmentId: '2', accountCode: '4002', accountName: 'Service Revenue', costCenter: 'CC-002', budgetCode: 'BG-2024-002', currency: 'USD', exchangeRate: 1, notes: 'Q1 consulting revenue', attachments: [], createdBy: 'admin', createdAt: '2024-01-20T10:00:00Z', updatedAt: '2024-01-20T10:00:00Z' },
  { id: '3', revenueNumber: 'REV-2024-003', source: 'Interest', category: 'Other Income', subCategory: 'Interest Income', description: 'Bank interest income', amount: 5000, tax: 0, discount: 0, total: 5000, date: '2024-02-01', dueDate: '', status: 'received', paymentMethod: 'bank_transfer', paymentDate: '2024-02-01', accountCode: '4003', accountName: 'Interest Income', costCenter: 'CC-003', budgetCode: 'BG-2024-003', currency: 'USD', exchangeRate: 1, notes: 'Monthly interest income', attachments: [], createdBy: 'admin', createdAt: '2024-02-01T10:00:00Z', updatedAt: '2024-02-01T10:00:00Z' },
];

// Mock Chart of Accounts
export const mockChartOfAccounts: ChartOfAccount[] = [
  { id: '1', accountCode: '1000', accountName: 'Cash', accountType: 'asset', category: 'Current Assets', normalBalance: 'debit', currentBalance: 125000, openingBalance: 100000, currency: 'USD', description: 'Cash and cash equivalents', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: true, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '2', accountCode: '1100', accountName: 'Accounts Receivable', accountType: 'asset', category: 'Current Assets', normalBalance: 'debit', currentBalance: 85000, openingBalance: 80000, currency: 'USD', description: 'Amounts owed by customers', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '3', accountCode: '1200', accountName: 'Inventory', accountType: 'asset', category: 'Current Assets', normalBalance: 'debit', currentBalance: 45000, openingBalance: 40000, currency: 'USD', description: 'Inventory of goods', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '4', accountCode: '2000', accountName: 'Accounts Payable', accountType: 'liability', category: 'Current Liabilities', normalBalance: 'credit', currentBalance: 35000, openingBalance: 30000, currency: 'USD', description: 'Amounts owed to vendors', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '5', accountCode: '2100', accountName: 'Loans Payable', accountType: 'liability', category: 'Long-term Liabilities', normalBalance: 'credit', currentBalance: 50000, openingBalance: 50000, currency: 'USD', description: 'Long-term loans', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '6', accountCode: '3000', accountName: 'Equity', accountType: 'equity', category: 'Equity', normalBalance: 'credit', currentBalance: 170000, openingBalance: 150000, currency: 'USD', description: 'Owner equity', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '7', accountCode: '4001', accountName: 'Sales Revenue', accountType: 'revenue', category: 'Revenue', normalBalance: 'credit', currentBalance: 328000, openingBalance: 0, currency: 'USD', description: 'Revenue from sales', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '8', accountCode: '5001', accountName: 'Cost of Goods Sold', accountType: 'cost_of_goods_sold', category: 'Cost of Sales', normalBalance: 'debit', currentBalance: 196000, openingBalance: 0, currency: 'USD', description: 'Cost of goods sold', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '9', accountCode: '6001', accountName: 'Office Supplies Expense', accountType: 'expense', category: 'Operating Expenses', normalBalance: 'debit', currentBalance: 5000, openingBalance: 0, currency: 'USD', description: 'Office supplies expense', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '10', accountCode: '6002', accountName: 'Utilities Expense', accountType: 'expense', category: 'Operating Expenses', normalBalance: 'debit', currentBalance: 12000, openingBalance: 0, currency: 'USD', description: 'Utilities expense', isActive: true, isSystemAccount: false, allowManualEntry: true, reconciliationRequired: false, createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
];

// Mock Accounts Payable
export const mockAccountsPayable: AccountsPayable[] = [
  { id: '1', invoiceNumber: 'VINV-2024-001', vendor: 'Tech Supplies Inc', vendorId: '1', invoiceDate: '2024-01-10', dueDate: '2024-02-10', amount: 5000, tax: 500, discount: 0, total: 5500, paidAmount: 0, balance: 5500, status: 'open', paymentTerms: 'Net 30', purchaseOrderId: '1', purchaseOrderNumber: 'PO-2024-001', accountCode: '2000', accountName: 'Accounts Payable', currency: 'USD', exchangeRate: 1, notes: 'Vendor invoice', attachments: [], createdBy: 'admin', createdAt: '2024-01-10T10:00:00Z', updatedAt: '2024-01-10T10:00:00Z' },
  { id: '2', invoiceNumber: 'VINV-2024-002', vendor: 'Peripheral Co', vendorId: '2', invoiceDate: '2024-01-25', dueDate: '2024-02-25', amount: 8500, tax: 850, discount: 0, total: 9350, paidAmount: 3000, balance: 6350, status: 'partial', paymentTerms: 'Net 30', purchaseOrderId: '2', purchaseOrderNumber: 'PO-2024-002', accountCode: '2000', accountName: 'Accounts Payable', currency: 'USD', exchangeRate: 1, notes: 'Partial payment made', attachments: [], createdBy: 'admin', createdAt: '2024-01-25T10:00:00Z', updatedAt: '2024-01-25T10:00:00Z' },
  { id: '3', invoiceNumber: 'VINV-2024-003', vendor: 'Display Tech', vendorId: '3', invoiceDate: '2024-02-05', dueDate: '2024-03-05', amount: 12000, tax: 1200, discount: 1000, total: 12200, paidAmount: 12200, balance: 0, status: 'paid', paymentTerms: 'Net 30', purchaseOrderId: '3', purchaseOrderNumber: 'PO-2024-003', accountCode: '2000', accountName: 'Accounts Payable', currency: 'USD', exchangeRate: 1, notes: 'Fully paid', attachments: [], createdBy: 'admin', createdAt: '2024-02-05T10:00:00Z', updatedAt: '2024-02-05T10:00:00Z' },
];

// Mock Accounts Receivable
export const mockAccountsReceivable: AccountsReceivable[] = [
  { id: '1', invoiceNumber: 'INV-2024-001', customer: 'ABC Corp', customerId: '1', invoiceDate: '2024-01-15', dueDate: '2024-02-15', amount: 50000, tax: 5000, discount: 0, total: 55000, paidAmount: 55000, balance: 0, status: 'paid', paymentTerms: 'Net 30', salesOrderId: '1', salesOrderNumber: 'SO-2024-001', accountCode: '1100', accountName: 'Accounts Receivable', currency: 'USD', exchangeRate: 1, notes: 'Fully paid', attachments: [], createdBy: 'admin', createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
  { id: '2', invoiceNumber: 'INV-2024-002', customer: 'XYZ Ltd', customerId: '2', invoiceDate: '2024-01-20', dueDate: '2024-02-20', amount: 30000, tax: 3000, discount: 1000, total: 32000, paidAmount: 15000, balance: 17000, status: 'partial', paymentTerms: 'Net 30', salesOrderId: '2', salesOrderNumber: 'SO-2024-002', accountCode: '1100', accountName: 'Accounts Receivable', currency: 'USD', exchangeRate: 1, notes: 'Partial payment received', attachments: [], createdBy: 'admin', createdAt: '2024-01-20T10:00:00Z', updatedAt: '2024-01-20T10:00:00Z' },
  { id: '3', invoiceNumber: 'INV-2024-003', customer: 'DEF Inc', customerId: '3', invoiceDate: '2024-02-01', dueDate: '2024-03-01', amount: 25000, tax: 2500, discount: 0, total: 27500, paidAmount: 0, balance: 27500, status: 'open', paymentTerms: 'Net 30', salesOrderId: '3', salesOrderNumber: 'SO-2024-003', accountCode: '1100', accountName: 'Accounts Receivable', currency: 'USD', exchangeRate: 1, notes: 'Pending payment', attachments: [], createdBy: 'admin', createdAt: '2024-02-01T10:00:00Z', updatedAt: '2024-02-01T10:00:00Z' },
];

// Mock Budgets
export const mockBudgets: Budget[] = [
  { id: '1', budgetNumber: 'BUD-2024-001', name: 'Q1 Marketing Budget', description: 'Q1 marketing expenses budget', fiscalYear: 2024, period: '2024-01', accountCode: '6003', accountName: 'Marketing Expense', departmentId: '3', departmentName: 'Marketing', budgetedAmount: 50000, actualAmount: 35000, variance: -15000, variancePercentage: -30, status: 'active', notes: 'Q1 marketing budget', createdBy: 'admin', createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '2', budgetNumber: 'BUD-2024-002', name: 'Q1 Sales Budget', description: 'Q1 sales revenue budget', fiscalYear: 2024, period: '2024-01', accountCode: '4001', accountName: 'Sales Revenue', departmentId: '1', departmentName: 'Sales', budgetedAmount: 300000, actualAmount: 328000, variance: 28000, variancePercentage: 9.33, status: 'active', notes: 'Q1 sales budget', createdBy: 'admin', createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '3', budgetNumber: 'BUD-2024-003', name: 'Q1 Operations Budget', description: 'Q1 operations expenses budget', fiscalYear: 2024, period: '2024-01', accountCode: '6002', accountName: 'Utilities Expense', departmentId: '2', departmentName: 'Operations', budgetedAmount: 15000, actualAmount: 12000, variance: -3000, variancePercentage: -20, status: 'active', notes: 'Q1 operations budget', createdBy: 'admin', createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
];

// Mock Tax Records
export const mockTaxRecords: TaxRecord[] = [
  { id: '1', taxCode: 'SALES-TAX-10', taxName: 'Sales Tax 10%', taxType: 'sales', rate: 10, description: 'Standard sales tax', isActive: true, effectiveFrom: '2024-01-01', accountCode: '2101', accountName: 'Sales Tax Payable', jurisdiction: 'State', notes: 'Standard sales tax rate', createdBy: 'admin', createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '2', taxCode: 'VAT-20', taxName: 'VAT 20%', taxType: 'purchase', rate: 20, description: 'Value added tax', isActive: true, effectiveFrom: '2024-01-01', accountCode: '2001', accountName: 'VAT Payable', jurisdiction: 'Federal', notes: 'VAT for purchases', createdBy: 'admin', createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
  { id: '3', taxCode: 'INCOME-TAX-25', taxName: 'Income Tax 25%', taxType: 'income', rate: 25, description: 'Corporate income tax', isActive: true, effectiveFrom: '2024-01-01', accountCode: '2102', accountName: 'Income Tax Payable', jurisdiction: 'Federal', notes: 'Corporate income tax', createdBy: 'admin', createdAt: '2024-01-01T00:00:00Z', updatedAt: '2024-01-01T00:00:00Z' },
];

// Mock Journal Entries
export const mockJournalEntries: JournalEntry[] = [
  {
    id: '1',
    entryNumber: 'JE-2024-001',
    date: '2024-01-15',
    reference: 'INV-2024-001',
    description: 'Sales invoice entry',
    entries: [
      { id: '1', accountCode: '1100', accountName: 'Accounts Receivable', description: 'Customer invoice', debit: 55000, credit: 0 },
      { id: '2', accountCode: '4001', accountName: 'Sales Revenue', description: 'Sales revenue', debit: 0, credit: 50000 },
      { id: '3', accountCode: '2101', accountName: 'Sales Tax Payable', description: 'Sales tax', debit: 0, credit: 5000 },
    ],
    totalDebit: 55000,
    totalCredit: 55000,
    status: 'posted',
    postedBy: 'admin',
    postedById: 'admin',
    postedAt: '2024-01-15T10:00:00Z',
    notes: 'Sales invoice journal entry',
    attachments: [],
    createdBy: 'admin',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    entryNumber: 'JE-2024-002',
    date: '2024-01-20',
    reference: 'EXP-2024-001',
    description: 'Expense entry',
    entries: [
      { id: '1', accountCode: '6001', accountName: 'Office Supplies Expense', description: 'Office supplies', debit: 550, credit: 0 },
      { id: '2', accountCode: '2000', accountName: 'Accounts Payable', description: 'Vendor payable', debit: 0, credit: 550 },
    ],
    totalDebit: 550,
    totalCredit: 550,
    status: 'posted',
    postedBy: 'admin',
    postedById: 'admin',
    postedAt: '2024-01-20T10:00:00Z',
    notes: 'Expense journal entry',
    attachments: [],
    createdBy: 'admin',
    createdAt: '2024-01-20T10:00:00Z',
    updatedAt: '2024-01-20T10:00:00Z',
  },
  {
    id: '3',
    entryNumber: 'JE-2024-003',
    date: '2024-02-01',
    reference: 'PAY-2024-001',
    description: 'Payment entry',
    entries: [
      { id: '1', accountCode: '2000', accountName: 'Accounts Payable', description: 'Payment to vendor', debit: 5500, credit: 0 },
      { id: '2', accountCode: '1000', accountName: 'Cash', description: 'Cash payment', debit: 0, credit: 5500 },
    ],
    totalDebit: 5500,
    totalCredit: 5500,
    status: 'posted',
    postedBy: 'admin',
    postedById: 'admin',
    postedAt: '2024-02-01T10:00:00Z',
    notes: 'Payment journal entry',
    attachments: [],
    createdBy: 'admin',
    createdAt: '2024-02-01T10:00:00Z',
    updatedAt: '2024-02-01T10:00:00Z',
  },
  {
    id: '4',
    entryNumber: 'JE-2024-004',
    date: '2024-02-05',
    reference: 'ADJ-2024-001',
    description: 'Adjustment entry',
    entries: [
      { id: '1', accountCode: '6002', accountName: 'Utilities Expense', description: 'Utilities adjustment', debit: 1320, credit: 0 },
      { id: '2', accountCode: '1000', accountName: 'Cash', description: 'Cash adjustment', debit: 0, credit: 1320 },
    ],
    totalDebit: 1320,
    totalCredit: 1320,
    status: 'draft',
    notes: 'Adjustment journal entry',
    attachments: [],
    createdBy: 'admin',
    createdAt: '2024-02-05T10:00:00Z',
    updatedAt: '2024-02-05T10:00:00Z',
  },
];

// Mock General Ledger Entries
export const mockGeneralLedgerEntries: GeneralLedgerEntry[] = [
  { id: '1', entryNumber: 'GL-2024-001', journalEntryId: '1', journalEntryNumber: 'JE-2024-001', accountCode: '1100', accountName: 'Accounts Receivable', date: '2024-01-15', reference: 'INV-2024-001', description: 'Customer invoice', debit: 55000, credit: 0, balance: 55000, source: 'invoice', sourceId: '1', sourceNumber: 'INV-2024-001', createdBy: 'admin', createdAt: '2024-01-15T10:00:00Z' },
  { id: '2', entryNumber: 'GL-2024-002', journalEntryId: '1', journalEntryNumber: 'JE-2024-001', accountCode: '4001', accountName: 'Sales Revenue', date: '2024-01-15', reference: 'INV-2024-001', description: 'Sales revenue', debit: 0, credit: 50000, balance: -50000, source: 'invoice', sourceId: '1', sourceNumber: 'INV-2024-001', createdBy: 'admin', createdAt: '2024-01-15T10:00:00Z' },
  { id: '3', entryNumber: 'GL-2024-003', journalEntryId: '1', journalEntryNumber: 'JE-2024-001', accountCode: '2101', accountName: 'Sales Tax Payable', date: '2024-01-15', reference: 'INV-2024-001', description: 'Sales tax', debit: 0, credit: 5000, balance: -5000, source: 'invoice', sourceId: '1', sourceNumber: 'INV-2024-001', createdBy: 'admin', createdAt: '2024-01-15T10:00:00Z' },
  { id: '4', entryNumber: 'GL-2024-004', journalEntryId: '2', journalEntryNumber: 'JE-2024-002', accountCode: '6001', accountName: 'Office Supplies Expense', date: '2024-01-20', reference: 'EXP-2024-001', description: 'Office supplies', debit: 550, credit: 0, balance: 550, source: 'expense', sourceId: '1', sourceNumber: 'EXP-2024-001', createdBy: 'admin', createdAt: '2024-01-20T10:00:00Z' },
  { id: '5', entryNumber: 'GL-2024-005', journalEntryId: '2', journalEntryNumber: 'JE-2024-002', accountCode: '2000', accountName: 'Accounts Payable', date: '2024-01-20', reference: 'EXP-2024-001', description: 'Vendor payable', debit: 0, credit: 550, balance: -550, source: 'expense', sourceId: '1', sourceNumber: 'EXP-2024-001', createdBy: 'admin', createdAt: '2024-01-20T10:00:00Z' },
  { id: '6', entryNumber: 'GL-2024-006', journalEntryId: '3', journalEntryNumber: 'JE-2024-003', accountCode: '2000', accountName: 'Accounts Payable', date: '2024-02-01', reference: 'PAY-2024-001', description: 'Payment to vendor', debit: 5500, credit: 0, balance: -6050, source: 'payment', sourceId: '1', sourceNumber: 'PAY-2024-001', createdBy: 'admin', createdAt: '2024-02-01T10:00:00Z' },
  { id: '7', entryNumber: 'GL-2024-007', journalEntryId: '3', journalEntryNumber: 'JE-2024-003', accountCode: '1000', accountName: 'Cash', date: '2024-02-01', reference: 'PAY-2024-001', description: 'Cash payment', debit: 0, credit: 5500, balance: -5500, source: 'payment', sourceId: '1', sourceNumber: 'PAY-2024-001', createdBy: 'admin', createdAt: '2024-02-01T10:00:00Z' },
  { id: '8', entryNumber: 'GL-2024-008', journalEntryId: '4', journalEntryNumber: 'JE-2024-004', accountCode: '6002', accountName: 'Utilities Expense', date: '2024-02-05', reference: 'ADJ-2024-001', description: 'Utilities adjustment', debit: 1320, credit: 0, balance: 1320, source: 'adjustment', sourceId: '1', sourceNumber: 'ADJ-2024-001', createdBy: 'admin', createdAt: '2024-02-05T10:00:00Z' },
  { id: '9', entryNumber: 'GL-2024-009', journalEntryId: '4', journalEntryNumber: 'JE-2024-004', accountCode: '1000', accountName: 'Cash', date: '2024-02-05', reference: 'ADJ-2024-001', description: 'Cash adjustment', debit: 0, credit: 1320, balance: -6820, source: 'adjustment', sourceId: '1', sourceNumber: 'ADJ-2024-001', createdBy: 'admin', createdAt: '2024-02-05T10:00:00Z' },
];

