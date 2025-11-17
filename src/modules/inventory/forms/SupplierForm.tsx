import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Supplier } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";
import { Building2, Mail, Phone, MapPin, DollarSign } from "lucide-react";

interface SupplierFormProps {
  isOpen: boolean;
  onClose: () => void;
  supplier?: Supplier | null;
  onSave: (
    supplier: Omit<
      Supplier,
      "id" | "totalOrders" | "totalSpent" | "createdAt" | "updatedAt"
    >
  ) => void;
}

export const SupplierForm = ({
  isOpen,
  onClose,
  supplier,
  onSave,
}: SupplierFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<
    Omit<
      Supplier,
      "id" | "totalOrders" | "totalSpent" | "createdAt" | "updatedAt"
    >
  >({
    defaultValues: supplier || {
      name: "",
      code: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
      taxId: "",
      contactPerson: "",
      paymentTerms: "",
      creditLimit: 0,
      status: "active",
      rating: 0,
      notes: "",
    },
  });

  useEffect(() => {
    if (supplier) {
      reset({
        name: supplier.name,
        code: supplier.code,
        email: supplier.email,
        phone: supplier.phone,
        address: supplier.address || "",
        city: supplier.city || "",
        state: supplier.state || "",
        zipCode: supplier.zipCode || "",
        country: supplier.country || "",
        taxId: supplier.taxId || "",
        contactPerson: supplier.contactPerson || "",
        paymentTerms: supplier.paymentTerms || "",
        creditLimit: supplier.creditLimit || 0,
        status: supplier.status,
        rating: supplier.rating || 0,
        notes: supplier.notes || "",
      });
    } else {
      reset({
        name: "",
        code: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
        taxId: "",
        contactPerson: "",
        paymentTerms: "",
        creditLimit: 0,
        status: "active",
        rating: 0,
        notes: "",
      });
    }
  }, [supplier, reset]);

  const onSubmit = async (
    data: Omit<
      Supplier,
      "id" | "totalOrders" | "totalSpent" | "createdAt" | "updatedAt"
    >
  ) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success(
        supplier
          ? t("inventory.supplierUpdated")
          : t("inventory.supplierCreated"),
        supplier
          ? t("inventory.supplierUpdatedMessage").replace("{name}", data.name)
          : t("inventory.supplierCreatedMessage").replace("{name}", data.name)
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("inventory.saveFailed"));
    }
  };

  const statusOptions = [
    { value: "active", label: t("hr.active") },
    { value: "inactive", label: t("hr.inactive") },
  ];

  const paymentTermsOptions = [
    { value: "Net 15", label: "Net 15" },
    { value: "Net 30", label: "Net 30" },
    { value: "Net 45", label: "Net 45" },
    { value: "Net 60", label: "Net 60" },
    { value: "Due on Receipt", label: "Due on Receipt" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        supplier
          ? t("inventory.editSupplierTitle")
          : t("inventory.createNewSupplier")
      }
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("inventory.supplier")} {t("common.information")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Building2
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="text"
                label={`${t("inventory.supplierName")} *`}
                {...register("name", { required: t("common.required") })}
                error={errors.name?.message}
                placeholder={t("inventory.supplierName")}
                className="pl-10"
              />
            </div>

            <Input
              type="text"
              label={`${t("inventory.supplierCode")} *`}
              {...register("code", { required: t("common.required") })}
              error={errors.code?.message}
              placeholder="e.g., TSI-001"
            />

            <div className="relative">
              <Mail
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="email"
                label={`${t("inventory.email")} *`}
                {...register("email", {
                  required: t("common.required"),
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: t("common.invalidEmail"),
                  },
                })}
                error={errors.email?.message}
                placeholder="supplier@example.com"
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Phone
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="tel"
                label={`${t("inventory.phone")} *`}
                {...register("phone", { required: t("common.required") })}
                error={errors.phone?.message}
                placeholder="+1-555-0101"
                className="pl-10"
              />
            </div>

            <div className="relative">
              <MapPin
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="text"
                label={t("inventory.address")}
                {...register("address")}
                placeholder={t("inventory.address")}
                className="pl-10"
              />
            </div>

            <Input
              type="text"
              label={t("inventory.city")}
              {...register("city")}
              placeholder={t("inventory.city")}
            />

            <Input
              type="text"
              label="State"
              {...register("state")}
              placeholder="State/Province"
            />

            <Input
              type="text"
              label="Zip Code"
              {...register("zipCode")}
              placeholder="Zip/Postal code"
            />

            <Input
              type="text"
              label={t("inventory.country")}
              {...register("country")}
              placeholder={t("inventory.country")}
            />

            <Input
              type="text"
              label="Tax ID"
              {...register("taxId")}
              placeholder="Tax identification number"
            />

            <Input
              type="text"
              label={t("inventory.contactPerson")}
              {...register("contactPerson")}
              placeholder={t("inventory.contactPerson")}
            />

            <Select
              label={t("inventory.paymentTerms")}
              {...register("paymentTerms")}
              options={paymentTermsOptions}
            />

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="number"
                label="Credit Limit"
                {...register("creditLimit", { min: 0 })}
                error={errors.creditLimit?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <Input
              type="number"
              label="Rating (1-5)"
              {...register("rating", { min: 0, max: 5 })}
              error={errors.rating?.message}
              step="0.1"
            />

            <Select
              label={`${t("inventory.status")} *`}
              {...register("status", { required: t("common.required") })}
              error={errors.status?.message}
              options={statusOptions}
            />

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
            {supplier ? t("common.save") : t("common.add")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
