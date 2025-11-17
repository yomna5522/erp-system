import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { PurchaseRequest, PurchaseRequestItem } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Plus, Trash2, Package, DollarSign, AlertCircle, Calendar } from "lucide-react";
import { mockProducts } from "../../../utils/mockData";

interface PurchaseRequestFormProps {
  isOpen: boolean;
  onClose: () => void;
  request?: PurchaseRequest | null;
  onSave: (request: Omit<PurchaseRequest, "id" | "requestNumber" | "createdAt" | "updatedAt">) => void;
  departments: Array<{ id: string; name: string }>;
}

export const PurchaseRequestForm = ({
  isOpen,
  onClose,
  request,
  onSave,
  departments,
}: PurchaseRequestFormProps) => {
  const { success, error } = useNotifications();
  const [items, setItems] = useState<PurchaseRequestItem[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<PurchaseRequest, "id" | "requestNumber" | "items" | "createdAt" | "updatedAt">>({
    defaultValues: request || {
      requestedBy: "",
      requestedById: "",
      department: "",
      date: new Date().toISOString().split("T")[0],
      requiredDate: "",
      priority: "medium",
      reason: "",
      amount: 0,
      tax: 0,
      discount: 0,
      total: 0,
      status: "draft",
      notes: "",
      shippingAddress: "",
      billingAddress: "",
    },
  });

  const discount = watch("discount") || 0;
  const taxRate = 0.1; // 10% tax rate

  useEffect(() => {
    if (request) {
      reset({
        requestedBy: request.requestedBy,
        requestedById: request.requestedById,
        department: request.department,
        date: request.date.split("T")[0],
        requiredDate: request.requiredDate?.split("T")[0] || "",
        priority: request.priority,
        reason: request.reason,
        amount: request.amount,
        tax: request.tax,
        discount: request.discount,
        total: request.total,
        status: request.status,
        notes: request.notes || "",
        shippingAddress: request.shippingAddress || "",
        billingAddress: request.billingAddress || "",
      });
      setItems(request.items || []);
    } else {
      reset({
        requestedBy: "Admin User",
        requestedById: "admin",
        department: "",
        date: new Date().toISOString().split("T")[0],
        requiredDate: "",
        priority: "medium",
        reason: "",
        amount: 0,
        tax: 0,
        discount: 0,
        total: 0,
        status: "draft",
        notes: "",
        shippingAddress: "",
        billingAddress: "",
      });
      setItems([]);
    }
  }, [request, reset]);

  const addItem = () => {
    const newItem: PurchaseRequestItem = {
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
    };
    setItems([...items, newItem]);
  };

  const removeItem = (itemId: string) => {
    setItems(items.filter((item) => item.id !== itemId));
    calculateTotals();
  };

  const updateItem = (itemId: string, field: keyof PurchaseRequestItem, value: any) => {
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
    const total = afterDiscount + tax;

    setValue("amount", amount);
    setValue("tax", tax);
    setValue("total", total);
  };

  useEffect(() => {
    calculateTotals();
  }, [items, discount]);

  const onSubmit = async (data: Omit<PurchaseRequest, "id" | "requestNumber" | "items" | "createdAt" | "updatedAt">) => {
    if (items.length === 0) {
      error("Validation Error", "Please add at least one item to the request.");
      return;
    }

    try {
      onSave({
        ...data,
        items,
      });
      success("Purchase Request Saved", request ? "Purchase request updated successfully." : "Purchase request created successfully.");
      onClose();
    } catch (err) {
      error("Error", "Failed to save purchase request. Please try again.");
    }
  };

  const priorityOptions = [
    { value: "low", label: "Low" },
    { value: "medium", label: "Medium" },
    { value: "high", label: "High" },
    { value: "urgent", label: "Urgent" },
  ];

  const statusOptions = [
    { value: "draft", label: "Draft" },
    { value: "submitted", label: "Submitted" },
    { value: "pending_approval", label: "Pending Approval" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
  ];

  const productOptions = mockProducts.map((p) => ({
    value: p.id,
    label: `${p.name} (${p.sku})`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={request ? "Edit Purchase Request" : "Create New Purchase Request"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Request Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Department *"
              {...register("department", { required: "Department is required" })}
              error={errors.department?.message}
              options={departments.map((d) => ({ value: d.id, label: d.name }))}
            />

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="Request Date *"
                {...register("date", { required: "Date is required" })}
                error={errors.date?.message}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="Required Date"
                {...register("requiredDate")}
                error={errors.requiredDate?.message}
                className="pl-10"
              />
            </div>

            <Select
              label="Priority *"
              {...register("priority", { required: "Priority is required" })}
              error={errors.priority?.message}
              options={priorityOptions}
            />

            <Select
              label="Status *"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <div className="relative md:col-span-2">
              <AlertCircle className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="text"
                label="Reason *"
                {...register("reason", { required: "Reason is required" })}
                error={errors.reason?.message}
                placeholder="Reason for this purchase request"
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Request Items
            </h3>
            <Button type="button" variant="outline" size="sm" onClick={addItem}>
              <Plus size={16} />
              Add Item
            </Button>
          </div>

          <div className="space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                No items added yet. Click "Add Item" to start.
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
              label="Notes"
              {...register("notes")}
              placeholder="Additional notes or comments"
              rows={3}
            />
            <Input
              type="text"
              label="Shipping Address"
              {...register("shippingAddress")}
              placeholder="Shipping address"
            />
            <Input
              type="text"
              label="Billing Address"
              {...register("billingAddress")}
              placeholder="Billing address"
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {request ? "Update Request" : "Create Request"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

