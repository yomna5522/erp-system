import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Payroll } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";
import { DollarSign, Calendar } from "lucide-react";

interface PayrollFormProps {
  isOpen: boolean;
  onClose: () => void;
  payroll?: Payroll | null;
  onSave: (payroll: Omit<Payroll, "id">) => void;
  employees: Array<{
    id: string;
    name: string;
    email: string;
    department: string;
    position: string;
    salary: number;
  }>;
}

export const PayrollForm = ({
  isOpen,
  onClose,
  payroll,
  onSave,
  employees,
}: PayrollFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<Payroll, "id">>({
    defaultValues: payroll || {
      employeeId: "",
      employeeName: "",
      employeeEmail: "",
      department: "",
      position: "",
      payPeriod: new Date().toISOString().slice(0, 7),
      payDate: new Date().toISOString().split("T")[0],
      baseSalary: 0,
      hoursWorked: 160,
      overtimeHours: 0,
      overtimePay: 0,
      bonuses: 0,
      allowances: 0,
      deductions: 0,
      tax: 0,
      socialSecurity: 0,
      healthInsurance: 0,
      retirement: 0,
      grossPay: 0,
      netPay: 0,
      status: "draft",
      createdBy: "admin",
    },
  });

  const selectedEmployeeId = watch("employeeId");
  const baseSalary = watch("baseSalary");
  const hoursWorked = watch("hoursWorked");
  const overtimeHours = watch("overtimeHours");
  const bonuses = watch("bonuses");
  const allowances = watch("allowances");
  const deductions = watch("deductions");

  useEffect(() => {
    if (selectedEmployeeId) {
      const employee = employees.find((e) => e.id === selectedEmployeeId);
      if (employee) {
        setValue("employeeName", employee.name);
        setValue("employeeEmail", employee.email);
        setValue("department", employee.department);
        setValue("position", employee.position);
        setValue("baseSalary", employee.salary);
      }
    }
  }, [selectedEmployeeId, employees, setValue]);

  useEffect(() => {
    if (payroll) {
      reset({
        employeeId: payroll.employeeId,
        employeeName: payroll.employeeName,
        employeeEmail: payroll.employeeEmail,
        department: payroll.department,
        position: payroll.position,
        payPeriod: payroll.payPeriod,
        payDate: payroll.payDate,
        baseSalary: payroll.baseSalary,
        hoursWorked: payroll.hoursWorked,
        overtimeHours: payroll.overtimeHours,
        overtimePay: payroll.overtimePay,
        bonuses: payroll.bonuses,
        allowances: payroll.allowances,
        deductions: payroll.deductions,
        tax: payroll.tax,
        socialSecurity: payroll.socialSecurity,
        healthInsurance: payroll.healthInsurance,
        retirement: payroll.retirement,
        grossPay: payroll.grossPay,
        netPay: payroll.netPay,
        status: payroll.status,
        paymentMethod: payroll.paymentMethod,
        paymentDate: payroll.paymentDate,
        bankAccount: payroll.bankAccount,
        notes: payroll.notes,
        createdBy: payroll.createdBy,
      });
    }
  }, [payroll, reset]);

  useEffect(() => {
    // Calculate payroll components
    const monthlySalary = baseSalary || 0;
    const hourlyRate = monthlySalary / 160; // Assuming 160 hours per month
    const overtime = Math.max(0, (hoursWorked || 0) - 160);
    const overtimePayAmount = overtime * hourlyRate * 1.5; // 1.5x for overtime

    const bonusesAmount = bonuses || 0;
    const allowancesAmount = allowances || 0;
    const deductionsAmount = deductions || 0;

    const grossPayAmount =
      monthlySalary + overtimePayAmount + bonusesAmount + allowancesAmount;

    // Tax calculation (simplified - 20% of gross)
    const taxAmount = grossPayAmount * 0.2;

    // Social Security (6.2% of gross)
    const socialSecurityAmount = grossPayAmount * 0.062;

    // Health Insurance (2.5% of gross)
    const healthInsuranceAmount = grossPayAmount * 0.025;

    // Retirement (5% of gross)
    const retirementAmount = grossPayAmount * 0.05;

    const totalDeductions =
      taxAmount +
      socialSecurityAmount +
      healthInsuranceAmount +
      retirementAmount +
      deductionsAmount;
    const netPayAmount = grossPayAmount - totalDeductions;

    setValue("overtimePay", overtimePayAmount);
    setValue("tax", taxAmount);
    setValue("socialSecurity", socialSecurityAmount);
    setValue("healthInsurance", healthInsuranceAmount);
    setValue("retirement", retirementAmount);
    setValue("grossPay", grossPayAmount);
    setValue("netPay", netPayAmount);
  }, [
    baseSalary,
    hoursWorked,
    overtimeHours,
    bonuses,
    allowances,
    deductions,
    setValue,
  ]);

  const onSubmit = async (data: Omit<Payroll, "id">) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success(
        payroll ? t("hr.payrollUpdated") : t("hr.payrollCreated"),
        payroll ? t("hr.payrollUpdatedMessage") : t("hr.payrollCreatedMessage")
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("hr.failedToSavePayroll"));
    }
  };

  const employeeOptions = employees.map((emp) => ({
    value: emp.id,
    label: `${emp.name} (${emp.position})`,
  }));

  const statusOptions = [
    { value: "draft", label: t("hr.draft") },
    { value: "pending", label: t("hr.pending") },
    { value: "approved", label: t("hr.approved") },
    { value: "paid", label: t("hr.paid") },
    { value: "cancelled", label: t("hr.cancelled") },
  ];

  const paymentMethodOptions = [
    { value: "direct_deposit", label: t("hr.directDeposit") },
    { value: "bank_transfer", label: t("hr.bankTransfer") },
    { value: "check", label: t("hr.check") },
    { value: "cash", label: t("hr.cash") },
  ];

  const grossPay = watch("grossPay");
  const netPay = watch("netPay");
  const tax = watch("tax");
  const socialSecurity = watch("socialSecurity");
  const healthInsurance = watch("healthInsurance");
  const retirement = watch("retirement");

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={payroll ? t("hr.editPayroll") : t("hr.createPayroll")}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("hr.payrollInformation")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label={`${t("hr.employee")} *`}
              {...register("employeeId", { required: t("common.required") })}
              error={errors.employeeId?.message}
              options={employeeOptions}
              disabled={!!payroll}
            />

            <Input
              type="month"
              label={`${t("hr.payPeriod")} *`}
              {...register("payPeriod", { required: t("common.required") })}
              error={errors.payPeriod?.message}
            />

            <div className="relative">
              <Calendar
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="date"
                label={`${t("hr.payDate")} *`}
                {...register("payDate", { required: t("common.required") })}
                error={errors.payDate?.message}
                className="pl-10"
              />
            </div>

            <Select
              label={`${t("hr.status")} *`}
              {...register("status", { required: t("common.required") })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="number"
                label={`${t("hr.baseSalary")} *`}
                {...register("baseSalary", {
                  required: t("common.required"),
                  min: { value: 0, message: t("common.invalid") },
                })}
                error={errors.baseSalary?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <Input
              type="number"
              label={t("hr.hoursWorked")}
              {...register("hoursWorked", { min: 0 })}
              error={errors.hoursWorked?.message}
              step="0.1"
            />

            <Input
              type="number"
              label={t("hr.overtimeHours")}
              {...register("overtimeHours", { min: 0 })}
              error={errors.overtimeHours?.message}
              step="0.1"
            />

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="number"
                label={t("hr.bonuses")}
                {...register("bonuses", { min: 0 })}
                error={errors.bonuses?.message}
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
                label={t("hr.allowances")}
                {...register("allowances", { min: 0 })}
                error={errors.allowances?.message}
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
                label={t("hr.deductions")}
                {...register("deductions", { min: 0 })}
                error={errors.deductions?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <Select
              label={t("hr.paymentMethod")}
              {...register("paymentMethod")}
              options={paymentMethodOptions}
            />

            {watch("paymentMethod") === "direct_deposit" && (
              <Input
                type="text"
                label={t("hr.bankAccount")}
                {...register("bankAccount")}
                placeholder="****1234"
              />
            )}

            <div className="relative">
              <Calendar
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="date"
                label={t("hr.paymentDate")}
                {...register("paymentDate")}
                className="pl-10"
              />
            </div>
          </div>

          {/* Payroll Summary */}
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 space-y-4 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              {t("hr.payrollSummary")}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("hr.baseSalary")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $
                    {baseSalary?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("hr.overtimePay")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $
                    {watch("overtimePay")?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("hr.bonuses")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $
                    {bonuses?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("hr.allowances")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $
                    {allowances?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </span>
                </div>
                <div className="border-t border-gray-300 dark:border-gray-600 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {t("hr.grossPay")}:
                    </span>
                    <span className="font-bold text-primary-600 dark:text-primary-400">
                      $
                      {grossPay?.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }) || "0.00"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("hr.tax")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $
                    {tax?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("hr.socialSecurity")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $
                    {socialSecurity?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("hr.healthInsurance")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $
                    {healthInsurance?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("hr.retirement")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $
                    {retirement?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("hr.otherDeductions")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    $
                    {deductions?.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }) || "0.00"}
                  </span>
                </div>
                <div className="border-t border-gray-300 dark:border-gray-600 pt-2 mt-2">
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {t("hr.netPay")}:
                    </span>
                    <span className="font-bold text-green-600 dark:text-green-400">
                      $
                      {netPay?.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      }) || "0.00"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-2 mt-6">
            <Textarea
              label={t("common.notes")}
              {...register("notes")}
              placeholder={t("common.notes")}
              rows={3}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {payroll ? t("hr.updatePayroll") : t("hr.createPayrollButton")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
