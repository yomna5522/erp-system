import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Quotation, QuotationItem } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Plus, Trash2, Package } from "lucide-react";
import { mockProducts } from "../../../utils/mockData";

interface QuotationFormProps {
  isOpen: boolean;
  onClose: () => void;
  quotation?: Quotation | null;
  onSave: (
    quotation: Omit<
      Quotation,
      "id" | "quotationNumber" | "createdAt" | "updatedAt"
    >
  ) => void;
  customers: Array<{ id: string; name: string }>;
}

export const QuotationForm = ({
  isOpen,
  onClose,
  quotation,
  onSave,
  customers,
}: QuotationFormProps) => {
  const { success, error } = useNotifications();
  const [items, setItems] = useState<QuotationItem[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<
    Omit<
      Quotation,
      "id" | "quotationNumber" | "items" | "createdAt" | "updatedAt"
    >
  >({
    defaultValues: quotation || {
      customer: "",
      customerId: "",
      date: new Date().toISOString().split("T")[0],
      validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0],
      amount: 0,
      tax: 0,
      discount: 0,
      total: 0,
      status: "draft",
      shippingAddress: "",
      billingAddress: "",
      notes: "",
      terms: "",
      createdBy: "admin",
    },
  });

  const customerId = watch("customerId");
  const discount = watch("discount");

  useEffect(() => {
    if (customerId) {
      const customer = customers.find((c) => c.id === customerId);
      if (customer) {
        setValue("customer", customer.name);
      }
    }
  }, [customerId, customers, setValue]);

  useEffect(() => {
    if (quotation) {
      reset({
        customer: quotation.customer,
        customerId: quotation.customerId,
        date: quotation.date.split("T")[0],
        validUntil: quotation.validUntil.split("T")[0],
        amount: quotation.amount,
        tax: quotation.tax,
        discount: quotation.discount,
        total: quotation.total,
        status: quotation.status,
        shippingAddress: quotation.shippingAddress || "",
        billingAddress: quotation.billingAddress || "",
        notes: quotation.notes || "",
        terms: quotation.terms || "",
        createdBy: quotation.createdBy,
      });
      setItems(quotation.items || []);
    } else {
      reset({
        customer: "",
        customerId: "",
        date: new Date().toISOString().split("T")[0],
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .split("T")[0],
        amount: 0,
        tax: 0,
        discount: 0,
        total: 0,
        status: "draft",
        shippingAddress: "",
        billingAddress: "",
        notes: "",
        terms: "",
        createdBy: "admin",
      });
      setItems([]);
    }
  }, [quotation, reset]);

  useEffect(() => {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const discountAmount = (subtotal * (discount || 0)) / 100;
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = taxableAmount * 0.1; // 10% tax
    const total = taxableAmount + taxAmount;

    setValue("amount", subtotal);
    setValue("tax", taxAmount);
    setValue("total", total);
  }, [items, discount, setValue]);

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

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof QuotationItem, value: any) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const updated = { ...item, [field]: value };
          if (
            field === "quantity" ||
            field === "unitPrice" ||
            field === "discount"
          ) {
            const subtotal = updated.quantity * updated.unitPrice;
            const discountAmount = (subtotal * updated.discount) / 100;
            const taxableAmount = subtotal - discountAmount;
            updated.tax = taxableAmount * 0.1;
            updated.total = taxableAmount + updated.tax;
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

  const onSubmit = async (
    data: Omit<
      Quotation,
      "id" | "quotationNumber" | "items" | "createdAt" | "updatedAt"
    >
  ) => {
    try {
      if (items.length === 0) {
        error(
          "Validation Error",
          "Please add at least one item to the quotation."
        );
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave({ ...data, items });
      success(
        quotation ? "Quotation Updated" : "Quotation Created",
        `Quotation has been ${quotation ? "updated" : "created"} successfully.`
      );
      onClose();
      reset();
      setItems([]);
    } catch (err) {
      error("Error", "Failed to save quotation. Please try again.");
    }
  };

  const customerOptions = customers.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  const statusOptions = [
    { value: "draft", label: "Draft" },
    { value: "sent", label: "Sent" },
    { value: "accepted", label: "Accepted" },
    { value: "rejected", label: "Rejected" },
    { value: "expired", label: "Expired" },
    { value: "converted", label: "Converted" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={quotation ? "Edit Quotation" : "Create New Quotation"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Quotation Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Customer *"
              {...register("customerId", { required: "Customer is required" })}
              error={errors.customerId?.message}
              options={customerOptions}
              disabled={!!quotation}
            />

            <Input
              type="date"
              label="Quotation Date *"
              {...register("date", { required: "Date is required" })}
              error={errors.date?.message}
            />

            <Input
              type="date"
              label="Valid Until *"
              {...register("validUntil", {
                required: "Valid until date is required",
              })}
              error={errors.validUntil?.message}
            />

            <Select
              label="Status *"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <Input
              type="number"
              label="Discount (%)"
              {...register("discount", {
                valueAsNumber: true,
                min: 0,
                max: 100,
              })}
              error={errors.discount?.message}
              step="0.01"
            />
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Quotation Items
              </h3>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addItem}
              >
                <Plus size={16} />
                Add Item
              </Button>
            </div>

            <div className="space-y-4">
              {items.map((item) => {
                return (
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
                              updateItem(
                                item.id,
                                "product",
                                selectedProduct.name
                              );
                              updateItem(item.id, "sku", selectedProduct.sku);
                              updateItem(
                                item.id,
                                "description",
                                selectedProduct.description || ""
                              );
                              updateItem(
                                item.id,
                                "unitPrice",
                                selectedProduct.price
                              );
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
                            updateItem(
                              item.id,
                              "quantity",
                              Number(e.target.value)
                            )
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
                            updateItem(
                              item.id,
                              "unitPrice",
                              Number(e.target.value)
                            )
                          }
                          min={0}
                          step="0.01"
                        />
                      </div>
                      <div className="col-span-6 md:col-span-2">
                        <Input
                          type="number"
                          label="Discount (%)"
                          value={item.discount}
                          onChange={(e) =>
                            updateItem(
                              item.id,
                              "discount",
                              Number(e.target.value)
                            )
                          }
                          min={0}
                          max={100}
                          step="0.01"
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
                );
              })}
            </div>

            {items.length === 0 && (
              <div className="text-center py-8 border border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
                <Package className="mx-auto text-gray-400 mb-2" size={32} />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No items added yet
                </p>
              </div>
            )}
          </div>

          <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Subtotal:
                </span>
                <span className="font-medium text-gray-900 dark:text-white">
                  ${watch("amount")?.toFixed(2) || "0.00"}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Discount:
                </span>
                <span className="text-gray-900 dark:text-white">
                  -$
                  {(
                    ((watch("amount") || 0) * (watch("discount") || 0)) /
                    100
                  ).toFixed(2)}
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            {quotation ? "Update Quotation" : "Create Quotation"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
