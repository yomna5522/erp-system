import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Customer } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { User, Mail, Phone, MapPin, Building2, DollarSign, Globe } from "lucide-react";

interface CustomerFormProps {
  isOpen: boolean;
  onClose: () => void;
  customer?: Customer | null;
  onSave: (customer: Omit<Customer, "id" | "totalOrders" | "totalRevenue" | "createdAt" | "updatedAt">) => void;
}

export const CustomerForm = ({
  isOpen,
  onClose,
  customer,
  onSave,
}: CustomerFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Omit<Customer, "id" | "totalOrders" | "totalRevenue" | "createdAt" | "updatedAt">>({
    defaultValues: customer || {
      name: "",
      email: "",
      phone: "",
      company: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
      taxId: "",
      creditLimit: 0,
      paymentTerms: "",
      status: "active",
      customerType: "business",
      industry: "",
      website: "",
      notes: "",
    },
  });

  useEffect(() => {
    if (customer) {
      reset({
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        company: customer.company || "",
        address: customer.address || "",
        city: customer.city || "",
        state: customer.state || "",
        zipCode: customer.zipCode || "",
        country: customer.country || "",
        taxId: customer.taxId || "",
        creditLimit: customer.creditLimit || 0,
        paymentTerms: customer.paymentTerms || "",
        status: customer.status,
        customerType: customer.customerType,
        industry: customer.industry || "",
        website: customer.website || "",
        notes: customer.notes || "",
      });
    } else {
      reset({
        name: "",
        email: "",
        phone: "",
        company: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        country: "",
        taxId: "",
        creditLimit: 0,
        paymentTerms: "",
        status: "active",
        customerType: "business",
        industry: "",
        website: "",
        notes: "",
      });
    }
  }, [customer, reset]);

  const onSubmit = async (data: Omit<Customer, "id" | "totalOrders" | "totalRevenue" | "createdAt" | "updatedAt">) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success(
        customer ? "Customer Updated" : "Customer Created",
        `${data.name} has been ${customer ? "updated" : "created"} successfully.`
      );
      onClose();
      reset();
    } catch (err) {
      error("Error", "Failed to save customer. Please try again.");
    }
  };

  const statusOptions = [
    { value: "active", label: "Active" },
    { value: "inactive", label: "Inactive" },
  ];

  const customerTypeOptions = [
    { value: "individual", label: "Individual" },
    { value: "business", label: "Business" },
  ];

  const paymentTermsOptions = [
    { value: "Net 15", label: "Net 15" },
    { value: "Net 30", label: "Net 30" },
    { value: "Net 45", label: "Net 45" },
    { value: "Net 60", label: "Net 60" },
    { value: "Due on Receipt", label: "Due on Receipt" },
    { value: "Cash on Delivery", label: "Cash on Delivery" },
  ];

  const industryOptions = [
    { value: "Technology", label: "Technology" },
    { value: "Retail", label: "Retail" },
    { value: "Manufacturing", label: "Manufacturing" },
    { value: "Healthcare", label: "Healthcare" },
    { value: "Finance", label: "Finance" },
    { value: "Education", label: "Education" },
    { value: "Other", label: "Other" },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={customer ? "Edit Customer" : "Create New Customer"}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative">
            <User className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
            <Input
              type="text"
              label="Customer Name *"
              {...register("name", { required: "Customer name is required" })}
              error={errors.name?.message}
              placeholder="Enter customer name"
              className="pl-10"
            />
          </div>

          <Select
            label="Customer Type *"
            {...register("customerType", { required: "Customer type is required" })}
            error={errors.customerType?.message}
            options={customerTypeOptions}
          />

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
              placeholder="customer@example.com"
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
              placeholder="+1-555-0101"
              className="pl-10"
            />
          </div>

          <div className="relative">
            <Building2 className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
            <Input
              type="text"
              label="Company"
              {...register("company")}
              placeholder="Company name"
              className="pl-10"
            />
          </div>

          <Input
            type="text"
            label="Industry"
            {...register("industry")}
            placeholder="Industry sector"
          />

          <div className="relative">
            <MapPin className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
            <Input
              type="text"
              label="Address"
              {...register("address")}
              placeholder="Street address"
              className="pl-10"
            />
          </div>

          <Input
            type="text"
            label="City"
            {...register("city")}
            placeholder="City"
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
            label="Country"
            {...register("country")}
            placeholder="Country"
          />

          <Input
            type="text"
            label="Tax ID"
            {...register("taxId")}
            placeholder="Tax identification number"
          />

          <div className="relative">
            <Globe className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
            <Input
              type="url"
              label="Website"
              {...register("website")}
              placeholder="https://example.com"
              className="pl-10"
            />
          </div>

          <Select
            label="Payment Terms"
            {...register("paymentTerms")}
            options={paymentTermsOptions}
          />

          <div className="relative">
            <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
            <Input
              type="number"
              label="Credit Limit"
              {...register("creditLimit", { min: 0 })}
              error={errors.creditLimit?.message}
              className="pl-10"
              step="0.01"
            />
          </div>

          <Select
            label="Status *"
            {...register("status", { required: "Status is required" })}
            error={errors.status?.message}
            options={statusOptions}
          />

          <div className="md:col-span-2">
            <Textarea
              label="Notes"
              {...register("notes")}
              placeholder="Additional notes or comments"
              rows={3}
            />
          </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {customer ? "Update Customer" : "Create Customer"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

