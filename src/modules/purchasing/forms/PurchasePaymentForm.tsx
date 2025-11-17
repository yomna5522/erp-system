import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { PurchasePayment } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { DollarSign, CreditCard, Calendar, Building2, FileText } from "lucide-react";

interface PurchasePaymentFormProps {
  isOpen: boolean;
  onClose: () => void;
  payment?: PurchasePayment | null;
  onSave: (payment: Omit<PurchasePayment, "id" | "paymentNumber" | "createdAt" | "updatedAt">) => void;
  vendors: Array<{ id: string; name: string }>;
  purchaseOrders: Array<{ id: string; orderNumber: string; vendorId: string; total: number; paymentStatus: string }>;
}

export const PurchasePaymentForm = ({
  isOpen,
  onClose,
  payment,
  onSave,
  vendors,
  purchaseOrders,
}: PurchasePaymentFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<PurchasePayment, "id" | "paymentNumber" | "createdAt" | "updatedAt">>({
    defaultValues: payment || {
      vendor: "",
      vendorId: "",
      amount: 0,
      paymentMethod: "bank_transfer",
      paymentDate: new Date().toISOString().split("T")[0],
      dueDate: "",
      reference: "",
      checkNumber: "",
      bankName: "",
      accountNumber: "",
      notes: "",
      status: "pending",
      createdBy: "admin",
      purchaseOrderId: "",
      purchaseOrderNumber: "",
    },
  });

  const vendorId = watch("vendorId");
  const purchaseOrderId = watch("purchaseOrderId");
  const paymentMethod = watch("paymentMethod");

  useEffect(() => {
    if (vendorId) {
      const vendor = vendors.find((v) => v.id === vendorId);
      if (vendor) {
        setValue("vendor", vendor.name);
      }
    }
  }, [vendorId, vendors, setValue]);

  useEffect(() => {
    if (purchaseOrderId) {
      const order = purchaseOrders.find((o) => o.id === purchaseOrderId);
      if (order) {
        setValue("purchaseOrderNumber", order.orderNumber);
        setValue("vendorId", order.vendorId);
        const vendor = vendors.find((v) => v.id === order.vendorId);
        if (vendor) {
          setValue("vendor", vendor.name);
        }
        if (!payment) {
          setValue("amount", order.total);
        }
      }
    }
  }, [purchaseOrderId, purchaseOrders, vendors, setValue, payment]);

  useEffect(() => {
    if (payment) {
      reset({
        vendor: payment.vendor,
        vendorId: payment.vendorId,
        amount: payment.amount,
        paymentMethod: payment.paymentMethod,
        paymentDate: payment.paymentDate.split("T")[0],
        dueDate: payment.dueDate?.split("T")[0] || "",
        reference: payment.reference || "",
        checkNumber: payment.checkNumber || "",
        bankName: payment.bankName || "",
        accountNumber: payment.accountNumber || "",
        notes: payment.notes || "",
        status: payment.status,
        createdBy: payment.createdBy,
        purchaseOrderId: payment.purchaseOrderId || "",
        purchaseOrderNumber: payment.purchaseOrderNumber || "",
      });
    } else {
      reset({
        vendor: "",
        vendorId: "",
        amount: 0,
        paymentMethod: "bank_transfer",
        paymentDate: new Date().toISOString().split("T")[0],
        dueDate: "",
        reference: "",
        checkNumber: "",
        bankName: "",
        accountNumber: "",
        notes: "",
        status: "pending",
        createdBy: "admin",
        purchaseOrderId: "",
        purchaseOrderNumber: "",
      });
    }
  }, [payment, reset]);

  const onSubmit = async (data: Omit<PurchasePayment, "id" | "paymentNumber" | "createdAt" | "updatedAt">) => {
    try {
      onSave(data);
      success("Payment Saved", payment ? "Payment updated successfully." : "Payment recorded successfully.");
      onClose();
    } catch (err) {
      error("Error", "Failed to save payment. Please try again.");
    }
  };

  const vendorOptions = vendors.map((v) => ({
    value: v.id,
    label: v.name,
  }));

  const orderOptions = purchaseOrders
    .filter((o) => o.paymentStatus !== "paid")
    .map((o) => ({
      value: o.id,
      label: `${o.orderNumber} - $${o.total.toFixed(2)} (${o.paymentStatus})`,
    }));

  const paymentMethodOptions = [
    { value: "cash", label: "Cash" },
    { value: "credit_card", label: "Credit Card" },
    { value: "bank_transfer", label: "Bank Transfer" },
    { value: "wire_transfer", label: "Wire Transfer" },
    { value: "check", label: "Check" },
    { value: "other", label: "Other" },
  ];

  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "completed", label: "Completed" },
    { value: "failed", label: "Failed" },
    { value: "cancelled", label: "Cancelled" },
    { value: "refunded", label: "Refunded" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={payment ? "Edit Payment" : "Record Payment"}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Payment Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {orderOptions.length > 0 && (
              <Select
                label="Purchase Order (Optional)"
                {...register("purchaseOrderId")}
                error={errors.purchaseOrderId?.message}
                options={[{ value: "", label: "None" }, ...orderOptions]}
              />
            )}

            <Select
              label="Vendor *"
              {...register("vendorId", { required: "Vendor is required" })}
              error={errors.vendorId?.message}
              options={vendorOptions}
              disabled={!!payment || !!purchaseOrderId}
            />

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="Payment Date *"
                {...register("paymentDate", { required: "Payment date is required" })}
                error={errors.paymentDate?.message}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="Due Date"
                {...register("dueDate")}
                error={errors.dueDate?.message}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="number"
                label="Amount *"
                {...register("amount", {
                  required: "Amount is required",
                  min: { value: 0.01, message: "Amount must be greater than 0" },
                  valueAsNumber: true,
                })}
                error={errors.amount?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <Select
              label="Payment Method *"
              {...register("paymentMethod", { required: "Payment method is required" })}
              error={errors.paymentMethod?.message}
              options={paymentMethodOptions}
            />

            <Select
              label="Status *"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <Input
              type="text"
              label="Reference Number"
              {...register("reference")}
              error={errors.reference?.message}
              placeholder="Transaction or reference number"
            />
          </div>
        </div>

        {paymentMethod === "check" && (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
              Check Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                type="text"
                label="Check Number"
                {...register("checkNumber")}
                error={errors.checkNumber?.message}
                placeholder="Check number"
              />

              <Input
                type="text"
                label="Bank Name"
                {...register("bankName")}
                error={errors.bankName?.message}
                placeholder="Bank name"
              />
            </div>
          </div>
        )}

        {(paymentMethod === "bank_transfer" || paymentMethod === "wire_transfer") && (
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
              Bank Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                type="text"
                label="Bank Name"
                {...register("bankName")}
                error={errors.bankName?.message}
                placeholder="Bank name"
              />

              <Input
                type="text"
                label="Account Number"
                {...register("accountNumber")}
                error={errors.accountNumber?.message}
                placeholder="Account number (last 4 digits)"
              />
            </div>
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Additional Information
          </h3>
          <div className="md:col-span-2">
            <Textarea
              label="Notes"
              {...register("notes")}
              placeholder="Additional notes or comments about the payment"
              rows={3}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {payment ? "Update Payment" : "Record Payment"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

