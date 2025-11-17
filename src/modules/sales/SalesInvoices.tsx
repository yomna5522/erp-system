import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  FileText,
  Users,
  TrendingUp,
  DollarSign,
  Mail,
  Phone,
  Download,
  Eye,
  ShoppingCart,
  FileCheck,
  CreditCard,
  RotateCcw,
  Printer,
} from "lucide-react";
import {
  mockInvoices,
  mockCustomers,
  mockSalesOrders,
  mockQuotations,
  mockPayments,
  mockReturns,
} from "../../utils/mockData";
import type {
  Invoice,
  Customer,
  SalesOrder,
  Quotation,
  Payment,
  Return,
} from "../../types";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { InvoiceForm } from "./forms/InvoiceForm";
import { CustomerForm } from "./forms/CustomerForm";
import { SalesOrderForm } from "./forms/SalesOrderForm";
import { QuotationForm } from "./forms/QuotationForm";
import { PaymentForm } from "./forms/PaymentForm";
import { ReturnForm } from "./forms/ReturnForm";
import { useNotifications } from "../../contexts/NotificationContext";
import { Button } from "../../components/common/Button";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import { Pagination } from "../../components/common/Pagination";
import { TabSlider } from "../../components/common/TabSlider";
import { PrintView } from "../../components/common/PrintView";
import { InvoicePrint } from "../../components/print/InvoicePrint";
import { QuotationPrint } from "../../components/print/QuotationPrint";

type TabType =
  | "invoices"
  | "customers"
  | "orders"
  | "quotations"
  | "payments"
  | "returns"
  | "analytics";

