import { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, MapPin, Users } from "lucide-react";
import type { Meeting } from "../../types";

interface MeetingCalendarProps {
  meetings: Meeting[];
  onMeetingClick?: (meeting: Meeting) => void;
}

export const MeetingCalendar = ({
  meetings,
  onMeetingClick,
}: MeetingCalendarProps) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const daysInMonth = lastDayOfMonth.getDate();
  const startingDayOfWeek = firstDayOfMonth.getDay();

  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getMeetingsForDate = (date: Date) => {
    const dateStr = date.toISOString().split("T")[0];
    return meetings.filter((meeting) => {
      const meetingDate = new Date(meeting.startDate).toISOString().split("T")[0];
      return meetingDate === dateStr;
    });
  };

  const getMeetingTypeColor = (type: string) => {
    switch (type) {
      case "project":
        return "bg-blue-500";
      case "client":
        return "bg-purple-500";
      case "team":
        return "bg-green-500";
      case "general":
        return "bg-gray-500";
      default:
        return "bg-orange-500";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "opacity-50";
      case "cancelled":
        return "opacity-30 line-through";
      default:
        return "";
    }
  };

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const today = new Date();
  const isToday = (date: Date) => {
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={prevMonth}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="Previous month"
          >
            <ChevronLeft size={20} className="text-gray-600 dark:text-gray-400" />
          </button>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {monthNames[month]} {year}
          </h2>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="Next month"
          >
            <ChevronRight size={20} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>
        <button
          onClick={goToToday}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium"
        >
          Today
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {dayNames.map((day) => (
          <div
            key={day}
            className="p-2 text-center text-sm font-semibold text-gray-600 dark:text-gray-400"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {/* Empty cells for days before month starts */}
        {Array.from({ length: startingDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} className="aspect-square"></div>
        ))}

        {/* Days of the month */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const date = new Date(year, month, day);
          const dayMeetings = getMeetingsForDate(date);
          const isCurrentDay = isToday(date);

          return (
            <div
              key={day}
              className={`aspect-square border border-gray-200 dark:border-gray-700 rounded-lg p-1 ${
                isCurrentDay
                  ? "bg-primary-50 dark:bg-primary-900/20 border-primary-500"
                  : "bg-white dark:bg-gray-800"
              }`}
            >
              <div
                className={`text-xs font-medium mb-1 ${
                  isCurrentDay
                    ? "text-primary-700 dark:text-primary-400"
                    : "text-gray-700 dark:text-gray-300"
                }`}
              >
                {day}
              </div>
              <div className="space-y-0.5 overflow-y-auto max-h-full">
                {dayMeetings.slice(0, 3).map((meeting) => (
                  <div
                    key={meeting.id}
                    onClick={() => onMeetingClick?.(meeting)}
                    className={`text-[10px] p-1 rounded truncate cursor-pointer hover:opacity-80 transition-opacity ${getMeetingTypeColor(
                      meeting.meetingType
                    )} text-white ${getStatusColor(meeting.status)}`}
                    title={meeting.title}
                  >
                    {new Date(meeting.startDate).toLocaleTimeString("en-US", {
                      hour: "numeric",
                      minute: "2-digit",
                    })}{" "}
                    {meeting.title}
                  </div>
                ))}
                {dayMeetings.length > 3 && (
                  <div className="text-[10px] text-gray-500 dark:text-gray-400 px-1">
                    +{dayMeetings.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Upcoming Meetings List */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Upcoming Meetings
        </h3>
        <div className="space-y-3">
          {meetings
            .filter((m) => {
              const meetingDate = new Date(m.startDate);
              return meetingDate >= new Date() && m.status === "scheduled";
            })
            .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())
            .slice(0, 5)
            .map((meeting) => (
              <div
                key={meeting.id}
                onClick={() => onMeetingClick?.(meeting)}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {meeting.title}
                  </h4>
                  <span
                    className={`px-2 py-1 text-xs rounded-full ${getMeetingTypeColor(
                      meeting.meetingType
                    )} text-white`}
                  >
                    {meeting.meetingType}
                  </span>
                </div>
                {meeting.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                    {meeting.description}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <CalendarIcon size={14} />
                    <span>
                      {new Date(meeting.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>
                      {new Date(meeting.startDate).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}{" "}
                      -{" "}
                      {new Date(meeting.endDate).toLocaleTimeString("en-US", {
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  {meeting.location && (
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{meeting.location}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1">
                    <Users size={14} />
                    <span>{meeting.attendees.length} attendees</span>
                  </div>
                </div>
                {meeting.projectName && (
                  <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                    Project: {meeting.projectName}
                  </div>
                )}
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

