import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import type { Employee } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";

interface EmployeeFormProps {
  isOpen: boolean;
  onClose: () => void;
  employee?: Employee | null;
  onSave: (employee: Omit<Employee, "id">) => void;
  departments: string[];
}

export const EmployeeForm = ({
  isOpen,
  onClose,
  employee,
  onSave,
  departments,
}: EmployeeFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Omit<Employee, "id">>({
    defaultValues: employee || {
      name: "",
      email: "",
      department: "",
      position: "",
      salary: 0,
      hireDate: "",
      status: "active",
    },
  });

  useEffect(() => {
    if (employee) {
      reset(employee);
    } else {
      reset({
        name: "",
        email: "",
        department: "",
        position: "",
        salary: 0,
        hireDate: "",
        status: "active",
      });
    }
  }, [employee, reset]);

  const onSubmit = async (data: Omit<Employee, "id">) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      onSave(data);
      success(
        employee ? t("hr.employeeUpdated") : t("hr.employeeCreated"),
        employee
          ? t("hr.employeeUpdatedMessage").replace("{name}", data.name)
          : t("hr.employeeCreatedMessage").replace("{name}", data.name)
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("hr.saveFailed"));
    }
  };

  const departmentOptions = departments.map((dept) => ({
    value: dept,
    label: dept,
  }));

  const statusOptions = [
    { value: "active", label: t("hr.active") },
    { value: "inactive", label: t("hr.inactive") },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={employee ? t("hr.editEmployeeTitle") : t("hr.addNewEmployee")}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("hr.employeeInformation")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label={t("hr.fullName")}
              {...register("name", {
                required: t("common.required"),
                minLength: {
                  value: 2,
                  message:
                    t("common.mustBeAtLeast") + " 2 " + t("common.characters"),
                },
              })}
              error={errors.name?.message}
              placeholder="John Doe"
            />

            <Input
              label={t("hr.email")}
              type="email"
              {...register("email", {
                required: t("common.required"),
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: t("common.invalidEmail"),
                },
              })}
              error={errors.email?.message}
              placeholder="john.doe@example.com"
            />

            <Select
              label={t("hr.department")}
              {...register("department", {
                required: t("common.required"),
              })}
              error={errors.department?.message}
              options={departmentOptions}
            />

            <Input
              label={t("hr.position")}
              {...register("position", { required: t("common.required") })}
              error={errors.position?.message}
              placeholder="Software Engineer"
            />

            <Input
              label={t("hr.salary")}
              type="number"
              {...register("salary", {
                required: t("common.required"),
                min: { value: 0, message: t("common.invalid") },
                valueAsNumber: true,
              })}
              error={errors.salary?.message}
              placeholder="75000"
            />

            <Input
              label={t("hr.hireDate")}
              type="date"
              {...register("hireDate", { required: t("common.required") })}
              error={errors.hireDate?.message}
            />

            <Select
              label={t("hr.status")}
              {...register("status", { required: t("common.required") })}
              error={errors.status?.message}
              options={statusOptions}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
          >
            {t("common.cancel")}
          </Button>
          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            {employee ? t("common.save") : t("common.add")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
