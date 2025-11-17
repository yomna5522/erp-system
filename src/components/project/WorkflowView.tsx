import { CheckCircle, Circle, Clock, AlertCircle, ArrowRight } from "lucide-react";
import type { Workflow } from "../../types";

interface WorkflowViewProps {
  workflow: Workflow;
}

export const WorkflowView = ({ workflow }: WorkflowViewProps) => {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <CheckCircle
            size={24}
            className="text-green-600 dark:text-green-400"
          />
        );
      case "in_progress":
        return (
          <Clock size={24} className="text-blue-600 dark:text-blue-400" />
        );
      case "blocked":
        return (
          <AlertCircle size={24} className="text-red-600 dark:text-red-400" />
        );
      default:
        return <Circle size={24} className="text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 border-green-500 text-green-800 dark:bg-green-900/30 dark:border-green-400 dark:text-green-400";
      case "in_progress":
        return "bg-blue-100 border-blue-500 text-blue-800 dark:bg-blue-900/30 dark:border-blue-400 dark:text-blue-400";
      case "blocked":
        return "bg-red-100 border-red-500 text-red-800 dark:bg-red-900/30 dark:border-red-400 dark:text-red-400";
      default:
        return "bg-gray-100 border-gray-300 text-gray-800 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {workflow.name}
        </h2>
        {workflow.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {workflow.description}
          </p>
        )}
        <div className="flex items-center gap-4 mt-4">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              workflow.status === "active"
                ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                : workflow.status === "completed"
                ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
            }`}
          >
            {workflow.status.charAt(0).toUpperCase() + workflow.status.slice(1)}
          </span>
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Current Stage: {workflow.stages.find((s) => s.id === workflow.currentStage)?.name || "N/A"}
          </span>
        </div>
      </div>

      <div className="relative">
        {/* Workflow Stages */}
        <div className="space-y-4">
          {workflow.stages
            .sort((a, b) => a.order - b.order)
            .map((stage, index) => {
              const isCurrent = stage.id === workflow.currentStage;
              const isCompleted = stage.status === "completed";
              const isInProgress = stage.status === "in_progress";
              const isBlocked = stage.status === "blocked";

              return (
                <div key={stage.id} className="relative">
                  {/* Connection Line */}
                  {index < workflow.stages.length - 1 && (
                    <div className="absolute left-6 top-12 w-0.5 h-8 bg-gray-300 dark:bg-gray-600"></div>
                  )}

                  <div
                    className={`border-2 rounded-lg p-4 ${
                      isCurrent
                        ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-md"
                        : getStatusColor(stage.status)
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 mt-1">
                        {getStatusIcon(stage.status)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                              {stage.order}. {stage.name}
                            </h3>
                            {stage.description && (
                              <p className="text-sm text-gray-600 dark:text-gray-400">
                                {stage.description}
                              </p>
                            )}
                          </div>
                          {isCurrent && (
                            <span className="px-2 py-1 text-xs font-medium bg-primary-600 text-white rounded">
                              Current
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 dark:text-gray-400 mt-3">
                          {stage.assignedTo && (
                            <div className="flex items-center gap-1">
                              <span className="font-medium">Assigned to:</span>
                              <span>{stage.assignedTo}</span>
                            </div>
                          )}
                          {stage.dueDate && (
                            <div className="flex items-center gap-1">
                              <span className="font-medium">Due:</span>
                              <span>
                                {new Date(stage.dueDate).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                          {stage.completedAt && (
                            <div className="flex items-center gap-1">
                              <span className="font-medium">Completed:</span>
                              <span>
                                {new Date(stage.completedAt).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                          {stage.tasks && stage.tasks.length > 0 && (
                            <div className="flex items-center gap-1">
                              <span className="font-medium">Tasks:</span>
                              <span>{stage.tasks.length}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
};

