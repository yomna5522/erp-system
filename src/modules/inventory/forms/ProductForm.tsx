import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Product } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";
import { Package, DollarSign, MapPin } from "lucide-react";

interface ProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
  onSave: (product: Omit<Product, "id" | "createdAt" | "updatedAt">) => void;
  categories: Array<{ id: string; name: string }>;
  suppliers: Array<{ id: string; name: string }>;
  warehouses: Array<{ id: string; name: string }>;
}

export const ProductForm = ({
  isOpen,
  onClose,
  product,
  onSave,
  categories,
  suppliers,
  warehouses,
}: ProductFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<Omit<Product, "id" | "createdAt" | "updatedAt">>({
    defaultValues: product || {
      name: "",
      description: "",
      category: "",
      categoryId: "",
      sku: "",
      barcode: "",
      price: 0,
      cost: 0,
      stock: 0,
      minStock: 0,
      maxStock: 0,
      supplier: "",
      supplierId: "",
      status: "in_stock",
      unit: "piece",
      weight: 0,
      dimensions: { length: 0, width: 0, height: 0 },
      location: "",
      warehouseId: "",
      reorderPoint: 0,
      reorderQuantity: 0,
      taxRate: 0,
      trackSerial: false,
      trackBatch: false,
      brand: "",
      model: "",
      warrantyPeriod: 0,
      notes: "",
    },
  });

  useEffect(() => {
    if (product) {
      reset({
        name: product.name,
        description: product.description || "",
        category: product.category,
        categoryId: product.categoryId,
        sku: product.sku,
        barcode: product.barcode || "",
        price: product.price,
        cost: product.cost,
        stock: product.stock,
        minStock: product.minStock,
        maxStock: product.maxStock || 0,
        supplier: product.supplier,
        supplierId: product.supplierId,
        status: product.status,
        unit: product.unit,
        weight: product.weight || 0,
        dimensions: product.dimensions || { length: 0, width: 0, height: 0 },
        location: product.location || "",
        warehouseId: product.warehouseId || "",
        reorderPoint: product.reorderPoint,
        reorderQuantity: product.reorderQuantity,
        taxRate: product.taxRate,
        trackSerial: product.trackSerial || false,
        trackBatch: product.trackBatch || false,
        brand: product.brand || "",
        model: product.model || "",
        warrantyPeriod: product.warrantyPeriod || 0,
        notes: product.notes || "",
      });
    } else {
      reset({
        name: "",
        description: "",
        category: "",
        categoryId: "",
        sku: "",
        barcode: "",
        price: 0,
        cost: 0,
        stock: 0,
        minStock: 0,
        maxStock: 0,
        supplier: "",
        supplierId: "",
        status: "in_stock",
        unit: "piece",
        weight: 0,
        dimensions: { length: 0, width: 0, height: 0 },
        location: "",
        warehouseId: "",
        reorderPoint: 0,
        reorderQuantity: 0,
        taxRate: 0,
        trackSerial: false,
        trackBatch: false,
        brand: "",
        model: "",
        warrantyPeriod: 0,
        notes: "",
      });
    }
  }, [product, reset]);

  const selectedCategoryId = watch("categoryId");
  const selectedSupplierId = watch("supplierId");

  useEffect(() => {
    if (selectedCategoryId) {
      const category = categories.find((c) => c.id === selectedCategoryId);
      if (category) {
        reset({ ...watch(), category: category.name });
      }
    }
  }, [selectedCategoryId, categories, reset, watch]);

  useEffect(() => {
    if (selectedSupplierId) {
      const supplier = suppliers.find((s) => s.id === selectedSupplierId);
      if (supplier) {
        reset({ ...watch(), supplier: supplier.name });
      }
    }
  }, [selectedSupplierId, suppliers, reset, watch]);

  const onSubmit = async (
    data: Omit<Product, "id" | "createdAt" | "updatedAt">
  ) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success(
        product ? t("inventory.productUpdated") : t("inventory.productCreated"),
        product
          ? t("inventory.productUpdatedMessage").replace("{name}", data.name)
          : t("inventory.productCreatedMessage").replace("{name}", data.name)
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("inventory.saveFailed"));
    }
  };

  const categoryOptions = categories.map((cat) => ({
    value: cat.id,
    label: cat.name,
  }));

  const supplierOptions = suppliers.map((sup) => ({
    value: sup.id,
    label: sup.name,
  }));

  const warehouseOptions = warehouses.map((wh) => ({
    value: wh.id,
    label: wh.name,
  }));

  const statusOptions = [
    { value: "in_stock", label: t("inventory.inStock") },
    { value: "low_stock", label: t("inventory.lowStock") },
    { value: "out_of_stock", label: t("inventory.outOfStock") },
    { value: "discontinued", label: t("inventory.discontinued") },
  ];

  const unitOptions = [
    { value: "piece", label: t("inventory.piece") },
    { value: "kg", label: t("inventory.kg") },
    { value: "g", label: "Gram" },
    { value: "liter", label: t("inventory.liter") },
    { value: "ml", label: "Milliliter" },
    { value: "pack", label: t("inventory.pack") },
    { value: "box", label: t("inventory.box") },
    { value: "carton", label: "Carton" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        product
          ? t("inventory.editProductTitle")
          : t("inventory.createNewProduct")
      }
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("inventory.basicInformation")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Package
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="text"
                label={`${t("inventory.productName")} *`}
                {...register("name", { required: t("common.required") })}
                error={errors.name?.message}
                placeholder={t("inventory.productName")}
                className="pl-10"
              />
            </div>

            <Input
              type="text"
              label={`${t("inventory.sku")} *`}
              {...register("sku", { required: t("common.required") })}
              error={errors.sku?.message}
              placeholder="e.g., ELC-LP-001"
            />

            <Input
              type="text"
              label={t("inventory.barcode")}
              {...register("barcode")}
              error={errors.barcode?.message}
              placeholder={t("inventory.barcode")}
            />

            <Select
              label={`${t("inventory.category")} *`}
              {...register("categoryId", { required: t("common.required") })}
              error={errors.categoryId?.message}
              options={categoryOptions}
            />

            <Select
              label={`${t("inventory.supplier")} *`}
              {...register("supplierId", { required: t("common.required") })}
              error={errors.supplierId?.message}
              options={supplierOptions}
            />

            <Select
              label={`${t("inventory.status")} *`}
              {...register("status", { required: t("common.required") })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <Select
              label={`${t("inventory.unit")} *`}
              {...register("unit", { required: t("common.required") })}
              error={errors.unit?.message}
              options={unitOptions}
            />

            <Select
              label={t("inventory.warehouse")}
              {...register("warehouseId")}
              options={warehouseOptions}
            />

            <div className="relative">
              <MapPin
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="text"
                label={t("inventory.location")}
                {...register("location")}
                placeholder="e.g., A-01-05"
                className="pl-10"
              />
            </div>

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="number"
                label={`${t("inventory.sellingPrice")} *`}
                {...register("price", {
                  required: t("common.required"),
                  min: { value: 0, message: t("common.invalid") },
                })}
                error={errors.price?.message}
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
                label={`${t("inventory.costPrice")} *`}
                {...register("cost", {
                  required: t("common.required"),
                  min: { value: 0, message: t("common.invalid") },
                })}
                error={errors.cost?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <Input
              type="number"
              label={`${t("inventory.currentStock")} *`}
              {...register("stock", {
                required: t("common.required"),
                min: { value: 0, message: t("common.invalid") },
              })}
              error={errors.stock?.message}
              step="1"
            />

            <Input
              type="number"
              label={`${t("inventory.minStock")} *`}
              {...register("minStock", {
                required: t("common.required"),
                min: { value: 0, message: t("common.invalid") },
              })}
              error={errors.minStock?.message}
              step="1"
            />

            <Input
              type="number"
              label={t("inventory.maxStock")}
              {...register("maxStock", { min: 0 })}
              error={errors.maxStock?.message}
              step="1"
            />

            <Input
              type="number"
              label={`${t("inventory.reorderPoint")} *`}
              {...register("reorderPoint", {
                required: t("common.required"),
                min: { value: 0, message: t("common.invalid") },
              })}
              error={errors.reorderPoint?.message}
              step="1"
            />

            <Input
              type="number"
              label={`${t("inventory.reorderQuantity")} *`}
              {...register("reorderQuantity", {
                required: t("common.required"),
                min: { value: 0, message: t("common.invalid") },
              })}
              error={errors.reorderQuantity?.message}
              step="1"
            />

            <Input
              type="number"
              label={t("inventory.taxRate")}
              {...register("taxRate", { min: 0, max: 100 })}
              error={errors.taxRate?.message}
              step="0.01"
            />

            <Input
              type="number"
              label={t("inventory.weight")}
              {...register("weight", { min: 0 })}
              error={errors.weight?.message}
              step="0.01"
            />

            <Input
              type="text"
              label={t("inventory.brand")}
              {...register("brand")}
              placeholder={t("inventory.brand")}
            />

            <Input
              type="text"
              label={t("inventory.model")}
              {...register("model")}
              placeholder={t("inventory.model")}
            />

            <Input
              type="number"
              label={t("inventory.warrantyPeriod")}
              {...register("warrantyPeriod", { min: 0 })}
              error={errors.warrantyPeriod?.message}
              step="1"
            />

            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                {t("inventory.dimensions")} (cm)
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <Input
                  type="number"
                  label={t("inventory.length")}
                  {...register("dimensions.length", { min: 0 })}
                  step="0.01"
                />
                <Input
                  type="number"
                  label={t("inventory.width")}
                  {...register("dimensions.width", { min: 0 })}
                  step="0.01"
                />
                <Input
                  type="number"
                  label={t("inventory.height")}
                  {...register("dimensions.height", { min: 0 })}
                  step="0.01"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    {...register("trackSerial")}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Track Serial Numbers
                  </span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    {...register("trackBatch")}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    Track Batch Numbers
                  </span>
                </label>
              </div>
            </div>

            <div className="md:col-span-2">
              <Textarea
                label={t("common.description")}
                {...register("description")}
                placeholder={t("common.description")}
                rows={3}
              />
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
            {product ? t("common.save") : t("common.add")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
