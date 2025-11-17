// Common types for the ERP system

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // Only for mock data, never expose in real app
  role: string;
  avatar?: string;
  phone?: string;
  department?: string;
  position?: string;
  status: 'active' | 'inactive' | 'suspended';
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Permission {
  id: string;
  name: string;
  module: string;
  action: string;
  description: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[]; // Permission IDs
  isSystem: boolean; // System roles cannot be deleted
  createdAt: string;
  updatedAt: string;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  salary: number;
  hireDate: string;
  status: 'active' | 'inactive' | 'terminated';
  manager?: string;
  employeeId: string;
  address?: string;
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
  skills?: string[];
  certifications?: string[];
  performanceRating?: number;
  notes?: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  category: string;
  categoryId: string;
  sku: string;
  barcode?: string;
  price: number;
  cost: number;
  stock: number;
  minStock: number;
  maxStock?: number;
  supplier: string;
  supplierId: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock' | 'discontinued';
  unit: string; // e.g., 'piece', 'kg', 'liter'
  weight?: number;
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  location?: string; // Warehouse location
  warehouseId?: string;
  reorderPoint: number;
  reorderQuantity: number;
  taxRate: number;
  images?: string[];
  notes?: string;
  trackSerial?: boolean;
  trackBatch?: boolean;
  expiryDate?: string;
  manufacturingDate?: string;
  brand?: string;
  model?: string;
  warrantyPeriod?: number; // in months
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  code: string;
  description?: string;
  parentCategoryId?: string;
  parentCategory?: string;
  image?: string;
  productCount: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  code: string;
  email: string;
  phone: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  taxId?: string;
  contactPerson?: string;
  paymentTerms?: string;
  creditLimit?: number;
  totalOrders: number;
  totalSpent: number;
  status: 'active' | 'inactive';
  rating?: number; // 1-5
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Warehouse {
  id: string;
  name: string;
  code: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  manager?: string;
  managerId?: string;
  capacity?: number;
  currentStock?: number;
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
}

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  productSku: string;
  movementType: 'in' | 'out' | 'adjustment' | 'transfer_in' | 'transfer_out';
  quantity: number;
  previousStock: number;
  newStock: number;
  warehouseId?: string;
  warehouseName?: string;
  reference?: string; // PO number, SO number, etc.
  referenceType?: 'purchase_order' | 'sales_order' | 'adjustment' | 'transfer' | 'return';
  reason?: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
}

