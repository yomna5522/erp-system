import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Activity } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Calendar, Clock, User, FileText, Phone, Mail, Users } from "lucide-react";
import { mockEmployees, mockLeads, mockCustomers } from "../../../utils/mockData";

interface ActivityFormProps {
  activity?: Activity | null;
  onSave: (activity: Omit<Activity, "id" | "createdAt" | "updatedAt">) => void;
  onClose: () => void;
}

export const ActivityForm = ({ activity, onSave, onClose }: ActivityFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<Omit<Activity, "id" | "createdAt" | "updatedAt">>({
    defaultValues: activity || {
      leadId: "",
      customerId: "",
      leadName: "",
      customerName: "",
      type: "call",
      subject: "",
      description: "",
      date: "",
      duration: 0,
      direction: "outbound",
      status: "completed",
      assignedTo: "",
      assignedToId: "",
      outcome: "",
      notes: "",
      attachments: [],
      relatedTo: "",
      relatedType: "",
      createdBy: "admin",
    },
  });

  const activityType = watch("type");

  useEffect(() => {
    if (activity) {
      reset({
        leadId: activity.leadId || "",
        customerId: activity.customerId || "",
        leadName: activity.leadName || "",
        customerName: activity.customerName || "",
        type: activity.type,
        subject: activity.subject,
        description: activity.description || "",
        date: activity.date ? activity.date.split("T")[0] + "T" + activity.date.split("T")[1]?.substring(0, 5) : "",
        duration: activity.duration || 0,
        direction: activity.direction || "outbound",
        status: activity.status,
        assignedTo: activity.assignedTo || "",
        assignedToId: activity.assignedToId || "",
        outcome: activity.outcome || "",
        notes: activity.notes || "",
        attachments: activity.attachments || [],
        relatedTo: activity.relatedTo || "",
        relatedType: activity.relatedType || "",
        createdBy: activity.createdBy,
      });
    }
  }, [activity, reset]);

  const onSubmit = async (data: Omit<Activity, "id" | "createdAt" | "updatedAt">) => {
    try {
      const selectedEmployee = mockEmployees.find((emp) => emp.name === data.assignedTo);
      const selectedLead = data.leadId ? mockLeads.find((l) => l.id === data.leadId) : null;
      const selectedCustomer = data.customerId ? mockCustomers.find((c) => c.id === data.customerId) : null;
      
      const activityData = {
        ...data,
        assignedToId: selectedEmployee?.id || "",
        leadName: selectedLead?.name || "",
        customerName: selectedCustomer?.name || "",
        date: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
      };
      
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(activityData);
      success("Activity Saved", activity ? "Activity updated successfully." : "Activity created successfully.");
      onClose();
    } catch (err) {
      error("Save Failed", "Failed to save activity. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Activity Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Related Lead
            </label>
            <Select
              {...register("leadId")}
              options={[
                { value: "", label: "Select Lead" },
                ...mockLeads.map((lead) => ({
                  value: lead.id,
                  label: lead.name,
                })),
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Related Customer
            </label>
            <Select
              {...register("customerId")}
              options={[
                { value: "", label: "Select Customer" },
                ...mockCustomers.map((customer) => ({
                  value: customer.id,
                  label: customer.name,
                })),
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Type *
            </label>
            <Select
              {...register("type", { required: "Type is required" })}
              error={errors.type?.message}
              options={[
                { value: "call", label: "Call" },
                { value: "email", label: "Email" },
                { value: "meeting", label: "Meeting" },
                { value: "task", label: "Task" },
                { value: "note", label: "Note" },
                { value: "document", label: "Document" },
                { value: "other", label: "Other" },
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Subject *
            </label>
            <div className="relative">
              <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                {...register("subject", { required: "Subject is required" })}
                error={errors.subject?.message}
                placeholder="Activity subject"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Date & Time *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="datetime-local"
                {...register("date", { required: "Date is required" })}
                error={errors.date?.message}
                className="pl-10"
              />
            </div>
          </div>

          {(activityType === "call" || activityType === "meeting") && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Duration (minutes)
              </label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  type="number"
                  min="0"
                  {...register("duration", { min: 0 })}
                  placeholder="0"
                  className="pl-10"
                />
              </div>
            </div>
          )}

          {activityType === "call" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Direction
              </label>
              <Select
                {...register("direction")}
                options={[
                  { value: "inbound", label: "Inbound" },
                  { value: "outbound", label: "Outbound" },
                ]}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Status *
            </label>
            <Select
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={[
                { value: "completed", label: "Completed" },
                { value: "pending", label: "Pending" },
                { value: "cancelled", label: "Cancelled" },
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Assigned To
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Select
                {...register("assignedTo")}
                options={[
                  { value: "", label: "Select Employee" },
                  ...mockEmployees.map((emp) => ({
                    value: emp.name,
                    label: emp.name,
                  })),
                ]}
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Description
          </label>
          <Textarea
            {...register("description")}
            rows={4}
            placeholder="Activity description..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Outcome
          </label>
          <Textarea
            {...register("outcome")}
            rows={3}
            placeholder="Activity outcome..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Notes
          </label>
          <Textarea
            {...register("notes")}
            rows={3}
            placeholder="Additional notes..."
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 bg-gray-50 dark:bg-gray-900/50 -mx-6 -mb-6 px-6 py-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {activity ? "Update Activity" : "Create Activity"}
        </Button>
      </div>
    </form>
  );
};

