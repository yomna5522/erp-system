import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Textarea } from "../../../components/common/Textarea";
import { Button } from "../../../components/common/Button";
import type { Meeting } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { Calendar, Clock, MapPin, Users } from "lucide-react";

interface MeetingFormProps {
  isOpen: boolean;
  onClose: () => void;
  meeting?: Meeting | null;
  onSave: (meeting: Omit<Meeting, "id" | "createdAt" | "updatedAt" | "createdBy">) => void;
  projects?: Array<{ id: string; name: string }>;
  employees?: Array<{ id: string; name: string }>;
}

export const MeetingForm = ({
  isOpen,
  onClose,
  meeting,
  onSave,
  projects = [],
  employees = [],
}: MeetingFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
    setValue,
  } = useForm<Omit<Meeting, "id" | "createdAt" | "updatedAt" | "createdBy">>({
    defaultValues: meeting || {
      title: "",
      description: "",
      startDate: new Date().toISOString(),
      endDate: new Date().toISOString(),
      location: "",
      meetingType: "team",
      projectId: "",
      projectName: "",
      organizer: "",
      organizerId: "",
      attendees: [],
      attendeeIds: [],
      status: "scheduled",
      agenda: "",
      notes: "",
      reminderMinutes: 15,
    },
  });

  const formatDateTimeLocal = (isoString: string) => {
    const date = new Date(isoString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  useEffect(() => {
    if (meeting) {
      reset({
        title: meeting.title,
        description: meeting.description || "",
        startDate: formatDateTimeLocal(meeting.startDate),
        endDate: formatDateTimeLocal(meeting.endDate),
        location: meeting.location || "",
        meetingType: meeting.meetingType,
        projectId: meeting.projectId || "",
        projectName: meeting.projectName || "",
        organizer: meeting.organizer,
        organizerId: meeting.organizerId,
        attendees: meeting.attendees || [],
        attendeeIds: meeting.attendeeIds || [],
        status: meeting.status,
        agenda: meeting.agenda || "",
        notes: meeting.notes || "",
        reminderMinutes: meeting.reminderMinutes || 15,
      });
    } else {
      const now = new Date();
      reset({
        title: "",
        description: "",
        startDate: formatDateTimeLocal(now.toISOString()),
        endDate: formatDateTimeLocal(new Date(now.getTime() + 60 * 60 * 1000).toISOString()),
        location: "",
        meetingType: "team",
        projectId: "",
        projectName: "",
        organizer: "",
        organizerId: "",
        attendees: [],
        attendeeIds: [],
        status: "scheduled",
        agenda: "",
        notes: "",
        reminderMinutes: 15,
      });
    }
  }, [meeting, reset]);

  useEffect(() => {
    if (watch("organizer")) {
      const organizer = employees.find((e) => e.name === watch("organizer"));
      if (organizer) {
        setValue("organizerId", organizer.id);
      }
    }
  }, [watch("organizer"), employees, setValue]);

  const onSubmit = async (
    data: Omit<Meeting, "id" | "createdAt" | "updatedAt" | "createdBy">
  ) => {
    try {
      const selectedProject = projects.find((p) => p.id === data.projectId);
      if (selectedProject) {
        data.projectName = selectedProject.name;
      }
      // Set organizerId if organizer is selected
      const organizer = employees.find((e) => e.name === data.organizer);
      if (organizer) {
        data.organizerId = organizer.id;
      }
      // Set attendeeIds for selected attendees
      const attendeeIds = data.attendees
        .map((name) => {
          const emp = employees.find((e) => e.name === name);
          return emp?.id;
        })
        .filter((id): id is string => !!id);
      data.attendeeIds = attendeeIds;
      // Convert datetime-local to ISO string
      const startDate = new Date(data.startDate).toISOString();
      const endDate = new Date(data.endDate).toISOString();
      onSave({
        ...data,
        startDate,
        endDate,
      });
      success(
        "Meeting Saved",
        meeting
          ? "Meeting updated successfully."
          : "Meeting created successfully."
      );
      onClose();
    } catch (err) {
      error("Error", "Failed to save meeting. Please try again.");
    }
  };

  const selectedProjectId = watch("projectId");
  const selectedAttendees = watch("attendees") || [];

  const handleAttendeeChange = (attendee: string) => {
    const currentAttendees = selectedAttendees;
    if (currentAttendees.includes(attendee)) {
      setValue(
        "attendees",
        currentAttendees.filter((a) => a !== attendee)
      );
    } else {
      setValue("attendees", [...currentAttendees, attendee]);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={meeting ? "Edit Meeting" : "Create New Meeting"}
      size="xl"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Meeting Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <Input
                type="text"
                label="Meeting Title *"
                {...register("title", { required: "Title is required" })}
                error={errors.title?.message}
                placeholder="Enter meeting title"
              />
            </div>

            <div className="md:col-span-2">
              <Textarea
                label="Description"
                {...register("description")}
                placeholder="Enter meeting description"
                rows={2}
              />
            </div>

            <Select
              label="Meeting Type *"
              {...register("meetingType", { required: "Meeting type is required" })}
              error={errors.meetingType?.message}
              options={[
                { value: "team", label: "Team" },
                { value: "client", label: "Client" },
                { value: "project", label: "Project" },
                { value: "general", label: "General" },
                { value: "other", label: "Other" },
              ]}
            />

            <Select
              label="Status *"
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={[
                { value: "scheduled", label: "Scheduled" },
                { value: "in_progress", label: "In Progress" },
                { value: "completed", label: "Completed" },
                { value: "cancelled", label: "Cancelled" },
              ]}
            />

            {projects.length > 0 && (
              <Select
                label="Project"
                {...register("projectId")}
                options={[
                  { value: "", label: "None" },
                  ...projects.map((p) => ({
                    value: p.id,
                    label: p.name,
                  })),
                ]}
              />
            )}

            <Select
              label="Organizer *"
              {...register("organizer", { required: "Organizer is required" })}
              error={errors.organizer?.message}
              options={[
                { value: "", label: "Select Organizer" },
                ...employees.map((emp) => ({
                  value: emp.name,
                  label: emp.name,
                })),
              ]}
            />

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="datetime-local"
                label="Start Date & Time *"
                {...register("startDate", { required: "Start date is required" })}
                error={errors.startDate?.message}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <Calendar className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="datetime-local"
                label="End Date & Time *"
                {...register("endDate", { required: "End date is required" })}
                error={errors.endDate?.message}
                className="pl-10"
              />
            </div>

            <div className="relative">
              <MapPin className="absolute left-3 top-8 text-gray-400 z-10" size={18} />
              <Input
                type="text"
                label="Location"
                {...register("location")}
                placeholder="Enter meeting location"
                className="pl-10"
              />
            </div>

            <Input
              type="number"
              label="Reminder (minutes before)"
              {...register("reminderMinutes", { min: 0, valueAsNumber: true })}
              error={errors.reminderMinutes?.message}
              placeholder="15"
            />
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Attendees
          </h3>
          <div className="space-y-2">
            {employees.map((emp) => (
              <label
                key={emp.id}
                className="flex items-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedAttendees.includes(emp.name)}
                  onChange={() => handleAttendeeChange(emp.name)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {emp.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            Agenda & Notes
          </h3>
          <Textarea
            label="Agenda"
            {...register("agenda")}
            placeholder="Enter meeting agenda"
            rows={4}
          />
          <div className="mt-4">
            <Textarea
              label="Notes"
              {...register("notes")}
              placeholder="Additional notes"
              rows={3}
            />
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4 bg-white dark:bg-gray-800 rounded-lg p-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 -mx-6 -mb-6 px-6 pb-6">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={isSubmitting}>
            {isSubmitting ? "Saving..." : meeting ? "Update Meeting" : "Create Meeting"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