export interface StockTransfer {
  id: string;
  transferNumber: string;
  productId: string;
  productName: string;
  productSku: string;
  quantity: number;
  fromWarehouseId: string;
  fromWarehouseName: string;
  toWarehouseId: string;
  toWarehouseName: string;
  status: 'pending' | 'in_transit' | 'completed' | 'cancelled';
  requestedBy: string;
  approvedBy?: string;
  approvedAt?: string;
  shippedAt?: string;
  receivedAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StockAdjustment {
  id: string;
  adjustmentNumber: string;
  productId: string;
  productName: string;
  productSku: string;
  warehouseId?: string;
  warehouseName?: string;
  adjustmentType: 'increase' | 'decrease' | 'set';
  quantity: number;
  previousStock: number;
  newStock: number;
  reason: string;
  notes?: string;
  createdBy: string;
  approvedBy?: string;
  approvedAt?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface StockLevel {
  id: string;
  productId: string;
  productName: string;
  productSku: string;
  warehouseId: string;
  warehouseName: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  minStock: number;
  maxStock?: number;
  reorderPoint: number;
  lastUpdated: string;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  customer: string;
  customerId: string;
  date: string;
  dueDate: string;
  amount: number;
  tax: number;
  discount: number;
  total: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  paymentMethod?: 'cash' | 'credit_card' | 'bank_transfer' | 'check' | 'other';
  paymentDate?: string;
  items: InvoiceItem[];
  notes?: string;
  terms?: string;
  shippingAddress?: string;
  billingAddress?: string;
  createdBy: string;
  updatedBy?: string;
}

export interface InvoiceItem {
  id: string;
  product: string;
  productId: string;
  sku: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  tax: number;
  total: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  taxId?: string;
  creditLimit?: number;
  paymentTerms?: string;
  totalOrders: number;
  totalRevenue: number;
  status: 'active' | 'inactive';
  customerType: 'individual' | 'business';
  industry?: string;
  website?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  customer: string;
  customerId: string;
  date: string;
  expectedDate?: string;
  amount: number;
  tax: number;
  discount: number;
  total: number;
  status: 'draft' | 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'unpaid' | 'partial' | 'paid';
  items: SalesOrderItem[];
  shippingAddress?: string;
  billingAddress?: string;
  shippingMethod?: string;
  shippingCost?: number;
  notes?: string;
  terms?: string;
  createdBy: string;
  updatedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SalesOrderItem {
  id: string;
  product: string;
  productId: string;
  sku: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  tax: number;
  total: number;
}

export interface Quotation {
  id: string;
  quotationNumber: string;
  customer: string;
  customerId: string;
  date: string;
  validUntil: string;
  amount: number;
  tax: number;
  discount: number;
  total: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired' | 'converted';
  items: QuotationItem[];
  shippingAddress?: string;
  billingAddress?: string;
  notes?: string;
  terms?: string;
  createdBy: string;
  updatedBy?: string;
  createdAt: string;
  updatedAt: string;
}

export interface QuotationItem {
  id: string;
  product: string;
  productId: string;
  sku: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  tax: number;
  total: number;
}

export interface Payment {
  id: string;
  paymentNumber: string;
  invoiceId?: string;
  invoiceNumber?: string;
  customer: string;
  customerId: string;
  amount: number;
  paymentMethod: 'cash' | 'credit_card' | 'bank_transfer' | 'check' | 'other';
  paymentDate: string;
  reference?: string;
  notes?: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface PurchasePayment {
  id: string;
  paymentNumber: string;
  purchaseOrderId?: string;
  purchaseOrderNumber?: string;
  vendor: string;
  vendorId: string;
  amount: number;
  paymentMethod: 'cash' | 'credit_card' | 'bank_transfer' | 'check' | 'wire_transfer' | 'other';
  paymentDate: string;
  dueDate?: string;
  reference?: string;
  checkNumber?: string;
  bankName?: string;
  accountNumber?: string;
  notes?: string;
  status: 'pending' | 'completed' | 'failed' | 'cancelled' | 'refunded';
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Return {
  id: string;
  returnNumber: string;
  invoiceId: string;
  invoiceNumber: string;
  customer: string;
  customerId: string;
  date: string;
  reason: string;
  amount: number;
  tax: number;
  total: number;
  status: 'pending' | 'approved' | 'rejected' | 'processed';
  items: ReturnItem[];
  notes?: string;
  approvedBy?: string;
  approvedAt?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReturnItem {
  id: string;
  product: string;
  productId: string;
  sku: string;
  description: string;
  quantity: number;
  unitPrice: number;
  reason: string;
  total: number;
}

export interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  taxId?: string;
  paymentTerms?: string;
  contactPerson?: string;
  totalOrders: number;
  totalSpent: number;
  status: 'active' | 'inactive';
  rating?: number;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseRequest {
  id: string;
  requestNumber: string;
  requestedBy: string;
  requestedById: string;
  department: string;
  date: string;
  requiredDate?: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  reason: string;
  amount: number;
  tax: number;
  discount: number;
  total: number;
  status: 'draft' | 'submitted' | 'pending_approval' | 'approved' | 'rejected' | 'converted' | 'cancelled';
  items: PurchaseRequestItem[];
  notes?: string;
  shippingAddress?: string;
  billingAddress?: string;
  approvedBy?: string;
  approvedById?: string;
  approvedAt?: string;
  rejectedBy?: string;
  rejectedById?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  convertedToOrderId?: string;
  convertedToOrderNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseRequestItem {
  id: string;
  product: string;
  productId: string;
  sku: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  tax: number;
  total: number;
  category?: string;
  supplier?: string;
  supplierId?: string;
  estimatedDelivery?: string;
}

export interface PurchaseOrder {
  id: string;
  orderNumber: string;
  requestId?: string;
  requestNumber?: string;
  vendor: string;
  vendorId: string;
  date: string;
  expectedDate?: string;
  deliveryDate?: string;
  amount: number;
  tax: number;
  discount: number;
  total: number;
  status: 'draft' | 'pending' | 'approved' | 'sent' | 'received' | 'partial_received' | 'cancelled';
  paymentStatus: 'unpaid' | 'partial' | 'paid';
  items: PurchaseOrderItem[];
  notes?: string;
  terms?: string;
  shippingAddress?: string;
  billingAddress?: string;
  shippingMethod?: string;
  shippingCost?: number;
  createdBy: string;
  approvedBy?: string;
  approvedById?: string;
  approvedAt?: string;
  sentAt?: string;
  receivedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PurchaseOrderItem {
  id: string;
  product: string;
  productId: string;
  sku: string;
  description: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  tax: number;
  total: number;
  receivedQuantity?: number;
  expectedDelivery?: string;
}

export interface Expense {
  id: string;
  expenseNumber?: string;
  category: string;
  subCategory?: string;
  description: string;
  amount: number;
  tax: number;
  discount?: number;
  total: number;
  date: string;
  dueDate?: string;
  status: 'pending' | 'approved' | 'paid' | 'rejected' | 'cancelled';
  paymentMethod?: 'cash' | 'credit_card' | 'bank_transfer' | 'check' | 'wire_transfer' | 'other';
  paymentDate?: string;
  receipt?: string;
  receiptNumber?: string;
  vendor?: string;
  vendorId?: string;
  department?: string;
  departmentId?: string;
  project?: string;
  projectId?: string;
  accountCode?: string;
  accountName?: string;
  costCenter?: string;
  budgetCode?: string;
  currency?: string;
  exchangeRate?: number;
  approvedBy?: string;
  approvedById?: string;
  approvedAt?: string;
  rejectedBy?: string;
  rejectedById?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  notes?: string;
  attachments?: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Revenue {
  id: string;
  revenueNumber?: string;
  source: string;
  category: string;
  subCategory?: string;
  description: string;
  amount: number;
  tax: number;
  discount?: number;
  total: number;
  date: string;
  dueDate?: string;
  status: 'pending' | 'confirmed' | 'received' | 'cancelled';
  paymentMethod?: 'cash' | 'credit_card' | 'bank_transfer' | 'check' | 'wire_transfer' | 'other';
  paymentDate?: string;
  customer?: string;
  customerId?: string;
  invoiceId?: string;
  invoiceNumber?: string;
  department?: string;
  departmentId?: string;
  project?: string;
  projectId?: string;
  accountCode?: string;
  accountName?: string;
  costCenter?: string;
  budgetCode?: string;
  currency?: string;
  exchangeRate?: number;
  notes?: string;
  attachments?: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface BalanceSheetAccount {
  id: string;
  accountCode: string;
  accountName: string;
  accountType: 'asset' | 'liability' | 'equity';
  category: string;
  subCategory?: string;
  parentAccountId?: string;
  balance: number;
  debitBalance?: number;
  creditBalance?: number;
  currency?: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProfitLossItem {
  id: string;
  accountCode: string;
  accountName: string;
  category: 'revenue' | 'expense' | 'cost_of_goods_sold' | 'operating_expense' | 'other_income' | 'other_expense';
  subCategory?: string;
  amount: number;
  period: string; // e.g., "2024-01"
  year: number;
  month?: number;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  reference?: string;
  description: string;
  entries: JournalEntryLine[];
  totalDebit: number;
  totalCredit: number;
  status: 'draft' | 'posted' | 'reversed' | 'cancelled';
  postedBy?: string;
  postedById?: string;
  postedAt?: string;
  reversedBy?: string;
  reversedById?: string;
  reversedAt?: string;
  reversalEntryId?: string;
  notes?: string;
  attachments?: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface JournalEntryLine {
  id: string;
  accountCode: string;
  accountName: string;
  description: string;
  debit: number;
  credit: number;
  costCenter?: string;
  projectId?: string;
  projectName?: string;
  departmentId?: string;
  departmentName?: string;
}

export interface ChartOfAccount {
  id: string;
  accountCode: string;
  accountName: string;
  accountType: 'asset' | 'liability' | 'equity' | 'revenue' | 'expense' | 'cost_of_goods_sold';
  category: string;
  subCategory?: string;
  parentAccountId?: string;
  parentAccountCode?: string;
  normalBalance: 'debit' | 'credit';
  currentBalance: number;
  openingBalance: number;
  currency?: string;
  description?: string;
  isActive: boolean;
  isSystemAccount: boolean;
  allowManualEntry: boolean;
  reconciliationRequired: boolean;
  taxCode?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GeneralLedgerEntry {
  id: string;
  entryNumber: string;
  journalEntryId?: string;
  journalEntryNumber?: string;
  accountCode: string;
  accountName: string;
  date: string;
  reference?: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
  costCenter?: string;
  projectId?: string;
  projectName?: string;
  departmentId?: string;
  departmentName?: string;
  source: 'manual' | 'invoice' | 'payment' | 'expense' | 'revenue' | 'purchase' | 'sale' | 'adjustment';
  sourceId?: string;
  sourceNumber?: string;
  createdBy: string;
  createdAt: string;
}

export interface AccountsPayable {
  id: string;
  invoiceNumber: string;
  vendor: string;
  vendorId: string;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  tax: number;
  discount: number;
  total: number;
  paidAmount: number;
  balance: number;
  status: 'open' | 'partial' | 'paid' | 'overdue' | 'cancelled';
  paymentTerms: string;
  purchaseOrderId?: string;
  purchaseOrderNumber?: string;
  accountCode: string;
  accountName: string;
  currency?: string;
  exchangeRate?: number;
  notes?: string;
  attachments?: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface AccountsReceivable {
  id: string;
  invoiceNumber: string;
  customer: string;
  customerId: string;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  tax: number;
  discount: number;
  total: number;
  paidAmount: number;
  balance: number;
  status: 'open' | 'partial' | 'paid' | 'overdue' | 'cancelled';
  paymentTerms: string;
  salesOrderId?: string;
  salesOrderNumber?: string;
  accountCode: string;
  accountName: string;
  currency?: string;
  exchangeRate?: number;
  notes?: string;
  attachments?: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface BankReconciliation {
  id: string;
  reconciliationNumber: string;
  bankAccountCode: string;
  bankAccountName: string;
  statementDate: string;
  statementBalance: number;
  bookBalance: number;
  reconciledBalance: number;
  outstandingDeposits: number;
  outstandingWithdrawals: number;
  bankCharges: number;
  bankInterest: number;
  items: BankReconciliationItem[];
  status: 'draft' | 'in_progress' | 'completed' | 'cancelled';
  completedBy?: string;
  completedById?: string;
  completedAt?: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface BankReconciliationItem {
  id: string;
  transactionDate: string;
  description: string;
  reference?: string;
  debit: number;
  credit: number;
  bankBalance: number;
  isReconciled: boolean;
  reconciledAt?: string;
  reconciledBy?: string;
  notes?: string;
}

export interface Budget {
  id: string;
  budgetNumber: string;
  name: string;
  description?: string;
  fiscalYear: number;
  period: string; // e.g., "2024-01"
  accountCode: string;
  accountName: string;
  departmentId?: string;
  departmentName?: string;
  projectId?: string;
  projectName?: string;
  budgetedAmount: number;
  actualAmount: number;
  variance: number;
  variancePercentage: number;
  status: 'draft' | 'approved' | 'active' | 'closed';
  approvedBy?: string;
  approvedById?: string;
  approvedAt?: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface TaxRecord {
  id: string;
  taxCode: string;
  taxName: string;
  taxType: 'sales' | 'purchase' | 'income' | 'payroll' | 'property' | 'other';
  rate: number;
  description?: string;
  isActive: boolean;
  effectiveFrom: string;
  effectiveTo?: string;
  accountCode: string;
  accountName: string;
  jurisdiction?: string;
  notes?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'planning' | 'in_progress' | 'on_hold' | 'completed' | 'cancelled';
  progress: number;
  startDate: string;
  endDate: string;
  budget?: number;
  actualCost?: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  manager: string;
  team: string[];
  client?: string;
  tasks: Task[];
  milestones?: Milestone[];
  notes?: string;
  tags?: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in_progress' | 'completed' | 'blocked';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignee: string;
  assigneeId: string;
  dueDate: string;
  estimatedHours?: number;
  actualHours?: number;
  projectId: string;
  dependencies?: string[];
  tags?: string[];
}

export interface Milestone {
  id: string;
  name: string;
  description?: string;
  dueDate: string;
  status: 'pending' | 'completed';
  projectId: string;
}

export interface Meeting {
  id: string;
  title: string;
  description?: string;
  startDate: string;
  endDate: string;
  location?: string;
  meetingType: 'team' | 'client' | 'project' | 'general' | 'other';
  projectId?: string;
  projectName?: string;
  organizer: string;
  organizerId: string;
  attendees: string[];
  attendeeIds: string[];
  status: 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  agenda?: string;
  notes?: string;
  recordingUrl?: string;
  attachments?: string[];
  reminderMinutes?: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Workflow {
  id: string;
  name: string;
  description?: string;
  projectId: string;
  projectName: string;
  stages: WorkflowStage[];
  currentStage: string;
  status: 'active' | 'completed' | 'on_hold' | 'cancelled';
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkflowStage {
  id: string;
  name: string;
  description?: string;
  order: number;
  status: 'pending' | 'in_progress' | 'completed' | 'blocked';
  assignedTo?: string;
  assignedToId?: string;
  dueDate?: string;
  completedAt?: string;
  tasks: string[]; // Task IDs
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  source: string;
  value: number;
  probability: number; // 0-100
  expectedCloseDate?: string;
  assignedTo?: string;
  assignedToId?: string;
  notes?: string;
  tags?: string[];
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  website?: string;
  industry?: string;
  createdAt: string;
  updatedAt: string;
}

export interface FollowUp {
  id: string;
  leadId?: string;
  customerId?: string;
  leadName?: string;
  customerName?: string;
  type: 'call' | 'email' | 'meeting' | 'task' | 'note' | 'other';
  subject: string;
  description?: string;
  scheduledDate: string;
  completedDate?: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'overdue';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignedTo?: string;
  assignedToId?: string;
  reminderMinutes?: number;
  outcome?: string;
  notes?: string;
  attachments?: string[];
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Activity {
  id: string;
  leadId?: string;
  customerId?: string;
  leadName?: string;
  customerName?: string;
  type: 'call' | 'email' | 'meeting' | 'task' | 'note' | 'document' | 'other';
  subject: string;
  description?: string;
  date: string;
  duration?: number; // in minutes
  direction?: 'inbound' | 'outbound';
  status: 'completed' | 'pending' | 'cancelled';
  assignedTo?: string;
  assignedToId?: string;
  outcome?: string;
  notes?: string;
  attachments?: string[];
  relatedTo?: string; // Related entity ID
  relatedType?: string; // Related entity type
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface Opportunity {
  id: string;
  name: string;
  leadId?: string;
  customerId?: string;
  leadName?: string;
  customerName?: string;
  value: number;
  probability: number; // 0-100
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  expectedCloseDate: string;
  actualCloseDate?: string;
  source: string;
  assignedTo?: string;
  assignedToId?: string;
  description?: string;
  notes?: string;
  tags?: string[];
  products?: string[];
  competitors?: string[];
  winReason?: string;
  lossReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Deal {
  id: string;
  name: string;
  opportunityId?: string;
  customerId: string;
  customerName: string;
  value: number;
  stage: 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';
  probability: number; // 0-100
  expectedCloseDate: string;
  actualCloseDate?: string;
  assignedTo?: string;
  assignedToId?: string;
  description?: string;
  notes?: string;
  tags?: string[];
  products?: string[];
  competitors?: string[];
  winReason?: string;
  lossReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  manager: string;
  managerId: string;
  employeeCount: number;
  budget?: number;
  location?: string;
  description?: string;
  parentDepartment?: string;
  status: 'active' | 'inactive';
}

export interface Attendance {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  checkIn?: string;
  checkOut?: string;
  breakStart?: string;
  breakEnd?: string;
  totalHours: number;
  overtimeHours: number;
  status: 'present' | 'absent' | 'late' | 'half_day' | 'leave' | 'holiday';
  leaveType?: 'sick' | 'vacation' | 'personal' | 'maternity' | 'paternity' | 'unpaid';
  notes?: string;
  approvedBy?: string;
  approvedAt?: string;
  location?: string;
  ipAddress?: string;
  device?: string;
}

export interface Payroll {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  department: string;
  position: string;
  payPeriod: string; // e.g., "2024-01"
  payDate: string;
  baseSalary: number;
  hoursWorked: number;
  overtimeHours: number;
  overtimePay: number;
  bonuses: number;
  allowances: number;
  deductions: number;
  tax: number;
  socialSecurity: number;
  healthInsurance: number;
  retirement: number;
  grossPay: number;
  netPay: number;
  status: 'draft' | 'pending' | 'approved' | 'paid' | 'cancelled';
  paymentMethod?: 'bank_transfer' | 'check' | 'cash' | 'direct_deposit';
  paymentDate?: string;
  bankAccount?: string;
  notes?: string;
  createdBy: string;
  approvedBy?: string;
  approvedAt?: string;
}

export interface HRRole {
  id: string;
  name: string;
  code: string;
  department: string;
  description?: string;
  baseSalary: number;
  minSalary?: number;
  maxSalary?: number;
  responsibilities?: string[];
  requirements?: string[];
  skills?: string[];
  employeeCount: number;
  status: 'active' | 'inactive' | 'archived';
  createdAt: string;
  updatedAt: string;
}
