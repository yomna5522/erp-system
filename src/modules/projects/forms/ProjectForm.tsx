import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Textarea } from "../../../components/common/Textarea";
import { Button } from "../../../components/common/Button";
import type { Project } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { DollarSign, Calendar, Users } from "lucide-react";

interface ProjectFormProps {
  isOpen: boolean;
  onClose: () => void;
  project?: Project | null;
  onSave: (project: Omit<Project, "id" | "tasks" | "milestones">) => void;
  employees?: Array<{ id: string; name: string }>;
}

export const ProjectForm = ({
  isOpen,
  onClose,
  project,
  onSave,
  employees = [],
}: ProjectFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<Project, "id" | "tasks" | "milestones">>({
    defaultValues: project || {
      name: "",
      description: "",
      status: "planning",
      progress: 0,
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date().toISOString().split("T")[0],
      budget: 0,
      actualCost: 0,
      priority: "medium",
      manager: "",
      team: [],
      client: "",
      notes: "",
      tags: [],
    },
  });

  useEffect(() => {
    if (project) {
      reset({
        name: project.name,
        description: project.description || "",
        status: project.status,
        progress: project.progress,
        startDate: project.startDate.split("T")[0],
        endDate: project.endDate.split("T")[0],
        budget: project.budget || 0,
        actualCost: project.actualCost || 0,
        priority: project.priority,
        manager: project.manager,
        team: project.team || [],
        client: project.client || "",
        notes: project.notes || "",
        tags: project.tags || [],
      });
    } else {
      reset({
        name: "",
        description: "",
        status: "planning",
        progress: 0,
        startDate: new Date().toISOString().split("T")[0],
        endDate: new Date().toISOString().split("T")[0],
        budget: 0,
        actualCost: 0,
        priority: "medium",
        manager: "",
        team: [],
        client: "",
        notes: "",
        tags: [],
      });
    }
  }, [project, reset]);

  const onSubmit = async (data: Omit<Project, "id" | "tasks" | "milestones">) => {
    try {
      onSave(data);
      success(
        "Project Saved",
        project
          ? "Project updated successfully."
          : "Project created successfully."
      );
      onClose();
    } catch (err) {
      error("Error", "Failed to save project. Please try again.");
    }
  };

  const selectedTeam = watch("team") || [];
  const employeeOptions = employees.map((emp) => ({
    value: emp.name,
    label: emp.name,
  }));

  const handleTeamChange = (member: string) => {
    const currentTeam = selectedTeam;
    if (currentTeam.includes(member)) {
      setValue("team", currentTeam.filter((m) => m !== member));
    } else {
      setValue("team", [...currentTeam, member]);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={project ? "Edit Project" : "Create New Project"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Project Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                type="text"
                label="Project Name *"
                {...register("name", { required: "Project name is required" })}
                error={errors.name?.message}
                placeholder="Enter project name"
              />
            </div>

            <div className="md:col-span-2">
              <Textarea
                label="Description *"
                {...register("description", {
                  required: "Description is required",
                })}
                error={errors.description?.message}
                placeholder="Enter project description"
                rows={3}
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="Start Date *"
                {...register("startDate", { required: "Start date is required" })}
                error={errors.startDate?.message}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="End Date *"
                {...register("endDate", { required: "End date is required" })}
                error={errors.endDate?.message}
                className="pl-10"
              />
            </div>

            <Select
              label="Status *"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={[
                { value: "planning", label: "Planning" },
                { value: "in_progress", label: "In Progress" },
                { value: "on_hold", label: "On Hold" },
                { value: "completed", label: "Completed" },
                { value: "cancelled", label: "Cancelled" },
              ]}
            />

            <Select
              label="Priority *"
              {...register("priority", { required: "Priority is required" })}
              error={errors.priority?.message}
              options={[
                { value: "low", label: "Low" },
                { value: "medium", label: "Medium" },
                { value: "high", label: "High" },
                { value: "urgent", label: "Urgent" },
              ]}
            />

            <Select
              label="Manager *"
              {...register("manager", { required: "Manager is required" })}
              error={errors.manager?.message}
              options={[
                { value: "", label: "Select Manager" },
                ...employees.map((emp) => ({
                  value: emp.name,
                  label: emp.name,
                })),
              ]}
            />

            <Input
              type="text"
              label="Client"
              {...register("client")}
              placeholder="Enter client name"
            />

            <div className="relative">
              <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="number"
                label="Budget"
                {...register("budget", { min: 0, valueAsNumber: true })}
                error={errors.budget?.message}
                className="pl-10"
                step="0.01"
                placeholder="0.00"
              />
            </div>

            <div className="relative">
              <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="number"
                label="Actual Cost"
                {...register("actualCost", { min: 0, valueAsNumber: true })}
                error={errors.actualCost?.message}
                className="pl-10"
                step="0.01"
                placeholder="0.00"
              />
            </div>

            <Input
              type="number"
              label="Progress (%)"
              {...register("progress", {
                min: 0,
                max: 100,
                valueAsNumber: true,
              })}
              error={errors.progress?.message}
              step="1"
              placeholder="0"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Team Members
          </h3>
          <div className="space-y-2">
            {employeeOptions.map((emp) => (
              <label
                key={emp.value}
                className="flex items-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedTeam.includes(emp.value)}
                  onChange={() => handleTeamChange(emp.value)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {emp.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Additional Information
          </h3>
          <Textarea
            label="Notes"
            {...register("notes")}
            placeholder="Additional notes or comments"
            rows={3}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {isSubmitting ? "Saving..." : project ? "Update Project" : "Create Project"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