export const SalesInvoices = () => {
  const { success, error } = useNotifications();
  const [activeTab, setActiveTab] = useState<TabType>("invoices");
  const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [salesOrders, setSalesOrders] = useState<SalesOrder[]>(mockSalesOrders);
  const [quotations, setQuotations] = useState<Quotation[]>(mockQuotations);
  const [payments, setPayments] = useState<Payment[]>(mockPayments);
  const [returns, setReturns] = useState<Return[]>(mockReturns);
  const [searchQuery, setSearchQuery] = useState("");

  // Pagination states
  const [invoicesPage, setInvoicesPage] = useState(1);
  const [customersPage, setCustomersPage] = useState(1);
  const [ordersPage, setOrdersPage] = useState(1);
  const [quotationsPage, setQuotationsPage] = useState(1);
  const [paymentsPage, setPaymentsPage] = useState(1);
  const [returnsPage, setReturnsPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Form states
  const [isInvoiceFormOpen, setIsInvoiceFormOpen] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [isCustomerFormOpen, setIsCustomerFormOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(
    null
  );
  const [isSalesOrderFormOpen, setIsSalesOrderFormOpen] = useState(false);
  const [selectedSalesOrder, setSelectedSalesOrder] =
    useState<SalesOrder | null>(null);
  const [isQuotationFormOpen, setIsQuotationFormOpen] = useState(false);
  const [selectedQuotation, setSelectedQuotation] = useState<Quotation | null>(
    null
  );
  const [isPaymentFormOpen, setIsPaymentFormOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
  const [isReturnFormOpen, setIsReturnFormOpen] = useState(false);
  const [selectedReturn, setSelectedReturn] = useState<Return | null>(null);
  const [isPrintViewOpen, setIsPrintViewOpen] = useState(false);
  const [printType, setPrintType] = useState<"invoice" | "quotation" | null>(
    null
  );
  const [selectedPrintItem, setSelectedPrintItem] = useState<
    Invoice | Quotation | null
  >(null);

  // Confirm modal state
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: "invoice" | "customer" | "order" | "quotation" | "payment" | "return";
    id: string;
    name: string;
  }>({
    isOpen: false,
    type: "invoice",
    id: "",
    name: "",
  });

  const tabs = [
    {
      id: "invoices" as TabType,
      label: "Invoices",
      icon: FileText,
      count: invoices.length,
    },
    {
      id: "customers" as TabType,
      label: "Customers",
      icon: Users,
      count: customers.length,
    },
    {
      id: "orders" as TabType,
      label: "Sales Orders",
      icon: ShoppingCart,
      count: salesOrders.length,
    },
    {
      id: "quotations" as TabType,
      label: "Quotations",
      icon: FileCheck,
      count: quotations.length,
    },
    {
      id: "payments" as TabType,
      label: "Payments",
      icon: CreditCard,
      count: payments.length,
    },
    {
      id: "returns" as TabType,
      label: "Returns",
      icon: RotateCcw,
      count: returns.length,
    },
    { id: "analytics" as TabType, label: "Analytics", icon: TrendingUp },
  ];

  const salesData = [
    { month: "Jan", sales: 45000 },
    { month: "Feb", sales: 52000 },
    { month: "Mar", sales: 48000 },
    { month: "Apr", sales: 61000 },
    { month: "May", sales: 55000 },
    { month: "Jun", sales: 67000 },
  ];

  const statusData = [
    {
      name: "Paid",
      value: invoices.filter((inv) => inv.status === "paid").length,
    },
    {
      name: "Sent",
      value: invoices.filter((inv) => inv.status === "sent").length,
    },
    {
      name: "Overdue",
      value: invoices.filter((inv) => inv.status === "overdue").length,
    },
    {
      name: "Draft",
      value: invoices.filter((inv) => inv.status === "draft").length,
    },
  ];

  const COLORS = ["#10b981", "#3b82f6", "#ef4444", "#6b7280"];

  // Filter functions
  const filteredInvoices = invoices.filter(
    (inv) =>
      inv.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inv.customer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCustomers = customers.filter(
    (cust) =>
      cust.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cust.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cust.company?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSalesOrders = salesOrders.filter(
    (order) =>
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredQuotations = quotations.filter(
    (quo) =>
      quo.quotationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quo.customer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPayments = payments.filter(
    (pay) =>
      pay.paymentNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pay.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pay.invoiceNumber?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredReturns = returns.filter(
    (ret) =>
      ret.returnNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ret.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ret.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination calculations
  const getPaginatedData = <T,>(data: T[], page: number, perPage: number) => {
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    return data.slice(startIndex, endIndex);
  };

  const getTotalPages = (dataLength: number, perPage: number) => {
    return Math.ceil(dataLength / perPage) || 1;
  };

  // Reset page when search changes
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setInvoicesPage(1);
    setCustomersPage(1);
    setOrdersPage(1);
    setQuotationsPage(1);
    setPaymentsPage(1);
    setReturnsPage(1);
  };

  // Reset page when tab changes
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setInvoicesPage(1);
    setCustomersPage(1);
    setOrdersPage(1);
    setQuotationsPage(1);
    setPaymentsPage(1);
    setReturnsPage(1);
  };

  // Paginated data
  const paginatedInvoices = getPaginatedData(
    filteredInvoices,
    invoicesPage,
    itemsPerPage
  );
  const paginatedCustomers = getPaginatedData(
    filteredCustomers,
    customersPage,
    itemsPerPage
  );
  const paginatedSalesOrders = getPaginatedData(
    filteredSalesOrders,
    ordersPage,
    itemsPerPage
  );
  const paginatedQuotations = getPaginatedData(
    filteredQuotations,
    quotationsPage,
    itemsPerPage
  );
  const paginatedPayments = getPaginatedData(
    filteredPayments,
    paymentsPage,
    itemsPerPage
  );
  const paginatedReturns = getPaginatedData(
    filteredReturns,
    returnsPage,
    itemsPerPage
  );

  // Delete handler
  const handleDelete = (
    id: string,
    type: "invoice" | "customer" | "order" | "quotation" | "payment" | "return",
    name: string
  ) => {
    setConfirmModal({ isOpen: true, type, id, name });
  };

  const confirmDelete = () => {
    try {
      const { type, id } = confirmModal;
      if (type === "invoice") {
        setInvoices(invoices.filter((i) => i.id !== id));
        success("Invoice Deleted", `${confirmModal.name} has been removed.`);
      } else if (type === "customer") {
        setCustomers(customers.filter((c) => c.id !== id));
        success("Customer Deleted", `${confirmModal.name} has been removed.`);
      } else if (type === "order") {
        setSalesOrders(salesOrders.filter((o) => o.id !== id));
        success(
          "Sales Order Deleted",
          `${confirmModal.name} has been removed.`
        );
      } else if (type === "quotation") {
        setQuotations(quotations.filter((q) => q.id !== id));
        success("Quotation Deleted", `${confirmModal.name} has been removed.`);
      } else if (type === "payment") {
        setPayments(payments.filter((p) => p.id !== id));
        success("Payment Deleted", `${confirmModal.name} has been removed.`);
      } else if (type === "return") {
        setReturns(returns.filter((r) => r.id !== id));
        success("Return Deleted", `${confirmModal.name} has been removed.`);
      }
      setConfirmModal({ isOpen: false, type: "invoice", id: "", name: "" });
    } catch (err) {
      error("Delete Failed", "Failed to delete item. Please try again.");
    }
  };

  // Save handlers
  const handleSaveInvoice = (invoiceData: Omit<Invoice, "id">) => {
    if (selectedInvoice) {
      setInvoices(
        invoices.map((i) =>
          i.id === selectedInvoice.id
            ? { ...selectedInvoice, ...invoiceData }
            : i
        )
      );
      success("Invoice Updated", "Invoice has been updated successfully.");
    } else {
      const newInvoice: Invoice = {
        ...invoiceData,
        id: Date.now().toString(),
      };
      setInvoices([...invoices, newInvoice]);
      success("Invoice Created", "Invoice has been created successfully.");
    }
    setSelectedInvoice(null);
    setIsInvoiceFormOpen(false);
  };

  const handleSaveCustomer = (
    customerData: Omit<
      Customer,
      "id" | "totalOrders" | "totalRevenue" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedCustomer) {
      setCustomers(
        customers.map((c) =>
          c.id === selectedCustomer.id
            ? {
                ...selectedCustomer,
                ...customerData,
                updatedAt: new Date().toISOString(),
              }
            : c
        )
      );
      success("Customer Updated", "Customer has been updated successfully.");
    } else {
      const newCustomer: Customer = {
        ...customerData,
        id: Date.now().toString(),
        totalOrders: 0,
        totalRevenue: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCustomers([...customers, newCustomer]);
      success("Customer Created", "Customer has been created successfully.");
    }
    setSelectedCustomer(null);
    setIsCustomerFormOpen(false);
  };

  const handleSaveSalesOrder = (
    orderData: Omit<
      SalesOrder,
      "id" | "orderNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedSalesOrder) {
      setSalesOrders(
        salesOrders.map((o) =>
          o.id === selectedSalesOrder.id
            ? {
                ...selectedSalesOrder,
                ...orderData,
                updatedAt: new Date().toISOString(),
              }
            : o
        )
      );
      success(
        "Sales Order Updated",
        "Sales order has been updated successfully."
      );
    } else {
      const newOrder: SalesOrder = {
        ...orderData,
        id: Date.now().toString(),
        orderNumber: `SO-${new Date().getFullYear()}-${String(
          Math.floor(Math.random() * 10000)
        ).padStart(4, "0")}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setSalesOrders([...salesOrders, newOrder]);
      success(
        "Sales Order Created",
        "Sales order has been created successfully."
      );
    }
    setSelectedSalesOrder(null);
    setIsSalesOrderFormOpen(false);
  };

  const handleSaveQuotation = (
    quotationData: Omit<
      Quotation,
      "id" | "quotationNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedQuotation) {
      setQuotations(
        quotations.map((q) =>
          q.id === selectedQuotation.id
            ? {
                ...selectedQuotation,
                ...quotationData,
                updatedAt: new Date().toISOString(),
              }
            : q
        )
      );
      success("Quotation Updated", "Quotation has been updated successfully.");
    } else {
      const newQuotation: Quotation = {
        ...quotationData,
        id: Date.now().toString(),
        quotationNumber: `QUO-${new Date().getFullYear()}-${String(
          Math.floor(Math.random() * 10000)
        ).padStart(4, "0")}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setQuotations([...quotations, newQuotation]);
      success("Quotation Created", "Quotation has been created successfully.");
    }
    setSelectedQuotation(null);
    setIsQuotationFormOpen(false);
  };

  const handleSavePayment = (
    paymentData: Omit<
      Payment,
      "id" | "paymentNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedPayment) {
      setPayments(
        payments.map((p) =>
          p.id === selectedPayment.id
            ? {
                ...selectedPayment,
                ...paymentData,
                updatedAt: new Date().toISOString(),
              }
            : p
        )
      );
      success("Payment Updated", "Payment has been updated successfully.");
    } else {
      const newPayment: Payment = {
        ...paymentData,
        id: Date.now().toString(),
        paymentNumber: `PAY-${new Date().getFullYear()}-${String(
          Math.floor(Math.random() * 10000)
        ).padStart(4, "0")}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setPayments([...payments, newPayment]);
      success("Payment Recorded", "Payment has been recorded successfully.");
    }
    setSelectedPayment(null);
    setIsPaymentFormOpen(false);
  };

  const handleSaveReturn = (
    returnData: Omit<Return, "id" | "returnNumber" | "createdAt" | "updatedAt">
  ) => {
    if (selectedReturn) {
      setReturns(
        returns.map((r) =>
          r.id === selectedReturn.id
            ? {
                ...selectedReturn,
                ...returnData,
                updatedAt: new Date().toISOString(),
              }
            : r
        )
      );
      success("Return Updated", "Return has been updated successfully.");
    } else {
      const newReturn: Return = {
        ...returnData,
        id: Date.now().toString(),
        returnNumber: `RET-${new Date().getFullYear()}-${String(
          Math.floor(Math.random() * 10000)
        ).padStart(4, "0")}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setReturns([...returns, newReturn]);
      success("Return Created", "Return has been created successfully.");
    }
    setSelectedReturn(null);
    setIsReturnFormOpen(false);
  };

  // Edit handlers
  const handleEditInvoice = (invoice: Invoice) => {
    setSelectedInvoice(invoice);
    setIsInvoiceFormOpen(true);
  };

  const handleEditCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsCustomerFormOpen(true);
  };

  const handleEditSalesOrder = (order: SalesOrder) => {
    setSelectedSalesOrder(order);
    setIsSalesOrderFormOpen(true);
  };

  const handleEditQuotation = (quotation: Quotation) => {
    setSelectedQuotation(quotation);
    setIsQuotationFormOpen(true);
  };

  const handleEditPayment = (payment: Payment) => {
    setSelectedPayment(payment);
    setIsPaymentFormOpen(true);
  };

  const handleEditReturn = (returnItem: Return) => {
    setSelectedReturn(returnItem);
    setIsReturnFormOpen(true);
  };

  // Stats
  const getStats = () => {
    const totalRevenue = invoices.reduce((sum, inv) => sum + inv.total, 0);
    const paidInvoices = invoices.filter((inv) => inv.status === "paid").length;
    const pendingAmount = invoices
      .filter((inv) => inv.status !== "paid" && inv.status !== "cancelled")
      .reduce((sum, inv) => sum + inv.total, 0);
    const totalPayments = payments.reduce((sum, pay) => sum + pay.amount, 0);
    const totalReturns = returns.reduce((sum, ret) => sum + ret.total, 0);
    const activeCustomers = customers.filter(
      (c) => c.status === "active"
    ).length;
    return {
      totalRevenue,
      paidInvoices,
      pendingAmount,
      totalPayments,
      totalReturns,
      activeCustomers,
    };
  };

  const stats = getStats();
  const customerOptions = customers.map((c) => ({ id: c.id, name: c.name }));

  return (
    <div className="space-y-6 mt-6 animate-in fade-in duration-300">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">Sales & Invoices</h1>
            <p className="text-primary-100 mt-1">
              Comprehensive sales management system with invoicing, orders, and
              payments
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => {
                setSelectedInvoice(null);
                setIsInvoiceFormOpen(true);
              }}
              variant="secondary"
              className="bg-white text-primary-600 hover:bg-primary-50"
            >
              <Plus size={20} />
              Create Invoice
            </Button>
            <Button
              onClick={() => {
                setSelectedCustomer(null);
                setIsCustomerFormOpen(true);
              }}
              variant="secondary"
              className="bg-white text-primary-600 hover:bg-primary-50"
            >
              <Plus size={20} />
              Add Customer
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalRevenue.toLocaleString()}
                </p>
              </div>
              <DollarSign className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Paid Invoices</p>
                <p className="text-2xl font-bold mt-1">{stats.paidInvoices}</p>
              </div>
              <FileText className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Pending Amount</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.pendingAmount.toLocaleString()}
                </p>
              </div>
              <TrendingUp className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Payments</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalPayments.toLocaleString()}
                </p>
              </div>
              <CreditCard className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Returns</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalReturns.toLocaleString()}
                </p>
              </div>
              <RotateCcw className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Active Customers</p>
                <p className="text-2xl font-bold mt-1">
                  {stats.activeCustomers}
                </p>
              </div>
              <Users className="text-primary-200" size={32} />
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <TabSlider>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-primary-500 text-primary-600 dark:text-primary-400"
                      : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                  {tab.count !== undefined && (
                    <span className="ml-1 px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </TabSlider>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Invoices Tab */}
          {activeTab === "invoices" && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search by invoice number or customer..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
                <Button
                  onClick={() => {
                    setSelectedInvoice(null);
                    setIsInvoiceFormOpen(true);
                  }}
                  variant="primary"
                >
                  <Plus size={20} />
                  Create Invoice
                </Button>
              </div>

              {filteredInvoices.length === 0 ? (
                <div className="text-center py-12">
                  <FileText className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600 dark:text-gray-400">
                    No invoices found
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {paginatedInvoices.map((invoice) => (
                      <div
                        key={invoice.id}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800 group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center">
                                <FileText
                                  className="text-primary-600 dark:text-primary-400"
                                  size={20}
                                />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                  {invoice.invoiceNumber}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  {invoice.customer}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedPrintItem(invoice);
                                setPrintType("invoice");
                                setIsPrintViewOpen(true);
                              }}
                              className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                              title="Print Invoice"
                            >
                              <Printer size={18} />
                            </button>
                            <button
                              onClick={() => handleEditInvoice(invoice)}
                              className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                              title="Edit Invoice"
                            >
                              <Edit size={18} />
                            </button>
                            <button
                              onClick={() =>
                                handleDelete(
                                  invoice.id,
                                  "invoice",
                                  invoice.invoiceNumber
                                )
                              }
                              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              title="Delete Invoice"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              Amount:
                            </span>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              ${invoice.total.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              Date:
                            </span>
                            <span className="text-gray-900 dark:text-white">
                              {invoice.date}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              Due Date:
                            </span>
                            <span className="text-gray-900 dark:text-white">
                              {invoice.dueDate}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                          <span
                            className={`px-3 py-1 text-xs font-semibold rounded-full ${
                              invoice.status === "paid"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                : invoice.status === "sent"
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                : invoice.status === "overdue"
                                ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                            }`}
                          >
                            {invoice.status}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              className="p-1.5 text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                              title="View"
                            >
                              <Eye size={16} />
                            </button>
                            <button
                              className="p-1.5 text-gray-600 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 transition-colors"
                              title="Download"
                            >
                              <Download size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {filteredInvoices.length > itemsPerPage && (
                    <Pagination
                      currentPage={invoicesPage}
                      totalPages={getTotalPages(
                        filteredInvoices.length,
                        itemsPerPage
                      )}
                      onPageChange={setInvoicesPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredInvoices.length}
                      showItemsPerPage={true}
                      onItemsPerPageChange={setItemsPerPage}
                    />
                  )}
                </>
              )}
            </div>
          )}

          {/* Customers Tab */}
          {activeTab === "customers" && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search customers..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
                <Button
                  onClick={() => {
                    setSelectedCustomer(null);
                    setIsCustomerFormOpen(true);
                  }}
                  variant="primary"
                >
                  <Plus size={20} />
                  Add Customer
                </Button>
              </div>

              {filteredCustomers.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600 dark:text-gray-400">
                    No customers found
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {paginatedCustomers.map((customer) => (
                      <div
                        key={customer.id}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800 group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg">
                              {customer.name.charAt(0)}
                            </div>
                            <div>
                              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                {customer.name}
                              </h3>
                              {customer.company && (
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  {customer.company}
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleEditCustomer(customer)}
                              className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                              title="Edit Customer"
                            >
                              <Edit size={18} />
                            </button>
                            <button
                              onClick={() =>
                                handleDelete(
                                  customer.id,
                                  "customer",
                                  customer.name
                                )
                              }
                              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              title="Delete Customer"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <Mail size={14} />
                            <span className="truncate">{customer.email}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <Phone size={14} />
                            <span>{customer.phone}</span>
                          </div>
                          {customer.address && (
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {customer.address}
                              {customer.city && `, ${customer.city}`}
                              {customer.state && `, ${customer.state}`}
                            </div>
                          )}
                        </div>

                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-600 dark:text-gray-400">
                              Total Orders:
                            </span>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              {customer.totalOrders}
                            </span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              Total Revenue:
                            </span>
                            <span className="font-semibold text-primary-600 dark:text-primary-400">
                              ${customer.totalRevenue.toLocaleString()}
                            </span>
                          </div>
                          <div className="mt-2">
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                customer.status === "active"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                  : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                              }`}
                            >
                              {customer.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {filteredCustomers.length > itemsPerPage && (
                    <Pagination
                      currentPage={customersPage}
                      totalPages={getTotalPages(
                        filteredCustomers.length,
                        itemsPerPage
                      )}
                      onPageChange={setCustomersPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredCustomers.length}
                      showItemsPerPage={true}
                      onItemsPerPageChange={setItemsPerPage}
                    />
                  )}
                </>
              )}
            </div>
          )}

          {/* Sales Orders Tab */}
          {activeTab === "orders" && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search by order number or customer..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
                <Button
                  onClick={() => {
                    setSelectedSalesOrder(null);
                    setIsSalesOrderFormOpen(true);
                  }}
                  variant="primary"
                >
                  <Plus size={20} />
                  Create Order
                </Button>
              </div>

              {filteredSalesOrders.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart
                    className="mx-auto text-gray-400 mb-4"
                    size={48}
                  />
                  <p className="text-gray-600 dark:text-gray-400">
                    No sales orders found
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Order Number
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Customer
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Total
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Payment
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {paginatedSalesOrders.map((order) => (
                        <tr
                          key={order.id}
                          className="hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                            {order.orderNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {order.customer}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {new Date(order.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">
                            ${order.total.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                order.status === "delivered"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                  : order.status === "shipped"
                                  ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                  : order.status === "processing"
                                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                  : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                              }`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                order.paymentStatus === "paid"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                  : order.paymentStatus === "partial"
                                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                  : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                              }`}
                            >
                              {order.paymentStatus}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleEditSalesOrder(order)}
                                className="text-primary-600 hover:text-primary-900 dark:text-primary-400"
                              >
                                <Edit size={18} />
                              </button>
                              <button
                                onClick={() =>
                                  handleDelete(
                                    order.id,
                                    "order",
                                    order.orderNumber
                                  )
                                }
                                className="text-red-600 hover:text-red-900 dark:text-red-400"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredSalesOrders.length > itemsPerPage && (
                    <Pagination
                      currentPage={ordersPage}
                      totalPages={getTotalPages(
                        filteredSalesOrders.length,
                        itemsPerPage
                      )}
                      onPageChange={setOrdersPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredSalesOrders.length}
                      showItemsPerPage={true}
                      onItemsPerPageChange={setItemsPerPage}
                    />
                  )}
                </div>
              )}
            </div>
          )}

          {/* Quotations Tab */}
          {activeTab === "quotations" && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search by quotation number or customer..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
                <Button
                  onClick={() => {
                    setSelectedQuotation(null);
                    setIsQuotationFormOpen(true);
                  }}
                  variant="primary"
                >
                  <Plus size={20} />
                  Create Quotation
                </Button>
              </div>

              {filteredQuotations.length === 0 ? (
                <div className="text-center py-12">
                  <FileCheck className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600 dark:text-gray-400">
                    No quotations found
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {paginatedQuotations.map((quotation) => (
                      <div
                        key={quotation.id}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800 group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                                <FileCheck
                                  className="text-blue-600 dark:text-blue-400"
                                  size={20}
                                />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                  {quotation.quotationNumber}
                                </h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  {quotation.customer}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedPrintItem(quotation);
                                setPrintType("quotation");
                                setIsPrintViewOpen(true);
                              }}
                              className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                              title="Print Quotation"
                            >
                              <Printer size={18} />
                            </button>
                            <button
                              onClick={() => handleEditQuotation(quotation)}
                              className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                              title="Edit Quotation"
                            >
                              <Edit size={18} />
                            </button>
                            <button
                              onClick={() =>
                                handleDelete(
                                  quotation.id,
                                  "quotation",
                                  quotation.quotationNumber
                                )
                              }
                              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              title="Delete Quotation"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>

                        <div className="space-y-2 mb-4">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              Amount:
                            </span>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              ${quotation.total.toLocaleString()}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              Date:
                            </span>
                            <span className="text-gray-900 dark:text-white">
                              {new Date(quotation.date).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">
                              Valid Until:
                            </span>
                            <span className="text-gray-900 dark:text-white">
                              {new Date(
                                quotation.validUntil
                              ).toLocaleDateString()}
                            </span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                          <span
                            className={`px-3 py-1 text-xs font-semibold rounded-full ${
                              quotation.status === "accepted"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                : quotation.status === "sent"
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                : quotation.status === "expired"
                                ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                : quotation.status === "converted"
                                ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                                : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                            }`}
                          >
                            {quotation.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  {filteredQuotations.length > itemsPerPage && (
                    <Pagination
                      currentPage={quotationsPage}
                      totalPages={getTotalPages(
                        filteredQuotations.length,
                        itemsPerPage
                      )}
                      onPageChange={setQuotationsPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredQuotations.length}
                      showItemsPerPage={true}
                      onItemsPerPageChange={setItemsPerPage}
                    />
                  )}
                </>
              )}
            </div>
          )}

          {/* Payments Tab */}
          {activeTab === "payments" && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search by payment number, customer, or invoice..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
                <Button
                  onClick={() => {
                    setSelectedPayment(null);
                    setIsPaymentFormOpen(true);
                  }}
                  variant="primary"
                >
                  <Plus size={20} />
                  Record Payment
                </Button>
              </div>

              {filteredPayments.length === 0 ? (
                <div className="text-center py-12">
                  <CreditCard
                    className="mx-auto text-gray-400 mb-4"
                    size={48}
                  />
                  <p className="text-gray-600 dark:text-gray-400">
                    No payments found
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Payment Number
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Invoice
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Customer
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Method
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {paginatedPayments.map((payment) => (
                        <tr
                          key={payment.id}
                          className="hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                            {payment.paymentNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {payment.invoiceNumber || "N/A"}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {payment.customer}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">
                            ${payment.amount.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {payment.paymentMethod.replace("_", " ")}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {new Date(payment.paymentDate).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                payment.status === "completed"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                  : payment.status === "pending"
                                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                  : payment.status === "failed"
                                  ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                  : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                              }`}
                            >
                              {payment.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleEditPayment(payment)}
                                className="text-primary-600 hover:text-primary-900 dark:text-primary-400"
                              >
                                <Edit size={18} />
                              </button>
                              <button
                                onClick={() =>
                                  handleDelete(
                                    payment.id,
                                    "payment",
                                    payment.paymentNumber
                                  )
                                }
                                className="text-red-600 hover:text-red-900 dark:text-red-400"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredPayments.length > itemsPerPage && (
                    <Pagination
                      currentPage={paymentsPage}
                      totalPages={getTotalPages(
                        filteredPayments.length,
                        itemsPerPage
                      )}
                      onPageChange={setPaymentsPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredPayments.length}
                      showItemsPerPage={true}
                      onItemsPerPageChange={setItemsPerPage}
                    />
                  )}
                </div>
              )}
            </div>
          )}

          {/* Returns Tab */}
          {activeTab === "returns" && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search by return number, customer, or invoice..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
                <Button
                  onClick={() => {
                    setSelectedReturn(null);
                    setIsReturnFormOpen(true);
                  }}
                  variant="primary"
                >
                  <Plus size={20} />
                  Create Return
                </Button>
              </div>

              {filteredReturns.length === 0 ? (
                <div className="text-center py-12">
                  <RotateCcw className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600 dark:text-gray-400">
                    No returns found
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Return Number
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Invoice
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Customer
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Reason
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Amount
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {paginatedReturns.map((returnItem) => (
                        <tr
                          key={returnItem.id}
                          className="hover:bg-gray-50 dark:hover:bg-gray-700"
                        >
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                            {returnItem.returnNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {returnItem.invoiceNumber}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {returnItem.customer}
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
                            {returnItem.reason}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-red-600 dark:text-red-400">
                            ${returnItem.total.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                            {new Date(returnItem.date).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                returnItem.status === "processed"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                  : returnItem.status === "approved"
                                  ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                  : returnItem.status === "rejected"
                                  ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                  : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              }`}
                            >
                              {returnItem.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleEditReturn(returnItem)}
                                className="text-primary-600 hover:text-primary-900 dark:text-primary-400"
                              >
                                <Edit size={18} />
                              </button>
                              <button
                                onClick={() =>
                                  handleDelete(
                                    returnItem.id,
                                    "return",
                                    returnItem.returnNumber
                                  )
                                }
                                className="text-red-600 hover:text-red-900 dark:text-red-400"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {filteredReturns.length > itemsPerPage && (
                    <Pagination
                      currentPage={returnsPage}
                      totalPages={getTotalPages(
                        filteredReturns.length,
                        itemsPerPage
                      )}
                      onPageChange={setReturnsPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredReturns.length}
                      showItemsPerPage={true}
                      onItemsPerPageChange={setItemsPerPage}
                    />
                  )}
                </div>
              )}
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Sales Overview
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="sales"
                      stroke="#0ea5e9"
                      strokeWidth={2}
                      name="Sales ($)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div>
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  Invoice Status Distribution
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={statusData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }: any) =>
                        `${name}: ${(percent * 100).toFixed(0)}%`
                      }
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusData.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Forms */}
      <InvoiceForm
        isOpen={isInvoiceFormOpen}
        onClose={() => {
          setIsInvoiceFormOpen(false);
          setSelectedInvoice(null);
        }}
        invoice={selectedInvoice}
        onSave={handleSaveInvoice}
        customers={Array.from(new Set(invoices.map((inv) => inv.customer)))}
      />

      <CustomerForm
        isOpen={isCustomerFormOpen}
        onClose={() => {
          setIsCustomerFormOpen(false);
          setSelectedCustomer(null);
        }}
        customer={selectedCustomer}
        onSave={handleSaveCustomer}
      />

      <SalesOrderForm
        isOpen={isSalesOrderFormOpen}
        onClose={() => {
          setIsSalesOrderFormOpen(false);
          setSelectedSalesOrder(null);
        }}
        order={selectedSalesOrder}
        onSave={handleSaveSalesOrder}
        customers={customerOptions}
      />

      <QuotationForm
        isOpen={isQuotationFormOpen}
        onClose={() => {
          setIsQuotationFormOpen(false);
          setSelectedQuotation(null);
        }}
        quotation={selectedQuotation}
        onSave={handleSaveQuotation}
        customers={customerOptions}
      />

      <PaymentForm
        isOpen={isPaymentFormOpen}
        onClose={() => {
          setIsPaymentFormOpen(false);
          setSelectedPayment(null);
        }}
        payment={selectedPayment}
        onSave={handleSavePayment}
        customers={customerOptions}
        invoices={invoices.map((inv) => ({
          id: inv.id,
          invoiceNumber: inv.invoiceNumber,
          customerId: inv.customerId,
          total: inv.total,
          status: inv.status,
        }))}
      />

      <ReturnForm
        isOpen={isReturnFormOpen}
        onClose={() => {
          setIsReturnFormOpen(false);
          setSelectedReturn(null);
        }}
        returnItem={selectedReturn}
        onSave={handleSaveReturn}
        customers={customerOptions}
        invoices={invoices.map((inv) => ({
          id: inv.id,
          invoiceNumber: inv.invoiceNumber,
          customerId: inv.customerId,
          items: inv.items,
        }))}
      />

      {/* Print View */}
      {isPrintViewOpen && selectedPrintItem && (
        <PrintView
          isOpen={isPrintViewOpen}
          onClose={() => {
            setIsPrintViewOpen(false);
            setSelectedPrintItem(null);
            setPrintType(null);
          }}
          title={
            printType === "invoice"
              ? `Invoice ${(selectedPrintItem as Invoice).invoiceNumber}`
              : `Quotation ${(selectedPrintItem as Quotation).quotationNumber}`
          }
        >
          {printType === "invoice" && (
            <InvoicePrint invoice={selectedPrintItem as Invoice} />
          )}
          {printType === "quotation" && (
            <QuotationPrint quotation={selectedPrintItem as Quotation} />
          )}
        </PrintView>
      )}

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() =>
          setConfirmModal({ isOpen: false, type: "invoice", id: "", name: "" })
        }
        onConfirm={confirmDelete}
        title="Confirm Delete"
        message={`Are you sure you want to delete ${confirmModal.name}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};
