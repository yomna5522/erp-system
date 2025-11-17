import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import type { Invoice, InvoiceItem } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Plus, Trash2 } from "lucide-react";

interface InvoiceFormProps {
  isOpen: boolean;
  onClose: () => void;
  invoice?: Invoice | null;
  onSave: (invoice: Omit<Invoice, "id">) => void;
  customers: string[];
}

export const InvoiceForm = ({
  isOpen,
  onClose,
  invoice,
  onSave,
  customers,
}: InvoiceFormProps) => {
  const { success, error } = useNotifications();
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Omit<Invoice, "id" | "items">>({
    defaultValues: invoice || {
      invoiceNumber: "",
      customer: "",
      date: new Date().toISOString().split("T")[0],
      amount: 0,
      status: "draft",
    },
  });

  useEffect(() => {
    if (invoice) {
      reset({
        invoiceNumber: invoice.invoiceNumber,
        customer: invoice.customer,
        date: invoice.date,
        amount: invoice.amount,
        status: invoice.status,
      });
      setItems(invoice.items || []);
    } else {
      reset({
        invoiceNumber: `INV-${new Date().getFullYear()}-${String(
          Math.floor(Math.random() * 1000)
        ).padStart(3, "0")}`,
        customer: "",
        date: new Date().toISOString().split("T")[0],
        amount: 0,
        status: "draft",
      });
      setItems([]);
    }
  }, [invoice, reset]);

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
        discount: 0,
        tax: 0,
        total: 0,
      },
    ]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (
    index: number,
    field: keyof InvoiceItem,
    value: string | number
  ) => {
    const updatedItems = [...items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    if (
      field === "quantity" ||
      field === "unitPrice" ||
      field === "discount" ||
      field === "tax"
    ) {
      const item = updatedItems[index];
      const subtotal = item.quantity * item.unitPrice;
      const discountAmount = subtotal * (item.discount / 100);
      const subtotalAfterDiscount = subtotal - discountAmount;
      const taxAmount = subtotalAfterDiscount * (item.tax / 100);
      updatedItems[index].total = subtotalAfterDiscount + taxAmount;
    }
    setItems(updatedItems);
  };

  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + item.total, 0);
  };

  const onSubmit = async (data: Omit<Invoice, "id" | "items">) => {
    try {
      const totalAmount = calculateTotal();
      if (items.length === 0) {
        error(
          "Validation Error",
          "Please add at least one item to the invoice."
        );
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onSave({
        ...data,
        amount: totalAmount,
        tax: items.reduce(
          (sum, item) =>
            sum +
            (item.total -
              item.quantity * item.unitPrice * (1 - item.discount / 100)),
          0
        ),
        discount: items.reduce(
          (sum, item) =>
            sum + item.quantity * item.unitPrice * (item.discount / 100),
          0
        ),
        total: totalAmount,
        items: items.map((item) => ({
          ...item,
          id: item.id || Date.now().toString(),
        })),
      });
      success(
        invoice ? "Invoice Updated" : "Invoice Created",
        `Invoice ${data.invoiceNumber} has been ${
          invoice ? "updated" : "created"
        } successfully.`
      );
      onClose();
      reset();
      setItems([]);
    } catch (err) {
      error("Error", "Failed to save invoice. Please try again.");
    }
  };

  const customerOptions = customers.map((cust) => ({
    value: cust,
    label: cust,
  }));

  const statusOptions = [
    { value: "draft", label: "Draft" },
    { value: "sent", label: "Sent" },
    { value: "paid", label: "Paid" },
    { value: "overdue", label: "Overdue" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={invoice ? "Edit Invoice" : "Create New Invoice"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Invoice Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Invoice Number"
              {...register("invoiceNumber", {
                required: "Invoice number is required",
              })}
              error={errors.invoiceNumber?.message}
              disabled
            />

            <Select
              label="Customer"
              {...register("customer", { required: "Customer is required" })}
              error={errors.customer?.message}
              options={customerOptions}
            />

            <Input
              label="Date"
              type="date"
              {...register("date", { required: "Date is required" })}
              error={errors.date?.message}
            />

            <Select
              label="Status"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={statusOptions}
            />
          </div>

          {/* Invoice Items */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Invoice Items
              </h3>
              <Button
                type="button"
                variant="outline"
                onClick={addItem}
                size="sm"
              >
                <Plus size={16} />
                Add Item
              </Button>
            </div>

            <div className="space-y-3">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 gap-3 p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                >
                  <div className="col-span-5">
                    <Input
                      placeholder="Product name"
                      value={item.product}
                      onChange={(e) =>
                        updateItem(index, "product", e.target.value)
                      }
                    />
                  </div>
                  <div className="col-span-2">
                    <Input
                      type="number"
                      placeholder="Qty"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(index, "quantity", Number(e.target.value))
                      }
                      min={1}
                    />
                  </div>
                  <div className="col-span-2">
                    <Input
                      type="number"
                      placeholder="Unit Price"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateItem(index, "unitPrice", Number(e.target.value))
                      }
                      min={0}
                      step="0.01"
                    />
                  </div>
                  <div className="col-span-2 flex items-center">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      ${item.total.toFixed(2)}
                    </span>
                  </div>
                  <div className="col-span-1 flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="text-red-600 hover:text-red-700 dark:text-red-400"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
              {items.length === 0 && (
                <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                  No items added. Click "Add Item" to add products.
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="mt-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    Total Amount:
                  </span>
                  <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    ${calculateTotal().toFixed(2)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            {invoice ? "Update Invoice" : "Create Invoice"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
