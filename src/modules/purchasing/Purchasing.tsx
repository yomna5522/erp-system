import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  ShoppingCart,
  Building2,
  FileText,
  DollarSign,
  Calendar,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  FileCheck,
  CreditCard,
} from "lucide-react";
import {
  mockVendors,
  mockPurchaseOrders,
  mockPurchaseRequests,
  mockPurchasePayments,
  mockDepartments,
} from "../../utils/mockData";
import type {
  Vendor,
  PurchaseOrder,
  PurchaseRequest,
  PurchasePayment,
} from "../../types";
import { useNotifications } from "../../contexts/NotificationContext";
import { Button } from "../../components/common/Button";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import { Pagination } from "../../components/common/Pagination";
import { TabSlider } from "../../components/common/TabSlider";
import { VendorForm } from "./forms/VendorForm";
import { PurchaseRequestForm } from "./forms/PurchaseRequestForm";
import { PurchaseOrderForm } from "./forms/PurchaseOrderForm";
import { PurchasePaymentForm } from "./forms/PurchasePaymentForm";

type TabType = "requests" | "vendors" | "orders" | "payments";

export const Purchasing = () => {
  const { success, error } = useNotifications();
  const [activeTab, setActiveTab] = useState<TabType>("requests");
  const [vendors, setVendors] = useState<Vendor[]>(mockVendors);
  const [orders, setOrders] = useState<PurchaseOrder[]>(mockPurchaseOrders);
  const [requests, setRequests] =
    useState<PurchaseRequest[]>(mockPurchaseRequests);
  const [payments, setPayments] =
    useState<PurchasePayment[]>(mockPurchasePayments);
  const [searchQuery, setSearchQuery] = useState("");

  // Pagination states
  const [requestsPage, setRequestsPage] = useState(1);
  const [vendorsPage, setVendorsPage] = useState(1);
  const [ordersPage, setOrdersPage] = useState(1);
  const [paymentsPage, setPaymentsPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Form states
  const [isVendorFormOpen, setIsVendorFormOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [isRequestFormOpen, setIsRequestFormOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] =
    useState<PurchaseRequest | null>(null);
  const [isOrderFormOpen, setIsOrderFormOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder | null>(
    null
  );
  const [isPaymentFormOpen, setIsPaymentFormOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] =
    useState<PurchasePayment | null>(null);

  // Confirm modal state
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: "vendor" | "order" | "request" | "payment";
    id: string;
    name: string;
  }>({
    isOpen: false,
    type: "vendor",
    id: "",
    name: "",
  });

  const tabs = [
    {
      id: "requests" as TabType,
      label: "Purchase Requests",
      icon: FileCheck,
      count: requests.length,
    },
    {
      id: "vendors" as TabType,
      label: "Vendors",
      icon: Building2,
      count: vendors.length,
    },
    {
      id: "orders" as TabType,
      label: "Purchase Orders",
      icon: ShoppingCart,
      count: orders.length,
    },
    {
      id: "payments" as TabType,
      label: "Payments",
      icon: FileText,
      count: payments.length,
    },
  ];

  // Filter functions
  const filteredRequests = requests.filter(
    (r) =>
      r.requestNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.requestedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredVendors = vendors.filter(
    (v) =>
      v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredOrders = orders.filter(
    (o) =>
      o.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.requestNumber?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPayments = payments.filter(
    (p) =>
      p.paymentNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.purchaseOrderNumber
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      p.reference?.toLowerCase().includes(searchQuery.toLowerCase())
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
    setRequestsPage(1);
    setVendorsPage(1);
    setOrdersPage(1);
    setPaymentsPage(1);
  };

  // Reset page when tab changes
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setRequestsPage(1);
    setVendorsPage(1);
    setOrdersPage(1);
    setPaymentsPage(1);
  };

  // Paginated data
  const paginatedRequests = getPaginatedData(
    filteredRequests,
    requestsPage,
    itemsPerPage
  );
  const paginatedVendors = getPaginatedData(
    filteredVendors,
    vendorsPage,
    itemsPerPage
  );
  const paginatedOrders = getPaginatedData(
    filteredOrders,
    ordersPage,
    itemsPerPage
  );
  const paginatedPayments = getPaginatedData(
    filteredPayments,
    paymentsPage,
    itemsPerPage
  );

  // Delete handler
  const handleDelete = (
    id: string,
    type: "vendor" | "order" | "request" | "payment",
    name: string
  ) => {
    setConfirmModal({ isOpen: true, type, id, name });
  };

  const confirmDelete = () => {
    try {
      const { type, id } = confirmModal;
      if (type === "vendor") {
        setVendors(vendors.filter((v) => v.id !== id));
        success(
          "Vendor Deleted",
          `${confirmModal.name} has been removed from the system.`
        );
      } else if (type === "order") {
        setOrders(orders.filter((o) => o.id !== id));
        success(
          "Order Deleted",
          `${confirmModal.name} has been removed from the system.`
        );
      } else if (type === "request") {
        setRequests(requests.filter((r) => r.id !== id));
        success(
          "Request Deleted",
          `${confirmModal.name} has been removed from the system.`
        );
      } else if (type === "payment") {
        setPayments(payments.filter((p) => p.id !== id));
        success(
          "Payment Deleted",
          `${confirmModal.name} has been removed from the system.`
        );
      }
      setConfirmModal({ isOpen: false, type: "vendor", id: "", name: "" });
    } catch (err) {
      error("Delete Failed", "Failed to delete item. Please try again.");
    }
  };

  // Approval handlers
  const handleApproveRequest = (requestId: string) => {
    setRequests(
      requests.map((r) => {
        if (r.id === requestId) {
          return {
            ...r,
            status: "approved" as const,
            approvedBy: "Admin",
            approvedById: "admin",
            approvedAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
        }
        return r;
      })
    );
    success(
      "Request Approved",
      "Purchase request has been approved successfully."
    );
  };

  const handleRejectRequest = (requestId: string, reason: string) => {
    setRequests(
      requests.map((r) => {
        if (r.id === requestId) {
          return {
            ...r,
            status: "rejected" as const,
            rejectedBy: "Admin",
            rejectedById: "admin",
            rejectedAt: new Date().toISOString(),
            rejectionReason: reason,
            updatedAt: new Date().toISOString(),
          };
        }
        return r;
      })
    );
    success("Request Rejected", "Purchase request has been rejected.");
  };

  const handleConvertToOrder = (requestId: string) => {
    const request = requests.find((r) => r.id === requestId);
    if (!request || request.status !== "approved") {
      error("Error", "Only approved requests can be converted to orders.");
      return;
    }

    // Find a vendor (in real app, this would be selected)
    const vendor = vendors[0];
    if (!vendor) {
      error("Error", "No vendor available. Please add a vendor first.");
      return;
    }

    const newOrder: PurchaseOrder = {
      id: `order-${Date.now()}`,
      orderNumber: `PO-2024-${String(orders.length + 1).padStart(3, "0")}`,
      requestId: request.id,
      requestNumber: request.requestNumber,
      vendor: vendor.name,
      vendorId: vendor.id,
      date: new Date().toISOString().split("T")[0],
      expectedDate: request.requiredDate,
      amount: request.amount,
      tax: request.tax,
      discount: request.discount,
      total: request.total,
      status: "draft",
      paymentStatus: "unpaid",
      items: request.items.map((item) => ({
        id: item.id,
        product: item.product,
        productId: item.productId,
        sku: item.sku,
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        discount: item.discount,
        tax: item.tax,
        total: item.total,
        receivedQuantity: 0,
      })),
      notes: request.notes,
      shippingAddress: request.shippingAddress,
      billingAddress: request.billingAddress,
      createdBy: "admin",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setOrders([...orders, newOrder]);
    setRequests(
      requests.map((r) => {
        if (r.id === requestId) {
          return {
            ...r,
            status: "converted" as const,
            convertedToOrderId: newOrder.id,
            convertedToOrderNumber: newOrder.orderNumber,
            updatedAt: new Date().toISOString(),
          };
        }
        return r;
      })
    );
    success(
      "Order Created",
      `Purchase order ${newOrder.orderNumber} has been created from request ${request.requestNumber}.`
    );
    setSelectedOrder(newOrder);
    setIsOrderFormOpen(true);
  };

  // Save handlers
  const handleSaveVendor = (
    vendorData: Omit<
      Vendor,
      "id" | "totalOrders" | "totalSpent" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedVendor) {
      setVendors(
        vendors.map((v) =>
          v.id === selectedVendor.id
            ? {
                ...selectedVendor,
                ...vendorData,
                updatedAt: new Date().toISOString(),
              }
            : v
        )
      );
      success("Vendor Updated", "Vendor has been updated successfully.");
    } else {
      const newVendor: Vendor = {
        ...vendorData,
        id: `vendor-${Date.now()}`,
        totalOrders: 0,
        totalSpent: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setVendors([...vendors, newVendor]);
      success("Vendor Created", "Vendor has been created successfully.");
    }
    setSelectedVendor(null);
  };

  const handleSaveRequest = (
    requestData: Omit<
      PurchaseRequest,
      "id" | "requestNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedRequest) {
      setRequests(
        requests.map((r) =>
          r.id === selectedRequest.id
            ? {
                ...selectedRequest,
                ...requestData,
                updatedAt: new Date().toISOString(),
              }
            : r
        )
      );
      success(
        "Request Updated",
        "Purchase request has been updated successfully."
      );
    } else {
      const newRequest: PurchaseRequest = {
        ...requestData,
        id: `request-${Date.now()}`,
        requestNumber: `PR-2024-${String(requests.length + 1).padStart(
          3,
          "0"
        )}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setRequests([...requests, newRequest]);
      success(
        "Request Created",
        "Purchase request has been created successfully."
      );
    }
    setSelectedRequest(null);
  };

  const handleSaveOrder = (
    orderData: Omit<
      PurchaseOrder,
      "id" | "orderNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedOrder) {
      setOrders(
        orders.map((o) =>
          o.id === selectedOrder.id
            ? {
                ...selectedOrder,
                ...orderData,
                updatedAt: new Date().toISOString(),
              }
            : o
        )
      );
      success("Order Updated", "Purchase order has been updated successfully.");
    } else {
      const newOrder: PurchaseOrder = {
        ...orderData,
        id: `order-${Date.now()}`,
        orderNumber: `PO-2024-${String(orders.length + 1).padStart(3, "0")}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setOrders([...orders, newOrder]);
      success("Order Created", "Purchase order has been created successfully.");
    }
    setSelectedOrder(null);
  };

  // Edit handlers
  const handleEditVendor = (vendor: Vendor) => {
    setSelectedVendor(vendor);
    setIsVendorFormOpen(true);
  };

  const handleEditRequest = (request: PurchaseRequest) => {
    setSelectedRequest(request);
    setIsRequestFormOpen(true);
  };

  const handleEditOrder = (order: PurchaseOrder) => {
    setSelectedOrder(order);
    setIsOrderFormOpen(true);
  };

  const handleEditPayment = (payment: PurchasePayment) => {
    setSelectedPayment(payment);
    setIsPaymentFormOpen(true);
  };

  const handleSavePayment = (
    paymentData: Omit<
      PurchasePayment,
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
      const newPayment: PurchasePayment = {
        ...paymentData,
        id: `payment-${Date.now()}`,
        paymentNumber: `PP-2024-${String(payments.length + 1).padStart(
          3,
          "0"
        )}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setPayments([...payments, newPayment]);
      success("Payment Recorded", "Payment has been recorded successfully.");
    }
    setSelectedPayment(null);
  };

  // Stats
  const getStats = () => {
    const totalVendors = vendors.length;
    const totalOrders = orders.length;
    const totalRequests = requests.length;
    const totalPayments = payments.length;
    const pendingRequests = requests.filter(
      (r) => r.status === "pending_approval"
    ).length;
    const totalSpent = vendors.reduce((sum, v) => sum + v.totalSpent, 0);
    const totalRequested = requests.reduce((sum, r) => sum + r.total, 0);
    const totalPaid = payments
      .filter((p) => p.status === "completed")
      .reduce((sum, p) => sum + p.amount, 0);
    const pendingPayments = payments.filter(
      (p) => p.status === "pending"
    ).length;
    return {
      totalVendors,
      totalOrders,
      totalRequests,
      totalPayments,
      pendingRequests,
      totalSpent,
      totalRequested,
      totalPaid,
      pendingPayments,
    };
  };

  const stats = getStats();
  const vendorOptions = vendors.map((v) => ({ id: v.id, name: v.name }));
  const departmentOptions = mockDepartments.map((d) => ({
    id: d.id,
    name: d.name,
  }));
  const approvedRequests = requests.filter(
    (r) => r.status === "approved" && !r.convertedToOrderId
  );

  return (
    <div className="space-y-6 mt-6 animate-in fade-in duration-300">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">Purchasing</h1>
            <p className="text-primary-100 mt-1">
              Comprehensive purchasing management with requests, approvals, and
              orders
            </p>
          </div>
          <div className="flex gap-2">
            {activeTab === "requests" && (
              <Button
                onClick={() => {
                  setSelectedRequest(null);
                  setIsRequestFormOpen(true);
                }}
                variant="secondary"
                className="bg-white text-primary-600 hover:bg-primary-50"
              >
                <Plus size={20} />
                Create Request
              </Button>
            )}
            {activeTab === "vendors" && (
              <Button
                onClick={() => {
                  setSelectedVendor(null);
                  setIsVendorFormOpen(true);
                }}
                variant="secondary"
                className="bg-white text-primary-600 hover:bg-primary-50"
              >
                <Plus size={20} />
                Add Vendor
              </Button>
            )}
            {activeTab === "orders" && (
              <Button
                onClick={() => {
                  setSelectedOrder(null);
                  setIsOrderFormOpen(true);
                }}
                variant="secondary"
                className="bg-white text-primary-600 hover:bg-primary-50"
              >
                <Plus size={20} />
                Create Order
              </Button>
            )}
            {activeTab === "payments" && (
              <Button
                onClick={() => {
                  setSelectedPayment(null);
                  setIsPaymentFormOpen(true);
                }}
                variant="secondary"
                className="bg-white text-primary-600 hover:bg-primary-50"
              >
                <Plus size={20} />
                Record Payment
              </Button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-8 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Requests</p>
                <p className="text-2xl font-bold mt-1">{stats.totalRequests}</p>
              </div>
              <FileCheck className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Pending Approval</p>
                <p className="text-2xl font-bold mt-1">
                  {stats.pendingRequests}
                </p>
              </div>
              <Clock className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Vendors</p>
                <p className="text-2xl font-bold mt-1">{stats.totalVendors}</p>
              </div>
              <Building2 className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Orders</p>
                <p className="text-2xl font-bold mt-1">{stats.totalOrders}</p>
              </div>
              <ShoppingCart className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Payments</p>
                <p className="text-2xl font-bold mt-1">{stats.totalPayments}</p>
              </div>
              <CreditCard className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Pending Payments</p>
                <p className="text-2xl font-bold mt-1">
                  {stats.pendingPayments}
                </p>
              </div>
              <Clock className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Paid</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalPaid.toLocaleString()}
                </p>
              </div>
              <DollarSign className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Spent</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalSpent.toLocaleString()}
                </p>
              </div>
              <FileText className="text-primary-200" size={32} />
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
          {/* Purchase Requests Tab */}
          {activeTab === "requests" && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search by request number, requester, or department..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
                <Button
                  onClick={() => {
                    setSelectedRequest(null);
                    setIsRequestFormOpen(true);
                  }}
                  variant="primary"
                >
                  <Plus size={20} />
                  Create Request
                </Button>
              </div>

              {filteredRequests.length === 0 ? (
                <div className="text-center py-12">
                  <FileCheck className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600 dark:text-gray-400">
                    No purchase requests found
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {paginatedRequests.map((request) => (
                      <div
                        key={request.id}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800 group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0">
                              <FileCheck
                                className="text-primary-600 dark:text-primary-400"
                                size={24}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                  {request.requestNumber}
                                </h3>
                                <span
                                  className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                    request.priority === "urgent"
                                      ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                      : request.priority === "high"
                                      ? "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                                      : request.priority === "medium"
                                      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                      : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                  }`}
                                >
                                  {request.priority}
                                </span>
                                <span
                                  className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                    request.status === "approved"
                                      ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                      : request.status === "rejected"
                                      ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                      : request.status === "pending_approval"
                                      ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                      : request.status === "converted"
                                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                      : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                                  }`}
                                >
                                  {request.status.replace("_", " ")}
                                </span>
                              </div>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                Requested by {request.requestedBy} •{" "}
                                {request.department}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {request.status === "pending_approval" && (
                              <>
                                <button
                                  onClick={() =>
                                    handleApproveRequest(request.id)
                                  }
                                  className="p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
                                  title="Approve Request"
                                >
                                  <CheckCircle size={18} />
                                </button>
                                <button
                                  onClick={() => {
                                    const reason = prompt("Rejection reason:");
                                    if (reason) {
                                      handleRejectRequest(request.id, reason);
                                    }
                                  }}
                                  className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                  title="Reject Request"
                                >
                                  <XCircle size={18} />
                                </button>
                              </>
                            )}
                            {request.status === "approved" &&
                              !request.convertedToOrderId && (
                                <button
                                  onClick={() =>
                                    handleConvertToOrder(request.id)
                                  }
                                  className="px-3 py-1.5 text-sm bg-primary-600 text-white hover:bg-primary-700 rounded-lg transition-colors"
                                  title="Convert to Order"
                                >
                                  Convert to Order
                                </button>
                              )}
                            <button
                              onClick={() => handleEditRequest(request)}
                              className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                              title="Edit Request"
                            >
                              <Edit size={18} />
                            </button>
                            <button
                              onClick={() =>
                                handleDelete(
                                  request.id,
                                  "request",
                                  request.requestNumber
                                )
                              }
                              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              title="Delete Request"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Date:
                            </span>
                            <span className="text-gray-900 dark:text-white">
                              {request.date}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Required:
                            </span>
                            <span className="text-gray-900 dark:text-white">
                              {request.requiredDate || "N/A"}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <DollarSign
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Total:
                            </span>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              ${request.total.toLocaleString()}
                            </span>
                          </div>
                        </div>

                        <div className="mb-4">
                          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                            <strong>Reason:</strong> {request.reason}
                          </p>
                          {request.items.length > 0 && (
                            <div className="mt-2">
                              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                                Items: {request.items.length}
                              </p>
                            </div>
                          )}
                        </div>

                        {request.approvedBy && (
                          <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <CheckCircle
                                size={14}
                                className="text-green-600"
                              />
                              <span>
                                Approved by {request.approvedBy} on{" "}
                                {new Date(
                                  request.approvedAt || ""
                                ).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                        )}

                        {request.rejectedBy && (
                          <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-2 text-sm text-red-600 dark:text-red-400">
                              <XCircle size={14} />
                              <span>
                                Rejected by {request.rejectedBy} on{" "}
                                {new Date(
                                  request.rejectedAt || ""
                                ).toLocaleDateString()}
                              </span>
                            </div>
                            {request.rejectionReason && (
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                Reason: {request.rejectionReason}
                              </p>
                            )}
                          </div>
                        )}

                        {request.convertedToOrderNumber && (
                          <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                            <div className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400">
                              <ShoppingCart size={14} />
                              <span>
                                Converted to Order:{" "}
                                {request.convertedToOrderNumber}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {filteredRequests.length > itemsPerPage && (
                    <Pagination
                      currentPage={requestsPage}
                      totalPages={getTotalPages(
                        filteredRequests.length,
                        itemsPerPage
                      )}
                      onPageChange={setRequestsPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredRequests.length}
                      showItemsPerPage={true}
                      onItemsPerPageChange={setItemsPerPage}
                    />
                  )}
                </>
              )}
            </div>
          )}

          {/* Vendors Tab */}
          {activeTab === "vendors" && (
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search vendors..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
                <Button
                  onClick={() => {
                    setSelectedVendor(null);
                    setIsVendorFormOpen(true);
                  }}
                  variant="primary"
                >
                  <Plus size={20} />
                  Add Vendor
                </Button>
              </div>

              {filteredVendors.length === 0 ? (
                <div className="text-center py-12">
                  <Building2 className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600 dark:text-gray-400">
                    No vendors found
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {paginatedVendors.map((vendor) => (
                      <div
                        key={vendor.id}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800 group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0">
                              <Building2
                                className="text-primary-600 dark:text-primary-400"
                                size={24}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors truncate">
                                {vendor.name}
                              </h3>
                              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                {vendor.email}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              onClick={() => handleEditVendor(vendor)}
                              className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                              title="Edit Vendor"
                            >
                              <Edit size={18} />
                            </button>
                            <button
                              onClick={() =>
                                handleDelete(vendor.id, "vendor", vendor.name)
                              }
                              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              title="Delete Vendor"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                          {vendor.address}
                        </p>

                        <div className="flex items-center gap-4 pt-3 border-t border-gray-200 dark:border-gray-700">
                          <div className="flex items-center gap-2 text-sm">
                            <Package
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-900 dark:text-white font-medium">
                              {vendor.totalOrders} orders
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <DollarSign
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-900 dark:text-white font-medium">
                              ${vendor.totalSpent.toLocaleString()}
                            </span>
                          </div>
                          <span
                            className={`px-2 py-1 text-xs font-semibold rounded-full ml-auto ${
                              vendor.status === "active"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                            }`}
                          >
                            {vendor.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                  {filteredVendors.length > itemsPerPage && (
                    <Pagination
                      currentPage={vendorsPage}
                      totalPages={getTotalPages(
                        filteredVendors.length,
                        itemsPerPage
                      )}
                      onPageChange={setVendorsPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredVendors.length}
                      showItemsPerPage={true}
                      onItemsPerPageChange={setItemsPerPage}
                    />
                  )}
                </>
              )}
            </div>
          )}

          {/* Purchase Orders Tab */}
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
                    placeholder="Search by order number, vendor, or request number..."
                    value={searchQuery}
                    onChange={(e) => handleSearchChange(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
                <Button
                  onClick={() => {
                    setSelectedOrder(null);
                    setIsOrderFormOpen(true);
                  }}
                  variant="primary"
                >
                  <Plus size={20} />
                  Create Order
                </Button>
              </div>

              {filteredOrders.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart
                    className="mx-auto text-gray-400 mb-4"
                    size={48}
                  />
                  <p className="text-gray-600 dark:text-gray-400">
                    No orders found
                  </p>
                </div>
              ) : (
                <>
                  <div className="space-y-4">
                    {paginatedOrders.map((order) => (
                      <div
                        key={order.id}
                        className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800 group"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3 flex-1">
                            <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0">
                              <ShoppingCart
                                className="text-primary-600 dark:text-primary-400"
                                size={24}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                                  {order.orderNumber}
                                </h3>
                                {order.requestNumber && (
                                  <span className="text-xs text-gray-500 dark:text-gray-400">
                                    (from {order.requestNumber})
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                {order.vendor}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            <button
                              onClick={() => handleEditOrder(order)}
                              className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                              title="Edit Order"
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
                              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                              title="Delete Order"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Date:
                            </span>
                            <span className="text-gray-900 dark:text-white">
                              {order.date}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <DollarSign
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Total:
                            </span>
                            <span className="font-semibold text-gray-900 dark:text-white">
                              ${order.total.toLocaleString()}
                            </span>
                          </div>
                          <span
                            className={`px-3 py-1 text-xs font-semibold rounded-full ${
                              order.status === "received"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                : order.status === "approved"
                                ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                : order.status === "sent"
                                ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                                : order.status === "pending"
                                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200"
                            }`}
                          >
                            {order.status.replace("_", " ")}
                          </span>
                          <span
                            className={`px-3 py-1 text-xs font-semibold rounded-full ${
                              order.paymentStatus === "paid"
                                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                : order.paymentStatus === "partial"
                                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                            }`}
                          >
                            {order.paymentStatus}
                          </span>
                        </div>

                        {order.items.length > 0 && (
                          <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                              Items: {order.items.length}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  {filteredOrders.length > itemsPerPage && (
                    <Pagination
                      currentPage={ordersPage}
                      totalPages={getTotalPages(
                        filteredOrders.length,
                        itemsPerPage
                      )}
                      onPageChange={setOrdersPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredOrders.length}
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
            <>
              {paginatedPayments.length === 0 ? (
                <div className="p-6 text-center py-12">
                  <FileText className="mx-auto text-gray-400 mb-4" size={48} />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    No Payments Found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {searchQuery
                      ? "No payments match your search criteria."
                      : "Get started by recording your first payment."}
                  </p>
                  {!searchQuery && (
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
                  )}
                </div>
              ) : (
                <>
                  <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paginatedPayments.map((payment) => {
                      const getStatusColor = (status: string) => {
                        switch (status) {
                          case "completed":
                            return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
                          case "pending":
                            return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
                          case "failed":
                            return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
                          case "cancelled":
                            return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                          case "refunded":
                            return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
                          default:
                            return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                        }
                      };

                      const getPaymentMethodIcon = (method: string) => {
                        switch (method) {
                          case "cash":
                            return <DollarSign size={18} />;
                          case "credit_card":
                            return <CreditCard size={18} />;
                          case "bank_transfer":
                          case "wire_transfer":
                            return <Building2 size={18} />;
                          case "check":
                            return <FileText size={18} />;
                          default:
                            return <DollarSign size={18} />;
                        }
                      };

                      return (
                        <div
                          key={payment.id}
                          className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                                {payment.paymentNumber}
                              </h3>
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {payment.vendor}
                              </p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                payment.status
                              )}`}
                            >
                              {payment.status.charAt(0).toUpperCase() +
                                payment.status.slice(1).replace("_", " ")}
                            </span>
                          </div>

                          <div className="space-y-3 mb-4">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                Amount:
                              </span>
                              <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                                $
                                {payment.amount.toLocaleString("en-US", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 text-sm">
                              <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                                {getPaymentMethodIcon(payment.paymentMethod)}
                              </div>
                              <span className="text-gray-600 dark:text-gray-400">
                                {payment.paymentMethod
                                  .split("_")
                                  .map(
                                    (word) =>
                                      word.charAt(0).toUpperCase() +
                                      word.slice(1)
                                  )
                                  .join(" ")}
                              </span>
                            </div>

                            {payment.purchaseOrderNumber && (
                              <div className="flex items-center gap-2 text-sm">
                                <FileText
                                  size={14}
                                  className="text-gray-500 dark:text-gray-400"
                                />
                                <span className="text-gray-600 dark:text-gray-400">
                                  Order:
                                </span>
                                <span className="text-gray-900 dark:text-white font-medium">
                                  {payment.purchaseOrderNumber}
                                </span>
                              </div>
                            )}

                            <div className="flex items-center gap-2 text-sm">
                              <Calendar
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Date:
                              </span>
                              <span className="text-gray-900 dark:text-white">
                                {new Date(
                                  payment.paymentDate
                                ).toLocaleDateString()}
                              </span>
                            </div>

                            {payment.dueDate && (
                              <div className="flex items-center gap-2 text-sm">
                                <Calendar
                                  size={14}
                                  className="text-gray-500 dark:text-gray-400"
                                />
                                <span className="text-gray-600 dark:text-gray-400">
                                  Due:
                                </span>
                                <span className="text-gray-900 dark:text-white">
                                  {new Date(
                                    payment.dueDate
                                  ).toLocaleDateString()}
                                </span>
                              </div>
                            )}

                            {payment.reference && (
                              <div className="flex items-center gap-2 text-sm">
                                <FileText
                                  size={14}
                                  className="text-gray-500 dark:text-gray-400"
                                />
                                <span className="text-gray-600 dark:text-gray-400">
                                  Ref:
                                </span>
                                <span className="text-gray-900 dark:text-white">
                                  {payment.reference}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                            <button
                              onClick={() => handleEditPayment(payment)}
                              className="flex-1 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                              title="Edit Payment"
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
                              className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                              title="Delete Payment"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="px-6 pb-6">
                    <Pagination
                      currentPage={paymentsPage}
                      totalPages={getTotalPages(
                        filteredPayments.length,
                        itemsPerPage
                      )}
                      onPageChange={setPaymentsPage}
                      itemsPerPage={itemsPerPage}
                      totalItems={filteredPayments.length}
                      onItemsPerPageChange={setItemsPerPage}
                    />
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>

      {/* Forms */}
      <VendorForm
        isOpen={isVendorFormOpen}
        onClose={() => {
          setIsVendorFormOpen(false);
          setSelectedVendor(null);
        }}
        vendor={selectedVendor || undefined}
        onSave={handleSaveVendor}
      />

      <PurchaseRequestForm
        isOpen={isRequestFormOpen}
        onClose={() => {
          setIsRequestFormOpen(false);
          setSelectedRequest(null);
        }}
        request={selectedRequest || undefined}
        onSave={handleSaveRequest}
        departments={departmentOptions}
      />

      <PurchaseOrderForm
        isOpen={isOrderFormOpen}
        onClose={() => {
          setIsOrderFormOpen(false);
          setSelectedOrder(null);
        }}
        order={selectedOrder || undefined}
        onSave={handleSaveOrder}
        vendors={vendorOptions}
        purchaseRequests={approvedRequests.map((r) => ({
          id: r.id,
          requestNumber: r.requestNumber,
        }))}
      />

      <PurchasePaymentForm
        isOpen={isPaymentFormOpen}
        onClose={() => {
          setIsPaymentFormOpen(false);
          setSelectedPayment(null);
        }}
        payment={selectedPayment || undefined}
        onSave={handleSavePayment}
        vendors={vendorOptions}
        purchaseOrders={orders.map((o) => ({
          id: o.id,
          orderNumber: o.orderNumber,
          vendorId: o.vendorId,
          total: o.total,
          paymentStatus: o.paymentStatus,
        }))}
      />

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() =>
          setConfirmModal({ isOpen: false, type: "vendor", id: "", name: "" })
        }
        onConfirm={confirmDelete}
        title={`Delete ${
          confirmModal.type === "vendor"
            ? "Vendor"
            : confirmModal.type === "order"
            ? "Order"
            : confirmModal.type === "request"
            ? "Request"
            : "Payment"
        }?`}
        message={`Are you sure you want to delete ${confirmModal.name}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};
