import { useMemo } from "react";
import type { Project } from "../../types";

interface GanttChartProps {
  projects: Project[];
  selectedProject?: Project | null;
}

export const GanttChart = ({ projects, selectedProject }: GanttChartProps) => {
  const displayProjects = selectedProject ? [selectedProject] : projects;

  const { minDate, dateRange } = useMemo(() => {
    const allDates: string[] = [];
    displayProjects.forEach((project) => {
      allDates.push(project.startDate, project.endDate);
      project.tasks.forEach((task) => {
        allDates.push(task.dueDate);
      });
    });

    const dates = allDates.map((d) => new Date(d).getTime());
    const min = new Date(Math.min(...dates));
    const max = new Date(Math.max(...dates));

    // Add some padding
    min.setDate(min.getDate() - 7);
    max.setDate(max.getDate() + 7);

    const range: Date[] = [];
    const current = new Date(min);
    while (current <= max) {
      range.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }

    return { minDate: min, maxDate: max, dateRange: range };
  }, [displayProjects]);

  const getDaysBetween = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const getPosition = (date: string) => {
    const dateObj = new Date(date);
    const daysFromStart = Math.ceil(
      (dateObj.getTime() - minDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    return (daysFromStart / dateRange.length) * 100;
  };

  const getWidth = (start: string, end: string) => {
    const days = getDaysBetween(start, end);
    return (days / dateRange.length) * 100;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-500";
      case "in_progress":
        return "bg-blue-500";
      case "on_hold":
        return "bg-yellow-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-400";
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-400";
      case "in_progress":
        return "bg-blue-400";
      case "blocked":
        return "bg-red-400";
      default:
        return "bg-gray-300";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
      <div className="overflow-x-auto">
        <div
          className="min-w-full"
          style={{ minWidth: `${dateRange.length * 20}px` }}
        >
          {/* Header with dates */}
          <div className="flex border-b-2 border-gray-300 dark:border-gray-600 mb-4">
            <div className="w-64 flex-shrink-0 p-2 font-semibold text-gray-900 dark:text-white border-r border-gray-300 dark:border-gray-600">
              Project / Task
            </div>
            <div className="flex-1 flex">
              {dateRange.map((date, index) => {
                const isMonthStart =
                  date.getDate() === 1 || (index === 0 && date.getDate() <= 7);
                return (
                  <div
                    key={index}
                    className={`flex-1 p-2 text-xs text-center border-r border-gray-200 dark:border-gray-700 ${
                      isMonthStart
                        ? "font-semibold text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-700"
                        : "text-gray-600 dark:text-gray-400"
                    }`}
                    style={{ minWidth: "20px" }}
                  >
                    {isMonthStart
                      ? date.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })
                      : date.getDate()}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Projects and Tasks */}
          <div className="space-y-4">
            {displayProjects.map((project) => (
              <div key={project.id} className="space-y-2">
                {/* Project Bar */}
                <div className="flex items-center">
                  <div className="w-64 flex-shrink-0 p-2 text-sm font-semibold text-gray-900 dark:text-white border-r border-gray-300 dark:border-gray-600">
                    {project.name}
                  </div>
                  <div className="flex-1 relative h-8 bg-gray-100 dark:bg-gray-700 rounded">
                    <div
                      className={`absolute top-0 left-0 h-full rounded ${getStatusColor(
                        project.status
                      )} flex items-center justify-center text-white text-xs font-medium`}
                      style={{
                        left: `${getPosition(project.startDate)}%`,
                        width: `${getWidth(
                          project.startDate,
                          project.endDate
                        )}%`,
                      }}
                    >
                      <span className="px-2 truncate">{project.progress}%</span>
                    </div>
                  </div>
                </div>

                {/* Task Bars */}
                {project.tasks.map((task) => {
                  const taskStartDate = project.startDate;
                  const taskEndDate = task.dueDate;
                  return (
                    <div key={task.id} className="flex items-center">
                      <div className="w-64 flex-shrink-0 p-2 pl-6 text-xs text-gray-700 dark:text-gray-300 border-r border-gray-300 dark:border-gray-600">
                        {task.title}
                      </div>
                      <div className="flex-1 relative h-6 bg-gray-50 dark:bg-gray-800 rounded">
                        <div
                          className={`absolute top-0 left-0 h-full rounded ${getTaskStatusColor(
                            task.status
                          )} flex items-center justify-center text-white text-xs`}
                          style={{
                            left: `${getPosition(taskStartDate)}%`,
                            width: `${Math.max(
                              getWidth(taskStartDate, taskEndDate),
                              2
                            )}%`,
                          }}
                          title={`${task.title} - ${task.status}`}
                        >
                          {getWidth(taskStartDate, taskEndDate) > 5 && (
                            <span className="px-1 truncate text-[10px]">
                              {task.status}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap gap-4 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Completed</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-blue-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">
              In Progress
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-yellow-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">On Hold</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-400 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Planning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded"></div>
            <span className="text-gray-600 dark:text-gray-400">Cancelled</span>
          </div>
        </div>
      </div>
    </div>
  );
};
