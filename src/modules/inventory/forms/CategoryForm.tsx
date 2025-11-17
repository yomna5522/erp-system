import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Category } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";
import { ShoppingBag } from "lucide-react";

interface CategoryFormProps {
  isOpen: boolean;
  onClose: () => void;
  category?: Category | null;
  onSave: (
    category: Omit<Category, "id" | "productCount" | "createdAt" | "updatedAt">
  ) => void;
  categories: Category[];
}

export const CategoryForm = ({
  isOpen,
  onClose,
  category,
  onSave,
  categories,
}: CategoryFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<
    Omit<Category, "id" | "productCount" | "createdAt" | "updatedAt">
  >({
    defaultValues: category || {
      name: "",
      code: "",
      description: "",
      parentCategoryId: "",
      status: "active",
    },
  });

  useEffect(() => {
    if (category) {
      reset({
        name: category.name,
        code: category.code,
        description: category.description || "",
        parentCategoryId: category.parentCategoryId || "",
        status: category.status,
      });
    } else {
      reset({
        name: "",
        code: "",
        description: "",
        parentCategoryId: "",
        status: "active",
      });
    }
  }, [category, reset]);

  const onSubmit = async (
    data: Omit<Category, "id" | "productCount" | "createdAt" | "updatedAt">
  ) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success(
        category
          ? t("inventory.categoryUpdated")
          : t("inventory.categoryCreated"),
        category
          ? t("inventory.categoryUpdatedMessage").replace("{name}", data.name)
          : t("inventory.categoryCreatedMessage").replace("{name}", data.name)
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("inventory.saveFailed"));
    }
  };

  const parentCategoryOptions = categories
    .filter((c) => !category || c.id !== category.id)
    .map((cat) => ({
      value: cat.id,
      label: cat.name,
    }));

  const statusOptions = [
    { value: "active", label: t("hr.active") },
    { value: "inactive", label: t("hr.inactive") },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        category
          ? t("inventory.editCategoryTitle")
          : t("inventory.createNewCategory")
      }
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("inventory.category")} {t("common.information")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <ShoppingBag
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="text"
                label={`${t("inventory.categoryName")} *`}
                {...register("name", { required: t("common.required") })}
                error={errors.name?.message}
                placeholder="e.g., Electronics"
                className="pl-10"
              />
            </div>

            <Input
              type="text"
              label={`${t("inventory.categoryCode")} *`}
              {...register("code", { required: t("common.required") })}
              error={errors.code?.message}
              placeholder="e.g., ELC"
            />

            <Select
              label={t("inventory.parentCategory")}
              {...register("parentCategoryId")}
              options={[
                { value: "", label: t("common.none") },
                ...parentCategoryOptions,
              ]}
            />

            <Select
              label={`${t("inventory.status")} *`}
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

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {category ? t("common.save") : t("common.add")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
