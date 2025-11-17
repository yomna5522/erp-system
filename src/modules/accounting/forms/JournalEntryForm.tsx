import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { JournalEntry, JournalEntryLine } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { DollarSign, Calendar, FileText, Plus, Trash2, X } from "lucide-react";

interface JournalEntryFormProps {
  isOpen: boolean;
  onClose: () => void;
  entry?: JournalEntry | null;
  onSave: (entry: Omit<JournalEntry, "id" | "entryNumber" | "createdAt" | "updatedAt">) => void;
  accounts: Array<{ id: string; accountCode: string; accountName: string }>;
  departments?: Array<{ id: string; name: string }>;
  projects?: Array<{ id: string; name: string }>;
}

export const JournalEntryForm = ({
  isOpen,
  onClose,
  entry,
  onSave,
  accounts = [],
  departments = [],
  projects = [],
}: JournalEntryFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
    control,
  } = useForm<Omit<JournalEntry, "id" | "entryNumber" | "createdAt" | "updatedAt">>({
    defaultValues: entry || {
      date: new Date().toISOString().split("T")[0],
      reference: "",
      description: "",
      entries: [
        { id: "1", accountCode: "", accountName: "", description: "", debit: 0, credit: 0 },
        { id: "2", accountCode: "", accountName: "", description: "", debit: 0, credit: 0 },
      ],
      totalDebit: 0,
      totalCredit: 0,
      status: "draft",
      notes: "",
      attachments: [],
      createdBy: "admin",
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "entries",
  });

  const entries = watch("entries") || [];

  useEffect(() => {
    const totalDebit = entries.reduce((sum, e) => sum + (e.debit || 0), 0);
    const totalCredit = entries.reduce((sum, e) => sum + (e.credit || 0), 0);
    setValue("totalDebit", totalDebit);
    setValue("totalCredit", totalCredit);
  }, [entries, setValue]);

  useEffect(() => {
    if (entry) {
      reset({
        date: entry.date.split("T")[0],
        reference: entry.reference || "",
        description: entry.description,
        entries: entry.entries || [],
        totalDebit: entry.totalDebit,
        totalCredit: entry.totalCredit,
        status: entry.status,
        notes: entry.notes || "",
        attachments: entry.attachments || [],
        createdBy: entry.createdBy,
      });
    } else {
      reset({
        date: new Date().toISOString().split("T")[0],
        reference: "",
        description: "",
        entries: [
          { id: "1", accountCode: "", accountName: "", description: "", debit: 0, credit: 0 },
          { id: "2", accountCode: "", accountName: "", description: "", debit: 0, credit: 0 },
        ],
        totalDebit: 0,
        totalCredit: 0,
        status: "draft",
        notes: "",
        attachments: [],
        createdBy: "admin",
      });
    }
  }, [entry, reset]);

  const onSubmit = async (
    data: Omit<JournalEntry, "id" | "entryNumber" | "createdAt" | "updatedAt">
  ) => {
    if (data.totalDebit !== data.totalCredit) {
      error("Validation Error", "Total debit and credit must be equal.");
      return;
    }

    if (data.entries.length < 2) {
      error("Validation Error", "At least 2 entries are required.");
      return;
    }

    try {
      onSave(data);
      success("Journal Entry Saved", entry ? "Journal entry updated successfully." : "Journal entry created successfully.");
      onClose();
    } catch (err) {
      error("Error", "Failed to save journal entry. Please try again.");
    }
  };

  const handleAccountChange = (index: number, accountCode: string) => {
    const account = accounts.find((acc) => acc.accountCode === accountCode);
    if (account) {
      setValue(`entries.${index}.accountCode`, account.accountCode);
      setValue(`entries.${index}.accountName`, account.accountName);
    }
  };

  const addEntry = () => {
    append({
      id: `entry-${Date.now()}`,
      accountCode: "",
      accountName: "",
      description: "",
      debit: 0,
      credit: 0,
    });
  };

  const removeEntry = (index: number) => {
    if (fields.length > 2) {
      remove(index);
    } else {
      error("Validation Error", "At least 2 entries are required.");
    }
  };

  const statusOptions = [
    { value: "draft", label: "Draft" },
    { value: "posted", label: "Posted" },
    { value: "reversed", label: "Reversed" },
    { value: "cancelled", label: "Cancelled" },
  ];

  const accountOptions = accounts.map((acc) => ({
    value: acc.accountCode,
    label: `${acc.accountCode} - ${acc.accountName}`,
  }));

  const departmentOptions = departments.map((d) => ({
    value: d.id,
    label: d.name,
  }));

  const projectOptions = projects.map((p) => ({
    value: p.id,
    label: p.name,
  }));

  const totalDebit = watch("totalDebit") || 0;
  const totalCredit = watch("totalCredit") || 0;
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={entry ? "Edit Journal Entry" : "Create New Journal Entry"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Entry Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="date"
                label="Date *"
                {...register("date", { required: "Date is required" })}
                error={errors.date?.message}
                className="pl-10"
              />
            </div>

            <Input
              type="text"
              label="Reference"
              {...register("reference")}
              placeholder="Reference number"
            />

            <div className="md:col-span-2">
              <Textarea
                label="Description *"
                {...register("description", { required: "Description is required" })}
                error={errors.description?.message}
                placeholder="Journal entry description"
                rows={2}
              />
            </div>

            <Select
              label="Status *"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={statusOptions}
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Entry Lines
            </h3>
            <Button
              type="button"
              variant="outline"
              onClick={addEntry}
              className="flex items-center gap-2"
            >
              <Plus size={18} />
              Add Line
            </Button>
          </div>

          <div className="space-y-4">
            {fields.map((field, index) => (
              <div
                key={field.id}
                className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-600"
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Line {index + 1}
                  </h4>
                  {fields.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeEntry(index)}
                      className="p-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                      title="Remove Line"
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="lg:col-span-2">
                    <Select
                      label="Account *"
                      {...register(`entries.${index}.accountCode`, {
                        required: "Account is required",
                      })}
                      error={errors.entries?.[index]?.accountCode?.message}
                      options={[
                        { value: "", label: "Select Account" },
                        ...accountOptions,
                      ]}
                      onChange={(e) => {
                        handleAccountChange(index, e.target.value);
                      }}
                    />
                  </div>

                  <div className="lg:col-span-2">
                    <Input
                      type="text"
                      label="Description"
                      {...register(`entries.${index}.description`)}
                      placeholder="Line description"
                    />
                  </div>

                  <div className="relative">
                    <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
                    <Input
                      type="number"
                      label="Debit"
                      {...register(`entries.${index}.debit`, {
                        min: 0,
                        valueAsNumber: true,
                      })}
                      error={errors.entries?.[index]?.debit?.message}
                      className="pl-10"
                      step="0.01"
                      placeholder="0.00"
                    />
                  </div>

                  <div className="relative">
                    <DollarSign className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
                    <Input
                      type="number"
                      label="Credit"
                      {...register(`entries.${index}.credit`, {
                        min: 0,
                        valueAsNumber: true,
                      })}
                      error={errors.entries?.[index]?.credit?.message}
                      className="pl-10"
                      step="0.01"
                      placeholder="0.00"
                    />
                  </div>

                  {departments.length > 0 && (
                    <Select
                      label="Department"
                      {...register(`entries.${index}.departmentId`)}
                      options={[{ value: "", label: "None" }, ...departmentOptions]}
                    />
                  )}

                  {projects.length > 0 && (
                    <Select
                      label="Project"
                      {...register(`entries.${index}.projectId`)}
                      options={[{ value: "", label: "None" }, ...projectOptions]}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Total Debit:
                </span>
                <span className="ml-2 text-lg font-bold text-primary-600 dark:text-primary-400">
                  ${totalDebit.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
              <div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Total Credit:
                </span>
                <span className="ml-2 text-lg font-bold text-primary-600 dark:text-primary-400">
                  ${totalCredit.toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>
            <div className="mt-2">
              {isBalanced ? (
                <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                  ✓ Entry is balanced
                </span>
              ) : (
                <span className="text-sm text-red-600 dark:text-red-400 font-medium">
                  ⚠ Entry is not balanced (Difference: $
                  {Math.abs(totalDebit - totalCredit).toLocaleString("en-US", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                  )
                </span>
              )}
            </div>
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
              placeholder="Additional notes or comments"
              rows={3}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="primary"
            loading={isSubmitting}
            disabled={!isBalanced}
          >
            {isSubmitting ? "Saving..." : entry ? "Update Entry" : "Create Entry"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

