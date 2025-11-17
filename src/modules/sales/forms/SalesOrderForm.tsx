import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { SalesOrder, SalesOrderItem } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Plus, Trash2, Package, DollarSign } from "lucide-react";
import { mockProducts } from "../../../utils/mockData";

interface SalesOrderFormProps {
  isOpen: boolean;
  onClose: () => void;
  order?: SalesOrder | null;
  onSave: (
    order: Omit<SalesOrder, "id" | "orderNumber" | "createdAt" | "updatedAt">
  ) => void;
  customers: Array<{ id: string; name: string }>;
}

export const SalesOrderForm = ({
  isOpen,
  onClose,
  order,
  onSave,
  customers,
}: SalesOrderFormProps) => {
  const { success, error } = useNotifications();
  const [items, setItems] = useState<SalesOrderItem[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<
    Omit<SalesOrder, "id" | "orderNumber" | "items" | "createdAt" | "updatedAt">
  >({
    defaultValues: order || {
      customer: "",
      customerId: "",
      date: new Date().toISOString().split("T")[0],
      expectedDate: "",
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
    },
  });

  const customerId = watch("customerId");
  const discount = watch("discount");
  const shippingCost = watch("shippingCost") || 0;

  useEffect(() => {
    if (customerId) {
      const customer = customers.find((c) => c.id === customerId);
      if (customer) {
        setValue("customer", customer.name);
      }
    }
  }, [customerId, customers, setValue]);

  useEffect(() => {
    if (order) {
      reset({
        customer: order.customer,
        customerId: order.customerId,
        date: order.date.split("T")[0],
        expectedDate: order.expectedDate?.split("T")[0] || "",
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
      });
      setItems(order.items || []);
    } else {
      reset({
        customer: "",
        customerId: "",
        date: new Date().toISOString().split("T")[0],
        expectedDate: "",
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
      });
      setItems([]);
    }
  }, [order, reset]);

  useEffect(() => {
    const subtotal = items.reduce((sum, item) => sum + item.total, 0);
    const discountAmount = (subtotal * (discount || 0)) / 100;
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = taxableAmount * 0.1; // 10% tax
    const total = taxableAmount + taxAmount + (shippingCost || 0);

    setValue("amount", subtotal);
    setValue("tax", taxAmount);
    setValue("total", total);
  }, [items, discount, shippingCost, setValue]);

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

  const updateItem = (id: string, field: keyof SalesOrderItem, value: any) => {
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
      SalesOrder,
      "id" | "orderNumber" | "items" | "createdAt" | "updatedAt"
    >
  ) => {
    try {
      if (items.length === 0) {
        error("Validation Error", "Please add at least one item to the order.");
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave({ ...data, items });
      success(
        order ? "Sales Order Updated" : "Sales Order Created",
        `Sales order has been ${order ? "updated" : "created"} successfully.`
      );
      onClose();
      reset();
      setItems([]);
    } catch (err) {
      error("Error", "Failed to save sales order. Please try again.");
    }
  };

  const customerOptions = customers.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  const statusOptions = [
    { value: "draft", label: "Draft" },
    { value: "pending", label: "Pending" },
    { value: "confirmed", label: "Confirmed" },
    { value: "processing", label: "Processing" },
    { value: "shipped", label: "Shipped" },
    { value: "delivered", label: "Delivered" },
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
    { value: "Pickup", label: "Customer Pickup" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={order ? "Edit Sales Order" : "Create New Sales Order"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Order Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Customer *"
              {...register("customerId", { required: "Customer is required" })}
              error={errors.customerId?.message}
              options={customerOptions}
              disabled={!!order}
            />

            <Input
              type="date"
              label="Order Date *"
              {...register("date", { required: "Order date is required" })}
              error={errors.date?.message}
            />

            <Input
              type="date"
              label="Expected Delivery Date"
              {...register("expectedDate")}
            />

            <Select
              label="Status *"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <Select
              label="Payment Status *"
              {...register("paymentStatus", {
                required: "Payment status is required",
              })}
              error={errors.paymentStatus?.message}
              options={paymentStatusOptions}
            />

            <Select
              label="Shipping Method"
              {...register("shippingMethod")}
              options={shippingMethodOptions}
            />

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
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
                Order Items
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
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">
                  Shipping:
                </span>
                <span className="text-gray-900 dark:text-white">
                  ${watch("shippingCost")?.toFixed(2) || "0.00"}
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
            {order ? "Update Order" : "Create Order"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
