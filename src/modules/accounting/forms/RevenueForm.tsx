import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Revenue } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { DollarSign, Calendar } from "lucide-react";

interface RevenueFormProps {
  isOpen: boolean;
  onClose: () => void;
  revenue?: Revenue | null;
  onSave: (
    revenue: Omit<Revenue, "id" | "revenueNumber" | "createdAt" | "updatedAt">
  ) => void;
  customers?: Array<{ id: string; name: string }>;
  departments?: Array<{ id: string; name: string }>;
  projects?: Array<{ id: string; name: string }>;
  invoices?: Array<{
    id: string;
    invoiceNumber: string;
    customerId: string;
    total: number;
  }>;
}

export const RevenueForm = ({
  isOpen,
  onClose,
  revenue,
  onSave,
  customers = [],
  departments = [],
  projects = [],
  invoices = [],
}: RevenueFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<
    Omit<Revenue, "id" | "revenueNumber" | "createdAt" | "updatedAt">
  >({
    defaultValues: revenue || {
      source: "",
      category: "",
      subCategory: "",
      description: "",
      amount: 0,
      tax: 0,
      discount: 0,
      total: 0,
      date: new Date().toISOString().split("T")[0],
      dueDate: "",
      status: "pending",
      paymentMethod: "bank_transfer",
      paymentDate: "",
      customer: "",
      customerId: "",
      invoiceId: "",
      invoiceNumber: "",
      department: "",
      departmentId: "",
      project: "",
      projectId: "",
      accountCode: "",
      accountName: "",
      costCenter: "",
      budgetCode: "",
      currency: "USD",
      exchangeRate: 1,
      notes: "",
      attachments: [],
      createdBy: "admin",
    },
  });

  const amount = watch("amount") || 0;
  const tax = watch("tax") || 0;
  const discount = watch("discount") || 0;

  useEffect(() => {
    const calculatedTotal = amount + tax - (discount || 0);
    setValue("total", Math.max(0, calculatedTotal));
  }, [amount, tax, discount, setValue]);

  useEffect(() => {
    if (revenue) {
      reset({
        source: revenue.source,
        category: revenue.category,
        subCategory: revenue.subCategory || "",
        description: revenue.description,
        amount: revenue.amount,
        tax: revenue.tax,
        discount: revenue.discount || 0,
        total: revenue.total,
        date: revenue.date.split("T")[0],
        dueDate: revenue.dueDate?.split("T")[0] || "",
        status: revenue.status,
        paymentMethod: revenue.paymentMethod || "bank_transfer",
        paymentDate: revenue.paymentDate?.split("T")[0] || "",
        customer: revenue.customer || "",
        customerId: revenue.customerId || "",
        invoiceId: revenue.invoiceId || "",
        invoiceNumber: revenue.invoiceNumber || "",
        department: revenue.department || "",
        departmentId: revenue.departmentId || "",
        project: revenue.project || "",
        projectId: revenue.projectId || "",
        accountCode: revenue.accountCode || "",
        accountName: revenue.accountName || "",
        costCenter: revenue.costCenter || "",
        budgetCode: revenue.budgetCode || "",
        currency: revenue.currency || "USD",
        exchangeRate: revenue.exchangeRate || 1,
        notes: revenue.notes || "",
        attachments: revenue.attachments || [],
        createdBy: revenue.createdBy,
      });
    } else {
      reset({
        source: "",
        category: "",
        subCategory: "",
        description: "",
        amount: 0,
        tax: 0,
        discount: 0,
        total: 0,
        date: new Date().toISOString().split("T")[0],
        dueDate: "",
        status: "pending",
        paymentMethod: "bank_transfer",
        paymentDate: "",
        customer: "",
        customerId: "",
        invoiceId: "",
        invoiceNumber: "",
        department: "",
        departmentId: "",
        project: "",
        projectId: "",
        accountCode: "",
        accountName: "",
        costCenter: "",
        budgetCode: "",
        currency: "USD",
        exchangeRate: 1,
        notes: "",
        attachments: [],
        createdBy: "admin",
      });
    }
  }, [revenue, reset]);

  useEffect(() => {
    if (watch("invoiceId")) {
      const invoice = invoices.find((inv) => inv.id === watch("invoiceId"));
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
  }, [watch("invoiceId"), invoices, customers, setValue]);

  useEffect(() => {
    if (watch("customerId")) {
      const customer = customers.find((c) => c.id === watch("customerId"));
      if (customer) {
        setValue("customer", customer.name);
      }
    }
  }, [watch("customerId"), customers, setValue]);

  useEffect(() => {
    if (watch("departmentId")) {
      const dept = departments.find((d) => d.id === watch("departmentId"));
      if (dept) {
        setValue("department", dept.name);
      }
    }
  }, [watch("departmentId"), departments, setValue]);

  useEffect(() => {
    if (watch("projectId")) {
      const proj = projects.find((p) => p.id === watch("projectId"));
      if (proj) {
        setValue("project", proj.name);
      }
    }
  }, [watch("projectId"), projects, setValue]);

  const onSubmit = async (
    data: Omit<Revenue, "id" | "revenueNumber" | "createdAt" | "updatedAt">
  ) => {
    try {
      onSave(data);
      success(
        "Revenue Saved",
        revenue
          ? "Revenue updated successfully."
          : "Revenue created successfully."
      );
      onClose();
    } catch (err) {
      error("Error", "Failed to save revenue. Please try again.");
    }
  };

  const sourceOptions = [
    { value: "Sales", label: "Sales" },
    { value: "Services", label: "Services" },
    { value: "Interest", label: "Interest Income" },
    { value: "Investment", label: "Investment Income" },
    { value: "Rental", label: "Rental Income" },
    { value: "Other", label: "Other Income" },
  ];

  const categoryOptions = [
    { value: "Product Sales", label: "Product Sales" },
    { value: "Service Revenue", label: "Service Revenue" },
    { value: "Subscription", label: "Subscription" },
    { value: "Licensing", label: "Licensing" },
    { value: "Consulting", label: "Consulting" },
    { value: "Other", label: "Other" },
  ];

  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "confirmed", label: "Confirmed" },
    { value: "received", label: "Received" },
    { value: "cancelled", label: "Cancelled" },
  ];

  const paymentMethodOptions = [
    { value: "cash", label: "Cash" },
    { value: "credit_card", label: "Credit Card" },
    { value: "bank_transfer", label: "Bank Transfer" },
    { value: "check", label: "Check" },
    { value: "wire_transfer", label: "Wire Transfer" },
    { value: "other", label: "Other" },
  ];

  const currencyOptions = [
    { value: "USD", label: "USD - US Dollar" },
    { value: "EUR", label: "EUR - Euro" },
    { value: "GBP", label: "GBP - British Pound" },
    { value: "JPY", label: "JPY - Japanese Yen" },
    { value: "CAD", label: "CAD - Canadian Dollar" },
  ];

  const customerOptions = customers.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  const invoiceOptions = invoices.map((inv) => ({
    value: inv.id,
    label: `${inv.invoiceNumber} - $${inv.total.toFixed(2)}`,
  }));

  const departmentOptions = departments.map((d) => ({
    value: d.id,
    label: d.name,
  }));

  const projectOptions = projects.map((p) => ({
    value: p.id,
    label: p.name,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={revenue ? "Edit Revenue" : "Create New Revenue"}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Revenue Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Source *"
              {...register("source", { required: "Source is required" })}
              error={errors.source?.message}
              options={sourceOptions}
            />

            <Select
              label="Category *"
              {...register("category", { required: "Category is required" })}
              error={errors.category?.message}
              options={categoryOptions}
            />

            <Input
              type="text"
              label="Sub Category"
              {...register("subCategory")}
              placeholder="Sub category"
            />

            <div className="md:col-span-2">
              <Textarea
                label="Description *"
                {...register("description", {
                  required: "Description is required",
                })}
                error={errors.description?.message}
                placeholder="Revenue description"
                rows={3}
              />
            </div>

            {invoices.length > 0 && (
              <Select
                label="Invoice (Optional)"
                {...register("invoiceId")}
                options={[{ value: "", label: "None" }, ...invoiceOptions]}
              />
            )}

            {customers.length > 0 && (
              <Select
                label="Customer"
                {...register("customerId")}
                options={[{ value: "", label: "None" }, ...customerOptions]}
                disabled={!!watch("invoiceId")}
              />
            )}

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="number"
                label="Amount *"
                {...register("amount", {
                  required: "Amount is required",
                  min: {
                    value: 0.01,
                    message: "Amount must be greater than 0",
                  },
                  valueAsNumber: true,
                })}
                error={errors.amount?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="number"
                label="Tax"
                {...register("tax", { min: 0, valueAsNumber: true })}
                error={errors.tax?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="number"
                label="Discount"
                {...register("discount", { min: 0, valueAsNumber: true })}
                error={errors.discount?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="number"
                label="Total"
                {...register("total", { valueAsNumber: true })}
                error={errors.total?.message}
                className="pl-10"
                step="0.01"
                disabled
              />
            </div>

            <div className="relative">
              <Calendar
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="date"
                label="Date *"
                {...register("date", { required: "Date is required" })}
                error={errors.date?.message}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Calendar
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="date"
                label="Due Date"
                {...register("dueDate")}
                error={errors.dueDate?.message}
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
              label="Payment Method"
              {...register("paymentMethod")}
              options={paymentMethodOptions}
            />

            {watch("paymentMethod") && watch("paymentMethod") !== "cash" && (
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-8 text-gray-400 z-10"
                  size={18}
                />
                <Input
                  type="date"
                  label="Payment Date"
                  {...register("paymentDate")}
                  className="pl-10"
                />
              </div>
            )}

            {departments.length > 0 && (
              <Select
                label="Department"
                {...register("departmentId")}
                options={[{ value: "", label: "None" }, ...departmentOptions]}
              />
            )}

            {projects.length > 0 && (
              <Select
                label="Project"
                {...register("projectId")}
                options={[{ value: "", label: "None" }, ...projectOptions]}
              />
            )}

            <Input
              type="text"
              label="Account Code"
              {...register("accountCode")}
              placeholder="Account code"
            />

            <Input
              type="text"
              label="Account Name"
              {...register("accountName")}
              placeholder="Account name"
            />

            <Input
              type="text"
              label="Cost Center"
              {...register("costCenter")}
              placeholder="Cost center code"
            />

            <Input
              type="text"
              label="Budget Code"
              {...register("budgetCode")}
              placeholder="Budget code"
            />

            <Select
              label="Currency"
              {...register("currency")}
              options={currencyOptions}
            />

            {watch("currency") && watch("currency") !== "USD" && (
              <Input
                type="number"
                label="Exchange Rate"
                {...register("exchangeRate", {
                  min: 0.0001,
                  valueAsNumber: true,
                })}
                error={errors.exchangeRate?.message}
                step="0.0001"
              />
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Additional Information
          </h3>
          <div className="md:col-span-2">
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
            {revenue ? "Update Revenue" : "Create Revenue"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
