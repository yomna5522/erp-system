import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { StockAdjustment } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";
import { Edit, Box } from "lucide-react";

interface StockAdjustmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  adjustment?: StockAdjustment | null;
  onSave: (adjustment: Omit<StockAdjustment, "id" | "adjustmentNumber" | "createdAt" | "updatedAt">) => void;
  products: Array<{ id: string; name: string; sku: string; stock: number }>;
  warehouses: Array<{ id: string; name: string }>;
}

export const StockAdjustmentForm = ({
  isOpen,
  onClose,
  adjustment,
  onSave,
  products,
  warehouses,
}: StockAdjustmentFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<StockAdjustment, "id" | "adjustmentNumber" | "createdAt" | "updatedAt">>({
    defaultValues: adjustment || {
      productId: "",
      productName: "",
      productSku: "",
      warehouseId: "",
      warehouseName: "",
      adjustmentType: "increase",
      quantity: 0,
      previousStock: 0,
      newStock: 0,
      reason: "",
      notes: "",
      createdBy: "admin",
      status: "pending",
    },
  });

  const productId = watch("productId");
  const adjustmentType = watch("adjustmentType");
  const quantity = watch("quantity");

  useEffect(() => {
    if (productId) {
      const product = products.find((p) => p.id === productId);
      if (product) {
        setValue("productName", product.name);
        setValue("productSku", product.sku);
        setValue("previousStock", product.stock);
        let newStock = product.stock;
        if (adjustmentType === "increase") {
          newStock = product.stock + (quantity || 0);
        } else if (adjustmentType === "decrease") {
          newStock = Math.max(0, product.stock - (quantity || 0));
        } else if (adjustmentType === "set") {
          newStock = quantity || 0;
        }
        setValue("newStock", newStock);
      }
    }
  }, [productId, adjustmentType, quantity, products, setValue]);

  useEffect(() => {
    if (adjustment) {
      reset({
        productId: adjustment.productId,
        productName: adjustment.productName,
        productSku: adjustment.productSku,
        warehouseId: adjustment.warehouseId || "",
        warehouseName: adjustment.warehouseName || "",
        adjustmentType: adjustment.adjustmentType,
        quantity: adjustment.quantity,
        previousStock: adjustment.previousStock,
        newStock: adjustment.newStock,
        reason: adjustment.reason,
        notes: adjustment.notes || "",
        createdBy: adjustment.createdBy,
        status: adjustment.status,
      });
    }
  }, [adjustment, reset]);

  const onSubmit = async (data: Omit<StockAdjustment, "id" | "adjustmentNumber" | "createdAt" | "updatedAt">) => {
    try {
      if (data.adjustmentType === "decrease" && data.quantity > data.previousStock) {
        error(t("hr.validationError"), t("inventory.adjustmentExceedsStock"));
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success(
        adjustment ? t("inventory.adjustmentUpdated") : t("inventory.adjustmentCreated"),
        adjustment
          ? t("inventory.adjustmentUpdatedMessage")
          : t("inventory.adjustmentCreatedMessage")
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("inventory.failedToSaveAdjustment"));
    }
  };

  const productOptions = products.map((p) => ({
    value: p.id,
    label: `${p.name} (${p.sku}) - Stock: ${p.stock}`,
  }));

  const warehouseOptions = warehouses.map((w) => ({
    value: w.id,
    label: w.name,
  }));

  const adjustmentTypeOptions = [
    { value: "increase", label: t("inventory.increaseStock") },
    { value: "decrease", label: t("inventory.decreaseStock") },
    { value: "set", label: t("inventory.setStock") },
  ];

  const statusOptions = [
    { value: "pending", label: t("hr.pending") },
    { value: "approved", label: t("hr.approved") },
    { value: "rejected", label: "Rejected" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={adjustment ? t("inventory.editStockAdjustment") : t("inventory.createStockAdjustment")}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("inventory.adjustment")} {t("common.information")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label={`${t("inventory.product")} *`}
            {...register("productId", { required: t("common.required") })}
            error={errors.productId?.message}
            options={productOptions}
            disabled={!!adjustment}
          />

          <Select
            label={t("inventory.warehouse")}
            {...register("warehouseId")}
            options={warehouseOptions}
          />

          <Select
            label={`${t("inventory.adjustmentType")} *`}
            {...register("adjustmentType", { required: t("common.required") })}
            error={errors.adjustmentType?.message}
            options={adjustmentTypeOptions}
          />

          <Input
            type="number"
            label={`${t("inventory.quantity")} *`}
            {...register("quantity", {
              required: t("common.required"),
              min: { value: 0.01, message: t("common.invalid") },
            })}
            error={errors.quantity?.message}
            step="0.01"
          />

          <Input
            type="text"
            label={`${t("inventory.reason")} *`}
            {...register("reason", { required: t("common.required") })}
            error={errors.reason?.message}
            placeholder="e.g., Damaged, Found in storage, etc."
          />

          <Select
            label={`${t("inventory.status")} *`}
            {...register("status", { required: t("common.required") })}
            error={errors.status?.message}
            options={statusOptions}
          />

          <div className="md:col-span-2">
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">{t("inventory.previousStock")}:</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {watch("previousStock")}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">{t("inventory.adjustment")}:</span>
                <span className={`font-medium ${
                  adjustmentType === "increase" 
                    ? "text-green-600 dark:text-green-400" 
                    : adjustmentType === "decrease"
                    ? "text-red-600 dark:text-red-400"
                    : "text-blue-600 dark:text-blue-400"
                }`}>
                  {adjustmentType === "increase" ? "+" : adjustmentType === "decrease" ? "-" : "="}{watch("quantity") || 0}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold border-t border-gray-300 dark:border-gray-600 pt-2">
                <span className="text-gray-900 dark:text-white">{t("inventory.newStock")}:</span>
                <span className="text-primary-600 dark:text-primary-400">
                  {watch("newStock")}
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <Textarea
              label={t("common.notes")}
              {...register("notes")}
              placeholder={t("common.notes")}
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
            {adjustment ? t("common.save") : t("common.add")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

