import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Expense } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { DollarSign, Calendar, Building2, FileText, Tag, CreditCard } from "lucide-react";

interface ExpenseFormProps {
  isOpen: boolean;
  onClose: () => void;
  expense?: Expense | null;
  onSave: (expense: Omit<Expense, "id" | "expenseNumber" | "createdAt" | "updatedAt">) => void;
  departments?: Array<{ id: string; name: string }>;
  projects?: Array<{ id: string; name: string }>;
  vendors?: Array<{ id: string; name: string }>;
}

export const ExpenseForm = ({
  isOpen,
  onClose,
  expense,
  onSave,
  departments = [],
  projects = [],
  vendors = [],
}: ExpenseFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<Expense, "id" | "expenseNumber" | "createdAt" | "updatedAt">>({
    defaultValues: expense || {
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
      receipt: "",
      receiptNumber: "",
      vendor: "",
      vendorId: "",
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
    if (expense) {
      reset({
        category: expense.category,
        subCategory: expense.subCategory || "",
        description: expense.description,
        amount: expense.amount,
        tax: expense.tax,
        discount: expense.discount || 0,
        total: expense.total,
        date: expense.date.split("T")[0],
        dueDate: expense.dueDate?.split("T")[0] || "",
        status: expense.status,
        paymentMethod: expense.paymentMethod || "bank_transfer",
        paymentDate: expense.paymentDate?.split("T")[0] || "",
        receipt: expense.receipt || "",
        receiptNumber: expense.receiptNumber || "",
        vendor: expense.vendor || "",
        vendorId: expense.vendorId || "",
        department: expense.department || "",
        departmentId: expense.departmentId || "",
        project: expense.project || "",
        projectId: expense.projectId || "",
        accountCode: expense.accountCode || "",
        accountName: expense.accountName || "",
        costCenter: expense.costCenter || "",
        budgetCode: expense.budgetCode || "",
        currency: expense.currency || "USD",
        exchangeRate: expense.exchangeRate || 1,
        notes: expense.notes || "",
        attachments: expense.attachments || [],
        createdBy: expense.createdBy,
      });
    } else {
      reset({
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
        receipt: "",
        receiptNumber: "",
        vendor: "",
        vendorId: "",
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
  }, [expense, reset]);

  useEffect(() => {
    if (watch("vendorId")) {
      const vendor = vendors.find((v) => v.id === watch("vendorId"));
      if (vendor) {
        setValue("vendor", vendor.name);
      }
    }
  }, [watch("vendorId"), vendors, setValue]);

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

  const onSubmit = async (data: Omit<Expense, "id" | "expenseNumber" | "createdAt" | "updatedAt">) => {
    try {
      onSave(data);
      success("Expense Saved", expense ? "Expense updated successfully." : "Expense created successfully.");
      onClose();
    } catch (err) {
      error("Error", "Failed to save expense. Please try again.");
    }
  };

  const categoryOptions = [
    { value: "Office Supplies", label: "Office Supplies" },
    { value: "Utilities", label: "Utilities" },
    { value: "Marketing", label: "Marketing" },
    { value: "Travel", label: "Travel" },
    { value: "Rent", label: "Rent" },
    { value: "Salaries", label: "Salaries" },
    { value: "Insurance", label: "Insurance" },
    { value: "Professional Services", label: "Professional Services" },
    { value: "Equipment", label: "Equipment" },
    { value: "Maintenance", label: "Maintenance" },
    { value: "Other", label: "Other" },
  ];

  const statusOptions = [
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "paid", label: "Paid" },
    { value: "rejected", label: "Rejected" },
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

  const departmentOptions = departments.map((d) => ({
    value: d.id,
    label: d.name,
  }));

  const projectOptions = projects.map((p) => ({
    value: p.id,
    label: p.name,
  }));

  const vendorOptions = vendors.map((v) => ({
    value: v.id,
    label: v.name,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={expense ? "Edit Expense" : "Create New Expense"}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Expense Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                {...register("description", { required: "Description is required" })}
                error={errors.description?.message}
                placeholder="Expense description"
                rows={3}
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

            <div className="relative">
              <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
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
              <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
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
              <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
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
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="Date *"
                {...register("date", { required: "Date is required" })}
                error={errors.date?.message}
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
                <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
                <Input
                  type="date"
                  label="Payment Date"
                  {...register("paymentDate")}
                  className="pl-10"
                />
              </div>
            )}

            {vendors.length > 0 && (
              <Select
                label="Vendor"
                {...register("vendorId")}
                options={[{ value: "", label: "None" }, ...vendorOptions]}
              />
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
                {...register("exchangeRate", { min: 0.0001, valueAsNumber: true })}
                error={errors.exchangeRate?.message}
                step="0.0001"
              />
            )}

            <Input
              type="text"
              label="Receipt Number"
              {...register("receiptNumber")}
              placeholder="Receipt number"
            />

            <Input
              type="text"
              label="Receipt URL"
              {...register("receipt")}
              placeholder="Receipt file URL or path"
            />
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
            {expense ? "Update Expense" : "Create Expense"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

