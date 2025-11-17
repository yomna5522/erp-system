import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { FollowUp } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Calendar, Clock, User, FileText, AlertCircle } from "lucide-react";
import { mockEmployees, mockLeads, mockCustomers } from "../../../utils/mockData";

interface FollowUpFormProps {
  followUp?: FollowUp | null;
  onSave: (followUp: Omit<FollowUp, "id" | "createdAt" | "updatedAt">) => void;
  onClose: () => void;
}

export const FollowUpForm = ({ followUp, onSave, onClose }: FollowUpFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<Omit<FollowUp, "id" | "createdAt" | "updatedAt">>({
    defaultValues: followUp || {
      leadId: "",
      customerId: "",
      leadName: "",
      customerName: "",
      type: "call",
      subject: "",
      description: "",
      scheduledDate: "",
      completedDate: "",
      status: "scheduled",
      priority: "medium",
      assignedTo: "",
      assignedToId: "",
      reminderMinutes: 30,
      outcome: "",
      notes: "",
      attachments: [],
      createdBy: "admin",
    },
  });

  const entityType = watch("leadId") ? "lead" : "customer";

  useEffect(() => {
    if (followUp) {
      reset({
        leadId: followUp.leadId || "",
        customerId: followUp.customerId || "",
        leadName: followUp.leadName || "",
        customerName: followUp.customerName || "",
        type: followUp.type,
        subject: followUp.subject,
        description: followUp.description || "",
        scheduledDate: followUp.scheduledDate ? followUp.scheduledDate.split("T")[0] + "T" + followUp.scheduledDate.split("T")[1]?.substring(0, 5) : "",
        completedDate: followUp.completedDate ? followUp.completedDate.split("T")[0] + "T" + followUp.completedDate.split("T")[1]?.substring(0, 5) : "",
        status: followUp.status,
        priority: followUp.priority,
        assignedTo: followUp.assignedTo || "",
        assignedToId: followUp.assignedToId || "",
        reminderMinutes: followUp.reminderMinutes || 30,
        outcome: followUp.outcome || "",
        notes: followUp.notes || "",
        attachments: followUp.attachments || [],
        createdBy: followUp.createdBy,
      });
    }
  }, [followUp, reset]);

  const onSubmit = async (data: Omit<FollowUp, "id" | "createdAt" | "updatedAt">) => {
    try {
      const selectedEmployee = mockEmployees.find((emp) => emp.name === data.assignedTo);
      const selectedLead = data.leadId ? mockLeads.find((l) => l.id === data.leadId) : null;
      const selectedCustomer = data.customerId ? mockCustomers.find((c) => c.id === data.customerId) : null;
      
      const followUpData = {
        ...data,
        assignedToId: selectedEmployee?.id || "",
        leadName: selectedLead?.name || "",
        customerName: selectedCustomer?.name || "",
        scheduledDate: data.scheduledDate ? new Date(data.scheduledDate).toISOString() : "",
        completedDate: data.completedDate ? new Date(data.completedDate).toISOString() : "",
      };
      
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(followUpData);
      success("Follow-up Saved", followUp ? "Follow-up updated successfully." : "Follow-up created successfully.");
      onClose();
    } catch (err) {
      error("Save Failed", "Failed to save follow-up. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Follow-up Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Related To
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
                placeholder="Follow-up subject"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Scheduled Date & Time *
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="datetime-local"
                {...register("scheduledDate", { required: "Scheduled date is required" })}
                error={errors.scheduledDate?.message}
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
                { value: "scheduled", label: "Scheduled" },
                { value: "completed", label: "Completed" },
                { value: "cancelled", label: "Cancelled" },
                { value: "overdue", label: "Overdue" },
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Priority *
            </label>
            <Select
              {...register("priority", { required: "Priority is required" })}
              error={errors.priority?.message}
              options={[
                { value: "low", label: "Low" },
                { value: "medium", label: "Medium" },
                { value: "high", label: "High" },
                { value: "urgent", label: "Urgent" },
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

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Reminder (minutes before)
            </label>
            <div className="relative">
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="number"
                min="0"
                {...register("reminderMinutes", { min: 0 })}
                placeholder="30"
                className="pl-10"
              />
            </div>
          </div>

          {watch("status") === "completed" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Completed Date & Time
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  type="datetime-local"
                  {...register("completedDate")}
                  className="pl-10"
                />
              </div>
            </div>
          )}

          {watch("status") === "completed" && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Outcome
              </label>
              <div className="relative">
                <AlertCircle className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <Input
                  type="text"
                  {...register("outcome")}
                  placeholder="Follow-up outcome"
                  className="pl-10"
                />
              </div>
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Description
          </label>
          <Textarea
            {...register("description")}
            rows={4}
            placeholder="Follow-up description..."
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
          {followUp ? "Update Follow-up" : "Create Follow-up"}
        </Button>
      </div>
    </form>
  );
};

