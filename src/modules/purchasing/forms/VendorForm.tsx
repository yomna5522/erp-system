import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Vendor } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Building2, Mail, Phone, MapPin, DollarSign, FileText } from "lucide-react";

interface VendorFormProps {
  isOpen: boolean;
  onClose: () => void;
  vendor?: Vendor;
  onSave: (vendorData: Omit<Vendor, "id" | "totalOrders" | "totalSpent" | "createdAt" | "updatedAt">) => void;
}

export const VendorForm = ({
  isOpen,
  onClose,
  vendor,
  onSave,
}: VendorFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Omit<Vendor, "id" | "totalOrders" | "totalSpent" | "createdAt" | "updatedAt">>({
    defaultValues: vendor || {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
      taxId: "",
      paymentTerms: "",
      contactPerson: "",
      status: "active",
      rating: 0,
      notes: "",
    },
  });

  useEffect(() => {
    if (vendor) {
      reset({
        name: vendor.name,
        email: vendor.email,
        phone: vendor.phone,
        address: vendor.address,
        city: vendor.city || "",
        state: vendor.state || "",
        zipCode: vendor.zipCode || "",
        country: vendor.country || "",
        taxId: vendor.taxId || "",
        paymentTerms: vendor.paymentTerms || "",
        contactPerson: vendor.contactPerson || "",
        status: vendor.status,
        rating: vendor.rating || 0,
        notes: vendor.notes || "",
      });
    } else {
      reset({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
        taxId: "",
        paymentTerms: "",
        contactPerson: "",
        status: "active",
        rating: 0,
        notes: "",
      });
    }
  }, [vendor, reset]);

  const onSubmit = async (data: Omit<Vendor, "id" | "totalOrders" | "totalSpent" | "createdAt" | "updatedAt">) => {
    try {
      onSave(data);
      success("Vendor Saved", vendor ? "Vendor updated successfully." : "Vendor created successfully.");
      onClose();
    } catch (err) {
      error("Error", "Failed to save vendor. Please try again.");
    }
  };

  const statusOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ];

  const paymentTermsOptions = [
    { value: "Net 15", label: "Net 15" },
    { value: "Net 30", label: "Net 30" },
    { value: "Net 45", label: "Net 45" },
    { value: "Net 60", label: "Net 60" },
    { value: "Due on Receipt", label: "Due on Receipt" },
    { value: "Cash on Delivery", label: "Cash on Delivery" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={vendor ? "Edit Vendor" : "Create New Vendor"}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Basic Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Building2 className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="text"
                label="Vendor Name *"
                {...register("name", { required: "Vendor name is required" })}
                error={errors.name?.message}
                placeholder="Enter vendor name"
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Mail className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="email"
                label="Email *"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address",
                  },
                })}
                error={errors.email?.message}
                placeholder="vendor@example.com"
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Phone className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="tel"
                label="Phone *"
                {...register("phone", { required: "Phone is required" })}
                error={errors.phone?.message}
                placeholder="+1 (555) 123-4567"
                className="pl-10"
              />
            </div>

            <Input
              type="text"
              label="Contact Person"
              {...register("contactPerson")}
              error={errors.contactPerson?.message}
              placeholder="Primary contact name"
            />

            <Select
              label="Status *"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <Input
              type="number"
              label="Rating"
              {...register("rating", { valueAsNumber: true, min: 0, max: 5 })}
              error={errors.rating?.message}
              placeholder="0-5"
              step="0.1"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Address Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative md:col-span-2">
              <MapPin className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="text"
                label="Address *"
                {...register("address", { required: "Address is required" })}
                error={errors.address?.message}
                placeholder="Street address"
                className="pl-10"
              />
            </div>

            <Input
              type="text"
              label="City"
              {...register("city")}
              error={errors.city?.message}
              placeholder="City"
            />

            <Input
              type="text"
              label="State/Province"
              {...register("state")}
              error={errors.state?.message}
              placeholder="State or Province"
            />

            <Input
              type="text"
              label="Zip/Postal Code"
              {...register("zipCode")}
              error={errors.zipCode?.message}
              placeholder="Zip or Postal Code"
            />

            <Input
              type="text"
              label="Country"
              {...register("country")}
              error={errors.country?.message}
              placeholder="Country"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Financial Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              type="text"
              label="Tax ID"
              {...register("taxId")}
              error={errors.taxId?.message}
              placeholder="Tax identification number"
            />

            <Select
              label="Payment Terms"
              {...register("paymentTerms")}
              error={errors.paymentTerms?.message}
              options={paymentTermsOptions}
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
              placeholder="Additional notes or comments about the vendor"
              rows={4}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {vendor ? "Update Vendor" : "Create Vendor"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

