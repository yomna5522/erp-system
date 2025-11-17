import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Modal } from "../../../components/common/Modal";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import { Textarea } from "../../../components/common/Textarea";
import type { Attendance } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { useLanguage } from "../../../contexts/LanguageContext";
import { Clock, MapPin } from "lucide-react";

interface AttendanceFormProps {
  isOpen: boolean;
  onClose: () => void;
  attendance?: Attendance | null;
  onSave: (attendance: Omit<Attendance, "id">) => void;
  employees: Array<{ id: string; name: string }>;
}

export const AttendanceForm = ({
  isOpen,
  onClose,
  attendance,
  onSave,
  employees,
}: AttendanceFormProps) => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    watch,
  } = useForm<Omit<Attendance, "id">>({
    defaultValues: attendance || {
      employeeId: "",
      employeeName: "",
      date: new Date().toISOString().split("T")[0],
      checkIn: "",
      checkOut: "",
      breakStart: "",
      breakEnd: "",
      totalHours: 0,
      overtimeHours: 0,
      status: "present",
      location: "",
      notes: "",
    },
  });

  const status = watch("status");

  useEffect(() => {
    if (attendance) {
      reset({
        employeeId: attendance.employeeId,
        employeeName: attendance.employeeName,
        date: attendance.date,
        checkIn: attendance.checkIn || "",
        checkOut: attendance.checkOut || "",
        breakStart: attendance.breakStart || "",
        breakEnd: attendance.breakEnd || "",
        totalHours: attendance.totalHours,
        overtimeHours: attendance.overtimeHours,
        status: attendance.status,
        leaveType: attendance.leaveType,
        location: attendance.location || "",
        notes: attendance.notes || "",
      });
    } else {
      reset({
        employeeId: "",
        employeeName: "",
        date: new Date().toISOString().split("T")[0],
        checkIn: "",
        checkOut: "",
        breakStart: "",
        breakEnd: "",
        totalHours: 0,
        overtimeHours: 0,
        status: "present",
        location: "",
        notes: "",
      });
    }
  }, [attendance, reset]);

  const calculateHours = (
    checkIn: string,
    checkOut: string,
    breakStart: string,
    breakEnd: string
  ) => {
    if (!checkIn || !checkOut) return 0;

    const checkInTime = new Date(`2000-01-01 ${checkIn}`);
    const checkOutTime = new Date(`2000-01-01 ${checkOut}`);
    let breakDuration = 0;

    if (breakStart && breakEnd) {
      const breakStartTime = new Date(`2000-01-01 ${breakStart}`);
      const breakEndTime = new Date(`2000-01-01 ${breakEnd}`);
      breakDuration =
        (breakEndTime.getTime() - breakStartTime.getTime()) / (1000 * 60 * 60);
    }

    const totalMinutes =
      (checkOutTime.getTime() - checkInTime.getTime()) / (1000 * 60);
    const totalHours = totalMinutes / 60 - breakDuration;
    const regularHours = Math.min(totalHours, 8);
    const overtime = Math.max(0, totalHours - 8);

    return { totalHours: Math.max(0, totalHours), regularHours, overtime };
  };

  const onSubmit = async (data: Omit<Attendance, "id">) => {
    try {
      const selectedEmployee = employees.find((e) => e.id === data.employeeId);
      if (!selectedEmployee) {
        error(t("hr.validationError"), t("hr.selectEmployee"));
        return;
      }

      const hours = calculateHours(
        data.checkIn || "",
        data.checkOut || "",
        data.breakStart || "",
        data.breakEnd || ""
      );

      const attendanceData: Omit<Attendance, "id"> = {
        ...data,
        employeeName: selectedEmployee.name,
        totalHours: typeof hours === "object" ? hours.totalHours : 0,
        overtimeHours: typeof hours === "object" ? hours.overtime : 0,
        location: data.location || "Office",
      };

      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(attendanceData);
      success(
        attendance ? t("hr.attendanceUpdated") : t("hr.attendanceRecorded"),
        attendance
          ? t("hr.attendanceUpdatedMessage")
          : t("hr.attendanceRecordedMessage")
      );
      onClose();
      reset();
    } catch (err) {
      error(t("notifications.error"), t("hr.failedToSaveAttendance"));
    }
  };

  const employeeOptions = employees.map((emp) => ({
    value: emp.id,
    label: emp.name,
  }));

  const statusOptions = [
    { value: "present", label: t("hr.present") },
    { value: "absent", label: t("hr.absent") },
    { value: "late", label: t("hr.late") },
    { value: "half_day", label: t("hr.halfDay") },
    { value: "leave", label: t("hr.leave") },
    { value: "holiday", label: t("hr.holiday") },
  ];

  const leaveTypeOptions = [
    { value: "sick", label: t("hr.sickLeave") },
    { value: "vacation", label: t("hr.vacation") },
    { value: "personal", label: t("hr.personal") },
    { value: "maternity", label: t("hr.maternity") },
    { value: "paternity", label: t("hr.paternity") },
    { value: "unpaid", label: t("hr.unpaidLeave") },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={attendance ? t("hr.editAttendance") : t("hr.recordAttendance")}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 pb-2 border-b border-gray-200 dark:border-gray-700">
            {t("hr.attendanceInformation")}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label={`${t("hr.employee")} *`}
              {...register("employeeId", { required: t("common.required") })}
              error={errors.employeeId?.message}
              options={employeeOptions}
              disabled={!!attendance}
            />

            <Input
              type="date"
              label={`${t("hr.date")} *`}
              {...register("date", { required: t("common.required") })}
              error={errors.date?.message}
            />

            <Select
              label={`${t("hr.status")} *`}
              {...register("status", { required: t("common.required") })}
              error={errors.status?.message}
              options={statusOptions}
            />

            {status === "leave" && (
              <Select
                label={t("hr.leaveType")}
                {...register("leaveType")}
                options={leaveTypeOptions}
              />
            )}

            {status === "present" && (
              <>
                <div className="relative">
                  <Clock
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    type="time"
                    label={t("hr.checkIn")}
                    {...register("checkIn")}
                    className="pl-10"
                  />
                </div>

                <div className="relative">
                  <Clock
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    type="time"
                    label={t("hr.checkOut")}
                    {...register("checkOut")}
                    className="pl-10"
                  />
                </div>

                <div className="relative">
                  <Clock
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    type="time"
                    label={t("hr.breakStart")}
                    {...register("breakStart")}
                    className="pl-10"
                  />
                </div>

                <div className="relative">
                  <Clock
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <Input
                    type="time"
                    label={t("hr.breakEnd")}
                    {...register("breakEnd")}
                    className="pl-10"
                  />
                </div>
              </>
            )}

            <div className="relative">
              <MapPin
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="text"
                label={t("hr.location")}
                {...register("location")}
                placeholder={t("hr.location")}
                className="pl-10"
              />
            </div>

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
            {attendance ? t("hr.updateAttendance") : t("hr.recordAttendance")}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
