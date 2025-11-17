import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Lead } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { User, Mail, Phone, Building2, Globe, MapPin, Tag, DollarSign, Calendar } from "lucide-react";
import { mockEmployees } from "../../../utils/mockData";

interface LeadFormProps {
  lead?: Lead | null;
  onSave: (lead: Omit<Lead, "id" | "createdAt" | "updatedAt">) => void;
  onClose: () => void;
}

export const LeadForm = ({ lead, onSave, onClose }: LeadFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<Omit<Lead, "id" | "createdAt" | "updatedAt">>({
    defaultValues: lead || {
      name: "",
      email: "",
      phone: "",
      company: "",
      status: "new",
      source: "",
      value: 0,
      probability: 0,
      expectedCloseDate: "",
      assignedTo: "",
      assignedToId: "",
      address: "",
      city: "",
      state: "",
      zipCode: "",
      country: "",
      website: "",
      industry: "",
      notes: "",
      tags: [],
    },
  });

  useEffect(() => {
    if (lead) {
      reset({
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        company: lead.company || "",
        status: lead.status,
        source: lead.source,
        value: lead.value,
        probability: lead.probability,
        expectedCloseDate: lead.expectedCloseDate || "",
        assignedTo: lead.assignedTo || "",
        assignedToId: lead.assignedToId || "",
        address: lead.address || "",
        city: lead.city || "",
        state: lead.state || "",
        zipCode: lead.zipCode || "",
        country: lead.country || "",
        website: lead.website || "",
        industry: lead.industry || "",
        notes: lead.notes || "",
        tags: lead.tags || [],
      });
    }
  }, [lead, reset]);

  const onSubmit = async (data: Omit<Lead, "id" | "createdAt" | "updatedAt">) => {
    try {
      const selectedEmployee = mockEmployees.find((emp) => emp.name === data.assignedTo);
      const leadData = {
        ...data,
        assignedToId: selectedEmployee?.id || "",
      };
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(leadData);
      success("Lead Saved", lead ? "Lead updated successfully." : "Lead created successfully.");
      onClose();
    } catch (err) {
      error("Save Failed", "Failed to save lead. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Lead Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Name *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                {...register("name", { required: "Name is required" })}
                error={errors.name?.message}
                placeholder="John Doe"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="email"
                {...register("email", { required: "Email is required" })}
                error={errors.email?.message}
                placeholder="john@example.com"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Phone *
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="tel"
                {...register("phone", { required: "Phone is required" })}
                error={errors.phone?.message}
                placeholder="+1-555-0000"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Company
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                {...register("company")}
                placeholder="Company Name"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Status *
            </label>
            <Select
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={[
                { value: "new", label: "New" },
                { value: "contacted", label: "Contacted" },
                { value: "qualified", label: "Qualified" },
                { value: "converted", label: "Converted" },
                { value: "lost", label: "Lost" },
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Source *
            </label>
            <Select
              {...register("source", { required: "Source is required" })}
              error={errors.source?.message}
              options={[
                { value: "Website", label: "Website" },
                { value: "Referral", label: "Referral" },
                { value: "Social Media", label: "Social Media" },
                { value: "Email Campaign", label: "Email Campaign" },
                { value: "Trade Show", label: "Trade Show" },
                { value: "Other", label: "Other" },
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Value ($) *
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="number"
                step="0.01"
                {...register("value", { required: "Value is required", min: 0 })}
                error={errors.value?.message}
                placeholder="0.00"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Probability (%) *
            </label>
            <Input
              type="number"
              min="0"
              max="100"
              {...register("probability", { required: "Probability is required", min: 0, max: 100 })}
              error={errors.probability?.message}
              placeholder="0-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Expected Close Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="date"
                {...register("expectedCloseDate")}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Assigned To
            </label>
            <Select
              {...register("assignedTo")}
              options={[
                { value: "", label: "Select Employee" },
                ...mockEmployees.map((emp) => ({
                  value: emp.name,
                  label: emp.name,
                })),
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Industry
            </label>
            <Select
              {...register("industry")}
              options={[
                { value: "", label: "Select Industry" },
                { value: "Technology", label: "Technology" },
                { value: "Software", label: "Software" },
                { value: "Digital Marketing", label: "Digital Marketing" },
                { value: "Cloud Computing", label: "Cloud Computing" },
                { value: "Healthcare", label: "Healthcare" },
                { value: "Finance", label: "Finance" },
                { value: "Retail", label: "Retail" },
                { value: "Other", label: "Other" },
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Website
            </label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="url"
                {...register("website")}
                placeholder="www.example.com"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Address
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                {...register("address")}
                placeholder="Street Address"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              City
            </label>
            <Input
              type="text"
              {...register("city")}
              placeholder="City"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              State
            </label>
            <Input
              type="text"
              {...register("state")}
              placeholder="State"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              ZIP Code
            </label>
            <Input
              type="text"
              {...register("zipCode")}
              placeholder="ZIP Code"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Country
            </label>
            <Input
              type="text"
              {...register("country")}
              placeholder="Country"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Notes
          </label>
          <Textarea
            {...register("notes")}
            rows={4}
            placeholder="Additional notes about the lead..."
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 bg-gray-50 dark:bg-gray-900/50 -mx-6 -mb-6 px-6 py-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {lead ? "Update Lead" : "Create Lead"}
        </Button>
      </div>
    </form>
  );
};

