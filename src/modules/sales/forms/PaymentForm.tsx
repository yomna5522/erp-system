import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Payment } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { DollarSign, CreditCard, Calendar } from "lucide-react";

interface PaymentFormProps {
  isOpen: boolean;
  onClose: () => void;
  payment?: Payment | null;
  onSave: (payment: Omit<Payment, "id" | "paymentNumber" | "createdAt" | "updatedAt">) => void;
  customers: Array<{ id: string; name: string }>;
  invoices: Array<{ id: string; invoiceNumber: string; customerId: string; total: number; status: string }>;
}

export const PaymentForm = ({
  isOpen,
  onClose,
  payment,
  onSave,
  customers,
  invoices,
}: PaymentFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<Payment, "id" | "paymentNumber" | "createdAt" | "updatedAt">>({
    defaultValues: payment || {
      invoiceId: "",
      invoiceNumber: "",
      customer: "",
      customerId: "",
      amount: 0,
      paymentMethod: "bank_transfer",
      paymentDate: new Date().toISOString().split("T")[0],
      reference: "",
      notes: "",
      status: "pending",
      createdBy: "admin",
    },
  });

  const invoiceId = watch("invoiceId");
  const customerId = watch("customerId");

  useEffect(() => {
    if (invoiceId) {
      const invoice = invoices.find((inv) => inv.id === invoiceId);
      if (invoice) {
        setValue("invoiceNumber", invoice.invoiceNumber);
        setValue("customerId", invoice.customerId);
        setValue("amount", invoice.total);
        const customer = customers.find((c) => c.id === invoice.customerId);
        if (customer) {
          setValue("customer", customer.name);
        }
      }
    }
  }, [invoiceId, invoices, customers, setValue]);

  useEffect(() => {
    if (customerId) {
      const customer = customers.find((c) => c.id === customerId);
      if (customer) {
        setValue("customer", customer.name);
      }
    }
  }, [customerId, customers, setValue]);

  useEffect(() => {
    if (payment) {
      reset({
        invoiceId: payment.invoiceId || "",
        invoiceNumber: payment.invoiceNumber || "",
        customer: payment.customer,
        customerId: payment.customerId,
        amount: payment.amount,
        paymentMethod: payment.paymentMethod,
        paymentDate: payment.paymentDate.split("T")[0],
        reference: payment.reference || "",
        notes: payment.notes || "",
        status: payment.status,
        createdBy: payment.createdBy,
      });
    } else {
      reset({
        invoiceId: "",
        invoiceNumber: "",
        customer: "",
        customerId: "",
        amount: 0,
        paymentMethod: "bank_transfer",
        paymentDate: new Date().toISOString().split("T")[0],
        reference: "",
        notes: "",
        status: "pending",
        createdBy: "admin",
      });
    }
  }, [payment, reset]);

  const onSubmit = async (data: Omit<Payment, "id" | "paymentNumber" | "createdAt" | "updatedAt">) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success(
        payment ? "Payment Updated" : "Payment Recorded",
        `Payment has been ${payment ? "updated" : "recorded"} successfully.`
      );
      onClose();
      reset();
    } catch (err) {
      error("Error", "Failed to save payment. Please try again.");
    }
  };

  const customerOptions = customers.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  const invoiceOptions = invoices
    .filter((inv) => inv.status !== "paid" && inv.status !== "cancelled")
    .map((inv) => ({
      value: inv.id,
      label: `${inv.invoiceNumber} - $${inv.total.toFixed(2)}`,
    }));

  const paymentMethodOptions = [
    { value: "cash", label: "Cash" },
    { value: "credit_card", label: "Credit Card" },
    { value: "bank_transfer", label: "Bank Transfer" },
    { value: "check", label: "Check" },
    { value: "other", label: "Other" },
  ];

  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "completed", label: "Completed" },
    { value: "failed", label: "Failed" },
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
          <Select
            label="Invoice (Optional)"
            {...register("invoiceId")}
            options={[{ value: "", label: "None" }, ...invoiceOptions]}
            onChange={(e) => {
              const selectedInvoice = invoices.find((inv) => inv.id === e.target.value);
              if (selectedInvoice) {
                setValue("invoiceId", e.target.value);
                setValue("invoiceNumber", selectedInvoice.invoiceNumber);
                setValue("customerId", selectedInvoice.customerId);
                setValue("amount", selectedInvoice.total);
                const customer = customers.find((c) => c.id === selectedInvoice.customerId);
                if (customer) {
                  setValue("customer", customer.name);
                }
              }
            }}
          />

          <Select
            label="Customer *"
            {...register("customerId", { required: "Customer is required" })}
            error={errors.customerId?.message}
            options={customerOptions}
            disabled={!!payment || !!invoiceId}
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
            <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
            <Input
              type="number"
              label="Amount *"
              {...register("amount", {
                required: "Amount is required",
                min: { value: 0.01, message: "Amount must be greater than 0" },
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
            placeholder="Transaction/Check number"
          />

          <div className="md:col-span-2">
            <Textarea
              label="Notes"
              {...register("notes")}
              placeholder="Additional notes or comments"
              rows={3}
            />
          </div>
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

