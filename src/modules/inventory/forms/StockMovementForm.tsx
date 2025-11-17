import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { StockMovement } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";

interface StockMovementFormProps {
  isOpen: boolean;
  onClose: () => void;
  movement?: StockMovement | null;
  onSave: (movement: Omit<StockMovement, "id" | "createdAt">) => void;
  products: Array<{ id: string; name: string; sku: string; stock: number }>;
  warehouses: Array<{ id: string; name: string }>;
}

export const StockMovementForm = ({
  isOpen,
  onClose,
  movement,
  onSave,
  products,
  warehouses,
}: StockMovementFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<StockMovement, "id" | "createdAt">>({
    defaultValues: movement || {
      productId: "",
      productName: "",
      productSku: "",
      movementType: "in",
      quantity: 0,
      previousStock: 0,
      newStock: 0,
      warehouseId: "",
      warehouseName: "",
      reference: "",
      referenceType: "purchase_order",
      reason: "",
      notes: "",
      createdBy: "admin",
    },
  });

  const productId = watch("productId");
  const movementType = watch("movementType");
  const quantity = watch("quantity");

  useEffect(() => {
    if (productId) {
      const product = products.find((p) => p.id === productId);
      if (product) {
        setValue("productName", product.name);
        setValue("productSku", product.sku);
        setValue("previousStock", product.stock);
        const newStock =
          movementType === "in"
            ? product.stock + (quantity || 0)
            : movementType === "out"
            ? Math.max(0, product.stock - (quantity || 0))
            : product.stock;
        setValue("newStock", newStock);
      }
    }
  }, [productId, movementType, quantity, products, setValue]);

  useEffect(() => {
    if (movement) {
      reset({
        productId: movement.productId,
        productName: movement.productName,
        productSku: movement.productSku,
        movementType: movement.movementType,
        quantity: movement.quantity,
        previousStock: movement.previousStock,
        newStock: movement.newStock,
        warehouseId: movement.warehouseId || "",
        warehouseName: movement.warehouseName || "",
        reference: movement.reference || "",
        referenceType: movement.referenceType || "purchase_order",
        reason: movement.reason || "",
        notes: movement.notes || "",
        createdBy: movement.createdBy,
      });
    }
  }, [movement, reset]);

  const onSubmit = async (data: Omit<StockMovement, "id" | "createdAt">) => {
    try {
      if (data.movementType === "out" && data.quantity > data.previousStock) {
        error(t("hr.validationError"), t("inventory.insufficientStock"));
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success(
        movement
          ? t("inventory.movementUpdated")
          : t("inventory.movementCreated"),
        movement
          ? t("inventory.movementUpdatedMessage")
          : t("inventory.movementCreatedMessage")
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("inventory.failedToSaveMovement"));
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

  const movementTypeOptions = [
    { value: "in", label: t("inventory.stockIn") },
    { value: "out", label: t("inventory.stockOut") },
    { value: "adjustment", label: t("inventory.adjustment") },
  ];

  const referenceTypeOptions = [
    { value: "purchase_order", label: t("inventory.purchaseOrder") },
    { value: "sales_order", label: t("inventory.salesOrder") },
    { value: "adjustment", label: t("inventory.adjustment") },
    { value: "transfer", label: t("inventory.transfer") },
    { value: "return", label: t("inventory.return") },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        movement
          ? t("inventory.editStockMovement")
          : t("inventory.recordStockMovement")
      }
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("inventory.stockMovements")} {t("common.information")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label={`${t("inventory.product")} *`}
              {...register("productId", { required: t("common.required") })}
              error={errors.productId?.message}
              options={productOptions}
              disabled={!!movement}
            />

            <Select
              label={`${t("inventory.movementType")} *`}
              {...register("movementType", {
                required: t("common.required"),
              })}
              error={errors.movementType?.message}
              options={movementTypeOptions}
            />

            <Input
              type="number"
              label={`${t("inventory.quantity")} *`}
              {...register("quantity", {
                required: t("common.required"),
                min: {
                  value: 0.01,
                  message: t("common.invalid"),
                },
              })}
              error={errors.quantity?.message}
              step="0.01"
            />

            <Select
              label={t("inventory.warehouse")}
              {...register("warehouseId")}
              options={warehouseOptions}
            />

            <Select
              label={t("inventory.referenceType")}
              {...register("referenceType")}
              options={referenceTypeOptions}
            />

            <Input
              type="text"
              label={t("inventory.reference")}
              {...register("reference")}
              placeholder="PO/SO/ADJ number"
            />

            <Input
              type="text"
              label={t("inventory.reason")}
              {...register("reason")}
              placeholder={t("inventory.reason")}
            />

            <div className="md:col-span-2">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("inventory.previousStock")}:
                  </span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {watch("previousStock")}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">
                    {t("inventory.movementType")}:
                  </span>
                  <span
                    className={`font-medium ${
                      movementType === "in"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {movementType === "in" ? "+" : "-"}
                    {watch("quantity") || 0}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-semibold border-t border-gray-300 dark:border-gray-600 pt-2">
                  <span className="text-gray-900 dark:text-white">
                    {t("inventory.newStock")}:
                  </span>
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
            {movement ? t("common.save") : t("inventory.recordStockMovement")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
