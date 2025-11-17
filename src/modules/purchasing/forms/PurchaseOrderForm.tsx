import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { PurchaseOrder, PurchaseOrderItem } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Plus, Trash2, Package, DollarSign, Calendar, Truck } from "lucide-react";
import { mockProducts } from "../../../utils/mockData";

interface PurchaseOrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  order?: PurchaseOrder | null;
  onSave: (order: Omit<PurchaseOrder, "id" | "orderNumber" | "createdAt" | "updatedAt">) => void;
  vendors: Array<{ id: string; name: string }>;
  purchaseRequests?: Array<{ id: string; requestNumber: string }>;
}

export const PurchaseOrderForm = ({
  isOpen,
  onClose,
  order,
  onSave,
  vendors,
  purchaseRequests = [],
}: PurchaseOrderFormProps) => {
  const { success, error } = useNotifications();
  const [items, setItems] = useState<PurchaseOrderItem[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<PurchaseOrder, "id" | "orderNumber" | "items" | "createdAt" | "updatedAt">>({
    defaultValues: order || {
      vendor: "",
      vendorId: "",
      date: new Date().toISOString().split("T")[0],
      expectedDate: "",
      deliveryDate: "",
      amount: 0,
      tax: 0,
      discount: 0,
      total: 0,
      status: "draft",
      paymentStatus: "unpaid",
      shippingAddress: "",
      billingAddress: "",
      shippingMethod: "",
      shippingCost: 0,
      notes: "",
      terms: "",
      createdBy: "admin",
      requestId: "",
      requestNumber: "",
    },
  });

  const vendorId = watch("vendorId");
  const discount = watch("discount") || 0;
  const shippingCost = watch("shippingCost") || 0;
  const taxRate = 0.1; // 10% tax rate

  useEffect(() => {
    if (vendorId) {
      const vendor = vendors.find((v) => v.id === vendorId);
      if (vendor) {
        setValue("vendor", vendor.name);
      }
    }
  }, [vendorId, vendors, setValue]);

  useEffect(() => {
    if (order) {
      reset({
        vendor: order.vendor,
        vendorId: order.vendorId,
        date: order.date.split("T")[0],
        expectedDate: order.expectedDate?.split("T")[0] || "",
        deliveryDate: order.deliveryDate?.split("T")[0] || "",
        amount: order.amount,
        tax: order.tax,
        discount: order.discount,
        total: order.total,
        status: order.status,
        paymentStatus: order.paymentStatus,
        shippingAddress: order.shippingAddress || "",
        billingAddress: order.billingAddress || "",
        shippingMethod: order.shippingMethod || "",
        shippingCost: order.shippingCost || 0,
        notes: order.notes || "",
        terms: order.terms || "",
        createdBy: order.createdBy,
        requestId: order.requestId || "",
        requestNumber: order.requestNumber || "",
      });
      setItems(order.items || []);
    } else {
      reset({
        vendor: "",
        vendorId: "",
        date: new Date().toISOString().split("T")[0],
        expectedDate: "",
        deliveryDate: "",
        amount: 0,
        tax: 0,
        discount: 0,
        total: 0,
        status: "draft",
        paymentStatus: "unpaid",
        shippingAddress: "",
        billingAddress: "",
        shippingMethod: "",
        shippingCost: 0,
        notes: "",
        terms: "",
        createdBy: "admin",
        requestId: "",
        requestNumber: "",
      });
      setItems([]);
    }
  }, [order, reset]);

  const addItem = () => {
    const newItem: PurchaseOrderItem = {
      id: `item-${Date.now()}`,
      product: "",
      productId: "",
      sku: "",
      description: "",
      quantity: 1,
      unitPrice: 0,
      discount: 0,
      tax: 0,
      total: 0,
      receivedQuantity: 0,
    };
    setItems([...items, newItem]);
  };

  const removeItem = (itemId: string) => {
    setItems(items.filter((item) => item.id !== itemId));
    calculateTotals();
  };

  const updateItem = (itemId: string, field: keyof PurchaseOrderItem, value: any) => {
    setItems(
      items.map((item) => {
        if (item.id === itemId) {
          const updated = { ...item, [field]: value };
          if (field === "productId") {
            const product = mockProducts.find((p) => p.id === value);
            if (product) {
              updated.product = product.name;
              updated.sku = product.sku;
              updated.description = product.description || "";
              updated.unitPrice = product.price;
            }
          }
          if (field === "quantity" || field === "unitPrice" || field === "discount") {
            const qty = field === "quantity" ? value : updated.quantity;
            const price = field === "unitPrice" ? value : updated.unitPrice;
            const disc = field === "discount" ? value : updated.discount;
            const subtotal = qty * price;
            const discountAmount = (subtotal * disc) / 100;
            const afterDiscount = subtotal - discountAmount;
            updated.tax = afterDiscount * taxRate;
            updated.total = afterDiscount + updated.tax;
          }
          return updated;
        }
        return item;
      })
    );
    calculateTotals();
  };

  const calculateTotals = () => {
    const amount = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    const discountAmount = (amount * discount) / 100;
    const afterDiscount = amount - discountAmount;
    const tax = afterDiscount * taxRate;
    const total = afterDiscount + tax + shippingCost;

    setValue("amount", amount);
    setValue("tax", tax);
    setValue("total", total);
  };

  useEffect(() => {
    calculateTotals();
  }, [items, discount, shippingCost]);

  const onSubmit = async (data: Omit<PurchaseOrder, "id" | "orderNumber" | "items" | "createdAt" | "updatedAt">) => {
    if (items.length === 0) {
      error("Validation Error", "Please add at least one item to the order.");
      return;
    }

    try {
      onSave({
        ...data,
        items,
      });
      success("Purchase Order Saved", order ? "Purchase order updated successfully." : "Purchase order created successfully.");
      onClose();
      reset();
      setItems([]);
    } catch (err) {
      error("Error", "Failed to save purchase order. Please try again.");
    }
  };

  const vendorOptions = vendors.map((v) => ({
    value: v.id,
    label: v.name,
  }));

  const requestOptions = purchaseRequests.map((r) => ({
    value: r.id,
    label: r.requestNumber,
  }));

  const statusOptions = [
    { value: "draft", label: "Draft" },
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "sent", label: "Sent" },
    { value: "received", label: "Received" },
    { value: "partial_received", label: "Partial Received" },
    { value: "cancelled", label: "Cancelled" },
  ];

  const paymentStatusOptions = [
    { value: "unpaid", label: "Unpaid" },
    { value: "partial", label: "Partial" },
    { value: "paid", label: "Paid" },
  ];

  const shippingMethodOptions = [
    { value: "Standard", label: "Standard Shipping" },
    { value: "Express", label: "Express Shipping" },
    { value: "Overnight", label: "Overnight" },
    { value: "Freight", label: "Freight" },
    { value: "Pickup", label: "Vendor Pickup" },
  ];

  const productOptions = mockProducts.map((p) => ({
    value: p.id,
    label: `${p.name} (${p.sku})`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={order ? "Edit Purchase Order" : "Create New Purchase Order"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Order Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {purchaseRequests.length > 0 && (
              <Select
                label="Purchase Request"
                {...register("requestId")}
                error={errors.requestId?.message}
                options={[{ value: "", label: "None" }, ...requestOptions]}
              />
            )}

            <Select
              label="Vendor *"
              {...register("vendorId", { required: "Vendor is required" })}
              error={errors.vendorId?.message}
              options={vendorOptions}
              disabled={!!order}
            />

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="Order Date *"
                {...register("date", { required: "Order date is required" })}
                error={errors.date?.message}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="Expected Delivery Date"
                {...register("expectedDate")}
                error={errors.expectedDate?.message}
                className="pl-10"
              />
            </div>

            <Select
              label="Status *"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <Select
              label="Payment Status *"
              {...register("paymentStatus", { required: "Payment status is required" })}
              error={errors.paymentStatus?.message}
              options={paymentStatusOptions}
            />

            <Select
              label="Shipping Method"
              {...register("shippingMethod")}
              error={errors.shippingMethod?.message}
              options={shippingMethodOptions}
            />

            <div className="relative">
              <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="number"
                label="Shipping Cost"
                {...register("shippingCost", { valueAsNumber: true, min: 0 })}
                error={errors.shippingCost?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <Input
              type="number"
              label="Discount (%)"
              {...register("discount", { valueAsNumber: true, min: 0, max: 100 })}
              error={errors.discount?.message}
              step="0.01"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Order Items
            </h3>
            <Button type="button" variant="outline" size="sm" onClick={addItem}>
              <Plus size={16} />
              Add Item
            </Button>
          </div>

          <div className="space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-8 border border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                <Package className="mx-auto text-gray-400 mb-2" size={32} />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No items added yet
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-700/50"
                >
                  <div className="grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-12 md:col-span-4">
                      <Select
                        label="Product *"
                        value={item.productId}
                        onChange={(e) => updateItem(item.id, "productId", e.target.value)}
                        options={productOptions}
                      />
                    </div>
                    <div className="col-span-12 md:col-span-2">
                      <Input
                        type="number"
                        label="Quantity *"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, "quantity", Number(e.target.value))}
                        min={1}
                        step="1"
                      />
                    </div>
                    <div className="col-span-12 md:col-span-2">
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
                        <Input
                          type="number"
                          label="Unit Price *"
                          value={item.unitPrice}
                          onChange={(e) => updateItem(item.id, "unitPrice", Number(e.target.value))}
                          className="pl-10"
                          min={0}
                          step="0.01"
                        />
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-2">
                      <Input
                        type="number"
                        label="Discount (%)"
                        value={item.discount}
                        onChange={(e) => updateItem(item.id, "discount", Number(e.target.value))}
                        min={0}
                        max={100}
                        step="0.01"
                      />
                    </div>
                    <div className="col-span-12 md:col-span-1">
                      <div className="pt-8">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          ${item.total.toFixed(2)}
                        </div>
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-1">
                      <div className="pt-8">
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Summary
          </h3>
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                ${watch("amount")?.toFixed(2) || "0.00"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Discount:</span>
              <span className="text-gray-900 dark:text-white">
                -${(((watch("amount") || 0) * discount) / 100).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Tax:</span>
              <span className="text-gray-900 dark:text-white">
                ${watch("tax")?.toFixed(2) || "0.00"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Shipping:</span>
              <span className="text-gray-900 dark:text-white">
                ${shippingCost.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-lg font-semibold border-t border-gray-300 dark:border-gray-600 pt-2">
              <span className="text-gray-900 dark:text-white">Total:</span>
              <span className="text-primary-600 dark:text-primary-400">
                ${watch("total")?.toFixed(2) || "0.00"}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Additional Information
          </h3>
          <div className="space-y-4">
            <Textarea
              label="Shipping Address"
              {...register("shippingAddress")}
              placeholder="Enter shipping address"
              rows={3}
            />

            <Textarea
              label="Billing Address"
              {...register("billingAddress")}
              placeholder="Enter billing address"
              rows={3}
            />

            <Textarea
              label="Terms & Conditions"
              {...register("terms")}
              placeholder="Payment terms and conditions"
              rows={3}
            />

            <Textarea
              label="Notes"
              {...register("notes")}
              placeholder="Additional notes or comments"
              rows={3}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {order ? "Update Order" : "Create Order"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

