import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { HRRole } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";
import { Briefcase, DollarSign, Plus, Trash2 } from "lucide-react";

interface HRRoleFormProps {
  isOpen: boolean;
  onClose: () => void;
  role?: HRRole | null;
  onSave: (
    role: Omit<HRRole, "id" | "employeeCount" | "createdAt" | "updatedAt">
  ) => void;
  departments: string[];
}

export const HRRoleForm = ({
  isOpen,
  onClose,
  role,
  onSave,
  departments,
}: HRRoleFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Omit<HRRole, "id" | "employeeCount" | "createdAt" | "updatedAt">>(
    {
      defaultValues: role || {
        name: "",
        code: "",
        department: "",
        description: "",
        baseSalary: 0,
        minSalary: 0,
        maxSalary: 0,
        responsibilities: [],
        requirements: [],
        skills: [],
        status: "active",
      },
    }
  );

  const [responsibilities, setResponsibilities] = useState<string[]>(
    role?.responsibilities || []
  );
  const [requirements, setRequirements] = useState<string[]>(
    role?.requirements || []
  );
  const [skills, setSkills] = useState<string[]>(role?.skills || []);
  const [newResponsibility, setNewResponsibility] = useState("");
  const [newRequirement, setNewRequirement] = useState("");
  const [newSkill, setNewSkill] = useState("");

  useEffect(() => {
    if (role) {
      reset({
        name: role.name,
        code: role.code,
        department: role.department,
        description: role.description || "",
        baseSalary: role.baseSalary,
        minSalary: role.minSalary || 0,
        maxSalary: role.maxSalary || 0,
        status: role.status,
      });
      setResponsibilities(role.responsibilities || []);
      setRequirements(role.requirements || []);
      setSkills(role.skills || []);
    } else {
      reset({
        name: "",
        code: "",
        department: "",
        description: "",
        baseSalary: 0,
        minSalary: 0,
        maxSalary: 0,
        status: "active",
      });
      setResponsibilities([]);
      setRequirements([]);
      setSkills([]);
    }
  }, [role, reset]);

  const addResponsibility = () => {
    if (newResponsibility.trim()) {
      setResponsibilities([...responsibilities, newResponsibility.trim()]);
      setNewResponsibility("");
    }
  };

  const removeResponsibility = (index: number) => {
    setResponsibilities(responsibilities.filter((_, i) => i !== index));
  };

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setRequirements([...requirements, newRequirement.trim()]);
      setNewRequirement("");
    }
  };

  const removeRequirement = (index: number) => {
    setRequirements(requirements.filter((_, i) => i !== index));
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const removeSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const onSubmit = async (
    data: Omit<HRRole, "id" | "employeeCount" | "createdAt" | "updatedAt">
  ) => {
    try {
      const roleData = {
        ...data,
        responsibilities,
        requirements,
        skills,
      };
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(roleData);
      success(
        role ? t("hr.hrRoleUpdated") : t("hr.hrRoleCreated"),
        role ? t("hr.hrRoleUpdatedMessage") : t("hr.hrRoleCreatedMessage")
      );
      onClose();
      reset();
      setResponsibilities([]);
      setRequirements([]);
      setSkills([]);
    } catch (err) {
      error(t("notifications.error"), t("hr.failedToSaveRole"));
    }
  };

  const departmentOptions = departments.map((dept) => ({
    value: dept,
    label: dept,
  }));

  const statusOptions = [
    { value: "active", label: t("hr.active") },
    { value: "inactive", label: t("hr.inactive") },
    { value: "archived", label: t("hr.archived") },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={role ? t("hr.editRole") : t("hr.createNewRole")}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("hr.roleInformation")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Briefcase
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="text"
                label={`${t("hr.roleName")} *`}
                {...register("name", { required: t("common.required") })}
                error={errors.name?.message}
                placeholder="e.g., Sales Manager"
                className="pl-10"
              />
            </div>

            <Input
              type="text"
              label={`${t("hr.roleCode")} *`}
              {...register("code", { required: t("common.required") })}
              error={errors.code?.message}
              placeholder="e.g., SM-001"
            />

            <Select
              label={`${t("hr.department")} *`}
              {...register("department", {
                required: t("common.required"),
              })}
              error={errors.department?.message}
              options={departmentOptions}
            />

            <Select
              label={`${t("hr.status")} *`}
              {...register("status", { required: t("common.required") })}
              error={errors.status?.message}
              options={statusOptions}
            />

            <div className="relative">
              <DollarSign
                className="absolute left-3 top-8 text-gray-400 z-10"
                size={18}
              />
              <Input
                type="number"
                label={`${t("hr.baseSalary")} *`}
                {...register("baseSalary", {
                  required: t("common.required"),
                  min: { value: 0, message: t("common.invalid") },
                })}
                error={errors.baseSalary?.message}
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
                label={t("hr.minSalary")}
                {...register("minSalary", { min: 0 })}
                error={errors.minSalary?.message}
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
                label={t("hr.maxSalary")}
                {...register("maxSalary", { min: 0 })}
                error={errors.maxSalary?.message}
                className="pl-10"
                step="0.01"
              />
            </div>

            <div className="md:col-span-2">
              <Textarea
                label={t("common.description")}
                {...register("description")}
                placeholder={t("common.description")}
                rows={3}
              />
            </div>
          </div>

          {/* Responsibilities */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t("hr.responsibilities")}
            </label>
            <div className="flex gap-2 mb-2">
              <Input
                type="text"
                value={newResponsibility}
                onChange={(e) => setNewResponsibility(e.target.value)}
                placeholder={t("hr.addResponsibility")}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addResponsibility();
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                onClick={addResponsibility}
              >
                <Plus size={18} />
              </Button>
            </div>
            <div className="space-y-2">
              {responsibilities.map((resp, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <span className="text-sm text-gray-900 dark:text-white">
                    {resp}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeResponsibility(index)}
                    className="text-red-600 hover:text-red-700 dark:text-red-400"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Requirements */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t("hr.requirements")}
            </label>
            <div className="flex gap-2 mb-2">
              <Input
                type="text"
                value={newRequirement}
                onChange={(e) => setNewRequirement(e.target.value)}
                placeholder={t("hr.addRequirement")}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addRequirement();
                  }
                }}
              />
              <Button type="button" variant="outline" onClick={addRequirement}>
                <Plus size={18} />
              </Button>
            </div>
            <div className="space-y-2">
              {requirements.map((req, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <span className="text-sm text-gray-900 dark:text-white">
                    {req}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeRequirement(index)}
                    className="text-red-600 hover:text-red-700 dark:text-red-400"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t("hr.skills")}
            </label>
            <div className="flex gap-2 mb-2">
              <Input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder={t("hr.addSkill")}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
              />
              <Button type="button" variant="outline" onClick={addSkill}>
                <Plus size={18} />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-800 dark:text-primary-200 rounded-full text-sm"
                >
                  <span>{skill}</span>
                  <button
                    type="button"
                    onClick={() => removeSkill(index)}
                    className="text-primary-600 hover:text-primary-800 dark:text-primary-400"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {role ? t("hr.updateRole") : t("hr.createRole")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
