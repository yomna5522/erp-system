import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Department } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";
import { Building } from "lucide-react";

interface DepartmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  department?: Department | null;
  onSave: (department: Omit<Department, "id">) => void;
  managers: Array<{ id: string; name: string }>;
}

export const DepartmentForm = ({
  isOpen,
  onClose,
  department,
  onSave,
  managers,
}: DepartmentFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Omit<Department, "id">>({
    defaultValues: department || {
      name: "",
      code: "",
      managerId: "",
      managerName: "",
      description: "",
      budget: 0,
      status: "active",
    },
  });

  useEffect(() => {
    if (department) {
      reset({
        name: department.name,
        code: department.code,
        managerId: department.managerId || "",
        managerName: department.managerName || "",
        description: department.description || "",
        budget: department.budget || 0,
        status: department.status,
      });
    } else {
      reset({
        name: "",
        code: "",
        managerId: "",
        managerName: "",
        description: "",
        budget: 0,
        status: "active",
      });
    }
  }, [department, reset]);

  const onSubmit = async (data: Omit<Department, "id">) => {
    try {
      const selectedManager = managers.find((m) => m.id === data.managerId);
      const departmentData: Omit<Department, "id"> = {
        ...data,
        managerName: selectedManager?.name || "",
      };

      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(departmentData);
      success(
        department ? t("hr.departmentUpdated") : t("hr.departmentCreated"),
        department
          ? t("hr.departmentUpdatedMessage").replace("{name}", data.name)
          : t("hr.departmentCreatedMessage").replace("{name}", data.name)
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("hr.failedToSaveDepartment"));
    }
  };

  const managerOptions = managers.map((mgr) => ({
    value: mgr.id,
    label: mgr.name,
  }));

  const statusOptions = [
    { value: "active", label: t("hr.active") },
    { value: "inactive", label: t("hr.inactive") },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={department ? t("hr.editDepartment") : t("hr.addDepartment")}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("hr.departmentInformation")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Building
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="text"
                label={t("hr.departmentName")}
                {...register("name", {
                  required: t("common.required"),
                  minLength: {
                    value: 2,
                    message:
                      t("common.mustBeAtLeast") + " 2 " + t("common.characters"),
                  },
                })}
                error={errors.name?.message}
                placeholder="Sales Department"
                className="pl-10"
              />
            </div>

            <Input
              type="text"
              label={t("hr.departmentCode")}
              {...register("code", {
                required: t("common.required"),
              })}
              error={errors.code?.message}
              placeholder="SALES-001"
            />

            <Select
              label={t("hr.manager")}
              {...register("managerId")}
              error={errors.managerId?.message}
              options={managerOptions}
            />

            <div className="relative">
              <Input
                type="number"
                label={t("hr.budget")}
                {...register("budget", {
                  min: { value: 0, message: t("common.invalid") },
                  valueAsNumber: true,
                })}
                error={errors.budget?.message}
                placeholder="100000"
                step="0.01"
              />
            </div>

            <Select
              label={t("hr.status")}
              {...register("status", { required: t("common.required") })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <div className="md:col-span-2">
              <Textarea
                label={t("common.description")}
                {...register("description")}
                placeholder={t("common.description")}
                rows={3}
              />
            </div>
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
            {department ? t("common.save") : t("common.add")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

