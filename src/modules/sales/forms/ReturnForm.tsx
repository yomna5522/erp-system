import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Return, ReturnItem } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Plus, Trash2, Package, AlertCircle } from "lucide-react";
import { mockProducts } from "../../../utils/mockData";

interface ReturnFormProps {
  isOpen: boolean;
  onClose: () => void;
  returnItem?: Return | null;
  onSave: (returnItem: Omit<Return, "id" | "returnNumber" | "createdAt" | "updatedAt">) => void;
  customers: Array<{ id: string; name: string }>;
  invoices: Array<{ id: string; invoiceNumber: string; customerId: string; items: any[] }>;
}

export const ReturnForm = ({
  isOpen,
  onClose,
  returnItem,
  onSave,
  customers,
  invoices,
}: ReturnFormProps) => {
  const { success, error } = useNotifications();
  const [items, setItems] = useState<ReturnItem[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<Return, "id" | "returnNumber" | "items" | "createdAt" | "updatedAt">>({
    defaultValues: returnItem || {
      invoiceId: "",
      invoiceNumber: "",
      customer: "",
      customerId: "",
      date: new Date().toISOString().split("T")[0],
      reason: "",
      amount: 0,
      tax: 0,
      total: 0,
      status: "pending",
      notes: "",
      createdBy: "admin",
    },
  });

  const invoiceId = watch("invoiceId");
  const reason = watch("reason");

  useEffect(() => {
    if (invoiceId) {
      const invoice = invoices.find((inv) => inv.id === invoiceId);
      if (invoice) {
        setValue("invoiceNumber", invoice.invoiceNumber);
        setValue("customerId", invoice.customerId);
        const customer = customers.find((c) => c.id === invoice.customerId);
        if (customer) {
          setValue("customer", customer.name);
        }
        // Load invoice items for return
        if (invoice.items && invoice.items.length > 0) {
          setItems(
            invoice.items.map((item: any) => ({
              id: item.id,
              product: item.product,
              productId: item.productId,
              sku: item.sku,
              description: item.description,
              quantity: 0,
              unitPrice: item.unitPrice,
              reason: "",
              total: 0,
            }))
          );
        }
      }
    }
  }, [invoiceId, invoices, customers, setValue]);

  useEffect(() => {
    if (returnItem) {
      reset({
        invoiceId: returnItem.invoiceId,
        invoiceNumber: returnItem.invoiceNumber,
        customer: returnItem.customer,
        customerId: returnItem.customerId,
        date: returnItem.date.split("T")[0],
        reason: returnItem.reason,
        amount: returnItem.amount,
        tax: returnItem.tax,
        total: returnItem.total,
        status: returnItem.status,
        notes: returnItem.notes || "",
        createdBy: returnItem.createdBy,
      });
      setItems(returnItem.items || []);
    } else {
      reset({
        invoiceId: "",
        invoiceNumber: "",
        customer: "",
        customerId: "",
        date: new Date().toISOString().split("T")[0],
        reason: "",
        amount: 0,
        tax: 0,
        total: 0,
        status: "pending",
        notes: "",
        createdBy: "admin",
      });
      setItems([]);
    }
  }, [returnItem, reset]);

  useEffect(() => {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const taxAmount = subtotal * 0.1; // 10% tax
    const total = subtotal + taxAmount;

    setValue("amount", subtotal);
    setValue("tax", taxAmount);
    setValue("total", total);
  }, [items, setValue]);

  const addItem = () => {
    setItems([
      ...items,
      {
        id: Date.now().toString(),
        product: "",
        productId: "",
        sku: "",
        description: "",
        quantity: 1,
        unitPrice: 0,
        reason: "",
        total: 0,
      },
    ]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof ReturnItem, value: any) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value };
          if (field === "quantity" || field === "unitPrice") {
            updated.total = updated.quantity * updated.unitPrice;
          }
          return updated;
        }
        return item;
      })
    );
  };

  const productOptions = mockProducts.map((p) => ({
    value: p.id,
    label: `${p.name} (${p.sku}) - $${p.price}`,
  }));

  const reasonOptions = [
    { value: "Defective product", label: "Defective Product" },
    { value: "Wrong item received", label: "Wrong Item Received" },
    { value: "Damaged during shipping", label: "Damaged During Shipping" },
    { value: "Not as described", label: "Not As Described" },
    { value: "Customer changed mind", label: "Customer Changed Mind" },
    { value: "Other", label: "Other" },
  ];

  const onSubmit = async (data: Omit<Return, "id" | "returnNumber" | "items" | "createdAt" | "updatedAt">) => {
    try {
      if (items.length === 0) {
        error("Validation Error", "Please add at least one item to the return.");
        return;
      }
      if (!data.reason) {
        error("Validation Error", "Please provide a reason for the return.");
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave({ ...data, items });
      success(
        returnItem ? "Return Updated" : "Return Created",
        `Return has been ${returnItem ? "updated" : "created"} successfully.`
      );
      onClose();
      reset();
      setItems([]);
    } catch (err) {
      error("Error", "Failed to save return. Please try again.");
    }
  };

  const invoiceOptions = invoices.map((inv) => ({
    value: inv.id,
    label: `${inv.invoiceNumber} - ${inv.customerId}`,
  }));

  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
    { value: "processed", label: "Processed" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={returnItem ? "Edit Return" : "Create Return"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Return Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label="Invoice *"
            {...register("invoiceId", { required: "Invoice is required" })}
            error={errors.invoiceId?.message}
            options={invoiceOptions}
            disabled={!!returnItem}
          />

          <Input
            type="date"
            label="Return Date *"
            {...register("date", { required: "Return date is required" })}
            error={errors.date?.message}
          />

          <Select
            label="Reason *"
            {...register("reason", { required: "Reason is required" })}
            error={errors.reason?.message}
            options={reasonOptions}
          />

          <Select
            label="Status *"
            {...register("status", { required: "Status is required" })}
            error={errors.status?.message}
            options={statusOptions}
          />
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Return Items
            </h3>
            <Button type="button" variant="outline" size="sm" onClick={addItem}>
              <Plus size={16} />
              Add Item
            </Button>
          </div>

          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 bg-gray-50 dark:bg-gray-700/50"
              >
                <div className="grid grid-cols-12 gap-4 items-start">
                  <div className="col-span-12 md:col-span-4">
                    <Select
                      label="Product"
                      value={item.productId}
                      onChange={(e) => {
                        const selectedProduct = mockProducts.find(
                          (p) => p.id === e.target.value
                        );
                        if (selectedProduct) {
                          updateItem(item.id, "productId", e.target.value);
                          updateItem(item.id, "product", selectedProduct.name);
                          updateItem(item.id, "sku", selectedProduct.sku);
                          updateItem(item.id, "description", selectedProduct.description || "");
                          updateItem(item.id, "unitPrice", selectedProduct.price);
                        }
                      }}
                      options={productOptions}
                    />
                  </div>
                  <div className="col-span-6 md:col-span-2">
                    <Input
                      type="number"
                      label="Quantity"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(item.id, "quantity", Number(e.target.value))
                      }
                      min={1}
                      step="1"
                    />
                  </div>
                  <div className="col-span-6 md:col-span-2">
                    <Input
                      type="number"
                      label="Unit Price"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateItem(item.id, "unitPrice", Number(e.target.value))
                      }
                      min={0}
                      step="0.01"
                      disabled
                    />
                  </div>
                  <div className="col-span-12 md:col-span-3">
                    <Select
                      label="Reason"
                      value={item.reason}
                      onChange={(e) => updateItem(item.id, "reason", e.target.value)}
                      options={reasonOptions}
                    />
                  </div>
                  <div className="col-span-6 md:col-span-1">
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
            ))}
          </div>

          {items.length === 0 && (
            <div className="text-center py-8 border border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
              <AlertCircle className="mx-auto text-gray-400 mb-2" size={32} />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No items added yet
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Subtotal:</span>
              <span className="font-medium text-gray-900 dark:text-white">
                ${watch("amount")?.toFixed(2) || "0.00"}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">Tax:</span>
              <span className="text-gray-900 dark:text-white">
                ${watch("tax")?.toFixed(2) || "0.00"}
              </span>
            </div>
            <div className="flex justify-between text-lg font-semibold border-t border-gray-300 dark:border-gray-600 pt-2">
              <span className="text-gray-900 dark:text-white">Total Refund:</span>
              <span className="text-red-600 dark:text-red-400">
                ${watch("total")?.toFixed(2) || "0.00"}
              </span>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <Textarea
            label="Notes"
            {...register("notes")}
            placeholder="Additional notes or comments about the return"
            rows={3}
          />
        </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {returnItem ? "Update Return" : "Create Return"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

