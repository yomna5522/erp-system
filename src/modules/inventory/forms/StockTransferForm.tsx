import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { StockTransfer } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";
import { ArrowRightLeft, Box } from "lucide-react";

interface StockTransferFormProps {
  isOpen: boolean;
  onClose: () => void;
  transfer?: StockTransfer | null;
  onSave: (transfer: Omit<StockTransfer, "id" | "transferNumber" | "createdAt" | "updatedAt">) => void;
  products: Array<{ id: string; name: string; sku: string; stock: number }>;
  warehouses: Array<{ id: string; name: string }>;
}

export const StockTransferForm = ({
  isOpen,
  onClose,
  transfer,
  onSave,
  products,
  warehouses,
}: StockTransferFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<StockTransfer, "id" | "transferNumber" | "createdAt" | "updatedAt">>({
    defaultValues: transfer || {
      productId: "",
      productName: "",
      productSku: "",
      quantity: 0,
      fromWarehouseId: "",
      fromWarehouseName: "",
      toWarehouseId: "",
      toWarehouseName: "",
      status: "pending",
      requestedBy: "admin",
      notes: "",
    },
  });

  const productId = watch("productId");
  const fromWarehouseId = watch("fromWarehouseId");
  const toWarehouseId = watch("toWarehouseId");
  const quantity = watch("quantity");

  useEffect(() => {
    if (productId) {
      const product = products.find((p) => p.id === productId);
      if (product) {
        setValue("productName", product.name);
        setValue("productSku", product.sku);
      }
    }
  }, [productId, products, setValue]);

  useEffect(() => {
    if (fromWarehouseId) {
      const warehouse = warehouses.find((w) => w.id === fromWarehouseId);
      if (warehouse) {
        setValue("fromWarehouseName", warehouse.name);
      }
    }
  }, [fromWarehouseId, warehouses, setValue]);

  useEffect(() => {
    if (toWarehouseId) {
      const warehouse = warehouses.find((w) => w.id === toWarehouseId);
      if (warehouse) {
        setValue("toWarehouseName", warehouse.name);
      }
    }
  }, [toWarehouseId, warehouses, setValue]);

  useEffect(() => {
    if (transfer) {
      reset({
        productId: transfer.productId,
        productName: transfer.productName,
        productSku: transfer.productSku,
        quantity: transfer.quantity,
        fromWarehouseId: transfer.fromWarehouseId,
        fromWarehouseName: transfer.fromWarehouseName,
        toWarehouseId: transfer.toWarehouseId,
        toWarehouseName: transfer.toWarehouseName,
        status: transfer.status,
        requestedBy: transfer.requestedBy,
        notes: transfer.notes || "",
      });
    }
  }, [transfer, reset]);

  const onSubmit = async (data: Omit<StockTransfer, "id" | "transferNumber" | "createdAt" | "updatedAt">) => {
    try {
      if (data.fromWarehouseId === data.toWarehouseId) {
        error(t("hr.validationError"), "Source and destination warehouses must be different.");
        return;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success(
        transfer ? t("inventory.transferUpdated") : t("inventory.transferCreated"),
        transfer
          ? t("inventory.transferUpdatedMessage")
          : t("inventory.transferCreatedMessage")
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("inventory.failedToSaveTransfer"));
    }
  };

  const productOptions = products.map((p) => ({
    value: p.id,
    label: `${p.name} (${p.sku})`,
  }));

  const warehouseOptions = warehouses.map((w) => ({
    value: w.id,
    label: w.name,
  }));

  const statusOptions = [
    { value: "pending", label: t("hr.pending") },
    { value: "in_transit", label: "In Transit" },
    { value: "completed", label: "Completed" },
    { value: "cancelled", label: t("hr.cancelled") },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={transfer ? t("inventory.editStockTransfer") : t("inventory.createStockTransfer")}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("inventory.transfer")} {t("common.information")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Select
            label={`${t("inventory.product")} *`}
            {...register("productId", { required: t("common.required") })}
            error={errors.productId?.message}
            options={productOptions}
            disabled={!!transfer}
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

          <Select
            label={`${t("inventory.fromWarehouse")} *`}
            {...register("fromWarehouseId", { required: t("common.required") })}
            error={errors.fromWarehouseId?.message}
            options={warehouseOptions}
            disabled={!!transfer}
          />

          <Select
            label={`${t("inventory.toWarehouse")} *`}
            {...register("toWarehouseId", { required: t("common.required") })}
            error={errors.toWarehouseId?.message}
            options={warehouseOptions}
            disabled={!!transfer}
          />

          <Select
            label={`${t("inventory.status")} *`}
            {...register("status", { required: t("common.required") })}
            error={errors.status?.message}
            options={statusOptions}
          />

          <div className="md:col-span-2">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 flex items-start gap-3">
              <ArrowRightLeft className="text-blue-600 dark:text-blue-400 mt-1" size={20} />
              <div className="flex-1">
                <p className="text-sm font-medium text-blue-900 dark:text-blue-200 mb-1">
                  Transfer Summary
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  {watch("productName") && watch("fromWarehouseName") && watch("toWarehouseName") && (
                    <>
                      {t("inventory.transfer")} {watch("quantity") || 0} {t("inventory.quantity")} {t("inventory.product")} <strong>{watch("productName")}</strong> {t("inventory.fromWarehouse")}{" "}
                      <strong>{watch("fromWarehouseName")}</strong> {t("inventory.toWarehouse")} <strong>{watch("toWarehouseName")}</strong>
                    </>
                  )}
                </p>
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
            {transfer ? t("common.save") : t("common.add")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

