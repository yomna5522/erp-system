import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  FolderKanban,
  Calendar,
  CheckSquare,
  GitBranch,
  BarChart3,
  Users,
  DollarSign,
  Clock,
  Target,
} from "lucide-react";
import {
  mockProjects,
  mockMeetings,
  mockWorkflows,
} from "../../utils/mockData";
import type { Project, Task, Meeting, Workflow } from "../../types";
import { GanttChart } from "../../components/project/GanttChart";
import { KanbanBoard } from "../../components/project/KanbanBoard";
import { TodoList } from "../../components/project/TodoList";
import { WorkflowView } from "../../components/project/WorkflowView";
import { MeetingCalendar } from "../../components/project/MeetingCalendar";
import { TabSlider } from "../../components/common/TabSlider";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import { useNotifications } from "../../contexts/NotificationContext";
import { Select } from "../../components/common/Select";
import { Button } from "../../components/common/Button";
import { ProjectForm } from "./forms/ProjectForm";
import { MeetingForm } from "./forms/MeetingForm";
import { mockEmployees } from "../../utils/mockData";

type TabType =
  | "projects"
  | "gantt"
  | "workflow"
  | "todo"
  | "calendar"
  | "analytics";

export const ProjectManagement = () => {
  const { success } = useNotifications();
  const [activeTab, setActiveTab] = useState<TabType>("projects");
  const [projects, setProjects] = useState<Project[]>(mockProjects);
  const [meetings, setMeetings] = useState<Meeting[]>(mockMeetings);
  const [workflows, setWorkflows] = useState<Workflow[]>(mockWorkflows);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isProjectFormOpen, setIsProjectFormOpen] = useState(false);
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"kanban" | "list">("kanban");
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: string;
    id: string;
    name: string;
  }>({
    isOpen: false,
    type: "",
    id: "",
    name: "",
  });

  const tabs = [
    { id: "projects" as TabType, label: "Projects", icon: FolderKanban },
    { id: "gantt" as TabType, label: "Gantt Chart", icon: BarChart3 },
    { id: "workflow" as TabType, label: "Workflow", icon: GitBranch },
    { id: "todo" as TabType, label: "To-Do List", icon: CheckSquare },
    { id: "calendar" as TabType, label: "Calendar", icon: Calendar },
    { id: "analytics" as TabType, label: "Analytics", icon: BarChart3 },
  ];

  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const allTasks = projects.flatMap((p) => p.tasks);
  const projectMeetings = selectedProject
    ? meetings.filter((m) => m.projectId === selectedProject.id)
    : meetings;
  const projectWorkflows = selectedProject
    ? workflows.filter((w) => w.projectId === selectedProject.id)
    : workflows;

  const getStats = () => {
    const totalProjects = projects.length;
    const activeProjects = projects.filter(
      (p) => p.status === "in_progress"
    ).length;
    const completedProjects = projects.filter(
      (p) => p.status === "completed"
    ).length;
    const totalTasks = allTasks.length;
    const completedTasks = allTasks.filter(
      (t) => t.status === "completed"
    ).length;
    const totalBudget = projects.reduce((sum, p) => sum + (p.budget || 0), 0);
    const totalCost = projects.reduce((sum, p) => sum + (p.actualCost || 0), 0);
    const upcomingMeetings = meetings.filter(
      (m) => new Date(m.startDate) >= new Date() && m.status === "scheduled"
    ).length;

    return {
      totalProjects,
      activeProjects,
      completedProjects,
      totalTasks,
      completedTasks,
      totalBudget,
      totalCost,
      upcomingMeetings,
    };
  };

  const stats = getStats();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "in_progress":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "on_hold":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "high":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      case "medium":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      default:
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
    }
  };

  const handleDelete = (id: string, type: string, name: string) => {
    setConfirmModal({ isOpen: true, type, id, name });
  };

  const handleConfirmDelete = () => {
    const { type, id } = confirmModal;
    if (type === "project") {
      setProjects(projects.filter((p) => p.id !== id));
      if (selectedProject?.id === id) {
        setSelectedProject(null);
      }
      success("Project Deleted", "Project has been deleted successfully.");
    } else if (type === "meeting") {
      setMeetings(meetings.filter((m) => m.id !== id));
      success("Meeting Deleted", "Meeting has been deleted successfully.");
    } else if (type === "workflow") {
      setWorkflows(workflows.filter((w) => w.id !== id));
      success("Workflow Deleted", "Workflow has been deleted successfully.");
    }
    setConfirmModal({ isOpen: false, type: "", id: "", name: "" });
  };

  const handleTaskUpdate = (taskId: string, updates: Partial<Task>) => {
    setProjects(
      projects.map((project) => ({
        ...project,
        tasks: project.tasks.map((task) =>
          task.id === taskId ? { ...task, ...updates } : task
        ),
      }))
    );
    success("Task Updated", "Task has been updated successfully.");
  };

  const handleTaskAdd = (taskData: Omit<Task, "id">) => {
    const projectId =
      taskData.projectId || selectedProject?.id || projects[0]?.id;
    if (!projectId) {
      success("Error", "Please select a project first.");
      return;
    }

    // Set assigneeId if assignee is selected
    const assignee = mockEmployees.find((e) => e.name === taskData.assignee);
    const assigneeId = assignee?.id || "";

    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      projectId,
      assigneeId,
    };

    setProjects(
      projects.map((project) =>
        project.id === projectId
          ? { ...project, tasks: [...project.tasks, newTask] }
          : project
      )
    );
    success("Task Added", "Task has been added successfully.");
  };

  const handleTaskDelete = (taskId: string) => {
    setProjects(
      projects.map((project) => ({
        ...project,
        tasks: project.tasks.filter((task) => task.id !== taskId),
      }))
    );
    success("Task Deleted", "Task has been deleted successfully.");
  };

  const handleSaveProject = (
    projectData: Omit<Project, "id" | "tasks" | "milestones">
  ) => {
    if (selectedProject) {
      setProjects(
        projects.map((p) =>
          p.id === selectedProject.id
            ? {
                ...selectedProject,
                ...projectData,
                tasks: selectedProject.tasks,
                milestones: selectedProject.milestones,
              }
            : p
        )
      );
      success("Project Updated", "Project has been updated successfully.");
    } else {
      const newProject: Project = {
        ...projectData,
        id: `project-${Date.now()}`,
        tasks: [],
        milestones: [],
      };
      setProjects([...projects, newProject]);
      success("Project Created", "Project has been created successfully.");
    }
    setSelectedProject(null);
    setIsProjectFormOpen(false);
  };

  const handleSaveMeeting = (
    meetingData: Omit<Meeting, "id" | "createdAt" | "updatedAt" | "createdBy">
  ) => {
    if (selectedMeeting) {
      setMeetings(
        meetings.map((m) =>
          m.id === selectedMeeting.id
            ? {
                ...selectedMeeting,
                ...meetingData,
                updatedAt: new Date().toISOString(),
              }
            : m
        )
      );
      success("Meeting Updated", "Meeting has been updated successfully.");
    } else {
      const newMeeting: Meeting = {
        ...meetingData,
        id: `meeting-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        createdBy: "admin",
      };
      setMeetings([...meetings, newMeeting]);
      success("Meeting Created", "Meeting has been created successfully.");
    }
    setSelectedMeeting(null);
    setIsMeetingFormOpen(false);
  };

  return (
    <div className="space-y-6 mt-6">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">Project Management</h1>
            <p className="text-primary-100 mt-1">
              Manage projects, tasks, workflows, meetings, and deadlines
            </p>
          </div>
          <div className="flex items-center gap-3">
            {activeTab === "projects" && (
              <Button
                onClick={() => {
                  setSelectedProject(null);
                  setIsProjectFormOpen(true);
                }}
                variant="outline"
                className="bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 border-primary-600 dark:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20"
              >
                <Plus size={20} />
                New Project
              </Button>
            )}
            {activeTab === "calendar" && (
              <Button
                onClick={() => {
                  setSelectedMeeting(null);
                  setIsMeetingFormOpen(true);
                }}
                variant="outline"
                className="bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 border-primary-600 dark:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20"
              >
                <Plus size={20} />
                New Meeting
              </Button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mt-6">
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <FolderKanban size={20} className="text-primary-200" />
              <span className="text-sm text-primary-100">Total Projects</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalProjects}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={20} className="text-primary-200" />
              <span className="text-sm text-primary-100">Active</span>
            </div>
            <p className="text-2xl font-bold">{stats.activeProjects}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <Target size={20} className="text-primary-200" />
              <span className="text-sm text-primary-100">Completed</span>
            </div>
            <p className="text-2xl font-bold">{stats.completedProjects}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <CheckSquare size={20} className="text-primary-200" />
              <span className="text-sm text-primary-100">Total Tasks</span>
            </div>
            <p className="text-2xl font-bold">{stats.totalTasks}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <CheckSquare size={20} className="text-primary-200" />
              <span className="text-sm text-primary-100">Done Tasks</span>
            </div>
            <p className="text-2xl font-bold">{stats.completedTasks}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign size={20} className="text-primary-200" />
              <span className="text-sm text-primary-100">Budget</span>
            </div>
            <p className="text-2xl font-bold">
              ${(stats.totalBudget / 1000).toFixed(0)}k
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign size={20} className="text-primary-200" />
              <span className="text-sm text-primary-100">Spent</span>
            </div>
            <p className="text-2xl font-bold">
              ${(stats.totalCost / 1000).toFixed(0)}k
            </p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2">
              <Calendar size={20} className="text-primary-200" />
              <span className="text-sm text-primary-100">Meetings</span>
            </div>
            <p className="text-2xl font-bold">{stats.upcomingMeetings}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <TabSlider>
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-primary-500 text-primary-600 dark:text-primary-400"
                      : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </TabSlider>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Projects Tab */}
          {activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                    size={20}
                  />
                  <input
                    type="text"
                    placeholder="Search projects..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                  />
                </div>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="text-center py-12">
                  <FolderKanban
                    className="mx-auto text-gray-400 mb-4"
                    size={48}
                  />
                  <p className="text-gray-600 dark:text-gray-400">
                    No projects found
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className={`border rounded-lg p-4 cursor-pointer transition-all hover:shadow-lg ${
                        selectedProject?.id === project.id
                          ? "border-primary-500 bg-primary-50 dark:bg-primary-900/20 shadow-md"
                          : "border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex-1">
                          {project.name}
                        </h3>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedProject(project);
                              setIsProjectFormOpen(true);
                            }}
                            className="text-primary-600 hover:text-primary-900 dark:text-primary-400 p-1 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded"
                            title="Edit"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDelete(project.id, "project", project.name);
                            }}
                            className="text-red-600 hover:text-red-900 dark:text-red-400 p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                            project.status
                          )}`}
                        >
                          {project.status.replace("_", " ")}
                        </span>
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(
                            project.priority
                          )}`}
                        >
                          {project.priority}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                        <div
                          className="bg-primary-600 h-2 rounded-full transition-all"
                          style={{ width: `${project.progress}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                        <span>{project.progress}% Complete</span>
                        <span>
                          {new Date(project.startDate).toLocaleDateString()} -{" "}
                          {new Date(project.endDate).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 dark:text-gray-400">
                        <div className="flex items-center gap-1">
                          <Users size={14} />
                          <span>{project.team.length} members</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <CheckSquare size={14} />
                          <span>{project.tasks.length} tasks</span>
                        </div>
                        {project.budget && (
                          <div className="flex items-center gap-1">
                            <DollarSign size={14} />
                            <span>${project.budget.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Gantt Chart Tab */}
          {activeTab === "gantt" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Gantt Chart
                </h2>
                {projects.length > 0 && (
                  <Select
                    value={selectedProject?.id || "all"}
                    onChange={(e) => {
                      if (e.target.value === "all") {
                        setSelectedProject(null);
                      } else {
                        setSelectedProject(
                          projects.find((p) => p.id === e.target.value) || null
                        );
                      }
                    }}
                    options={[
                      { value: "all", label: "All Projects" },
                      ...projects.map((p) => ({
                        value: p.id,
                        label: p.name,
                      })),
                    ]}
                    className="w-64"
                  />
                )}
              </div>
              {projects.length > 0 ? (
                <GanttChart
                  projects={projects}
                  selectedProject={selectedProject}
                />
              ) : (
                <div className="text-center py-12">
                  <BarChart3 className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600 dark:text-gray-400">
                    No projects available for Gantt chart
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Workflow Tab */}
          {activeTab === "workflow" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Workflows
                </h2>
                {projects.length > 0 && (
                  <Select
                    value={selectedProject?.id || "all"}
                    onChange={(e) => {
                      if (e.target.value === "all") {
                        setSelectedProject(null);
                      } else {
                        setSelectedProject(
                          projects.find((p) => p.id === e.target.value) || null
                        );
                      }
                    }}
                    options={[
                      { value: "all", label: "All Projects" },
                      ...projects.map((p) => ({
                        value: p.id,
                        label: p.name,
                      })),
                    ]}
                    className="w-64"
                  />
                )}
              </div>
              {projectWorkflows.length > 0 ? (
                <div className="space-y-6">
                  {projectWorkflows.map((workflow) => (
                    <div key={workflow.id} className="relative">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {workflow.projectName}
                        </h3>
                        <button
                          onClick={() =>
                            handleDelete(workflow.id, "workflow", workflow.name)
                          }
                          className="text-red-600 hover:text-red-900 dark:text-red-400 p-1 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                          title="Delete"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <WorkflowView workflow={workflow} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <GitBranch className="mx-auto text-gray-400 mb-4" size={48} />
                  <p className="text-gray-600 dark:text-gray-400">
                    No workflows found
                  </p>
                </div>
              )}
            </div>
          )}

          {/* To-Do List Tab */}
          {activeTab === "todo" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  To-Do List
                </h2>
                <div className="flex items-center gap-3">
                  {projects.length > 0 && (
                    <Select
                      value={selectedProject?.id || "all"}
                      onChange={(e) => {
                        if (e.target.value === "all") {
                          setSelectedProject(null);
                        } else {
                          setSelectedProject(
                            projects.find((p) => p.id === e.target.value) ||
                              null
                          );
                        }
                      }}
                      options={[
                        { value: "all", label: "All Projects" },
                        ...projects.map((p) => ({
                          value: p.id,
                          label: p.name,
                        })),
                      ]}
                      className="w-64"
                    />
                  )}
                  <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("kanban")}
                      className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                        viewMode === "kanban"
                          ? "bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 shadow-sm"
                          : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                      }`}
                    >
                      Kanban
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`px-3 py-1.5 text-sm font-medium rounded transition-colors ${
                        viewMode === "list"
                          ? "bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 shadow-sm"
                          : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                      }`}
                    >
                      List
                    </button>
                  </div>
                </div>
              </div>
              {allTasks.length > 0 ||
              (selectedProject && selectedProject.tasks.length > 0) ? (
                viewMode === "kanban" ? (
                  <KanbanBoard
                    tasks={selectedProject ? selectedProject.tasks : allTasks}
                    onTaskUpdate={handleTaskUpdate}
                    onTaskAdd={handleTaskAdd}
                    onTaskDelete={handleTaskDelete}
                    projectId={selectedProject?.id}
                    employees={mockEmployees}
                  />
                ) : (
                  <TodoList
                    tasks={selectedProject ? selectedProject.tasks : allTasks}
                    onTaskUpdate={handleTaskUpdate}
                  />
                )
              ) : (
                <div className="text-center py-12">
                  <CheckSquare
                    className="mx-auto text-gray-400 mb-4"
                    size={48}
                  />
                  <p className="text-gray-600 dark:text-gray-400">
                    No tasks found
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Calendar Tab */}
          {activeTab === "calendar" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Meeting Calendar
                </h2>
                {projects.length > 0 && (
                  <Select
                    value={selectedProject?.id || "all"}
                    onChange={(e) => {
                      if (e.target.value === "all") {
                        setSelectedProject(null);
                      } else {
                        setSelectedProject(
                          projects.find((p) => p.id === e.target.value) || null
                        );
                      }
                    }}
                    options={[
                      { value: "all", label: "All Projects" },
                      ...projects.map((p) => ({
                        value: p.id,
                        label: p.name,
                      })),
                    ]}
                    className="w-64"
                  />
                )}
              </div>
              <MeetingCalendar
                meetings={projectMeetings}
                onMeetingClick={(meeting) => {
                  setSelectedMeeting(meeting);
                  setIsMeetingFormOpen(true);
                }}
              />
            </div>
          )}

          {/* Analytics Tab */}
          {activeTab === "analytics" && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Project Analytics
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Project Status Distribution
                  </h3>
                  <div className="space-y-3">
                    {[
                      { status: "in_progress", count: stats.activeProjects },
                      { status: "completed", count: stats.completedProjects },
                      {
                        status: "on_hold",
                        count: projects.filter((p) => p.status === "on_hold")
                          .length,
                      },
                      {
                        status: "planning",
                        count: projects.filter((p) => p.status === "planning")
                          .length,
                      },
                    ].map((item) => (
                      <div
                        key={item.status}
                        className="flex items-center justify-between"
                      >
                        <span className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                          {item.status.replace("_", " ")}
                        </span>
                        <span className="text-lg font-semibold text-gray-900 dark:text-white">
                          {item.count}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Task Completion
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Completed
                      </span>
                      <span className="text-lg font-semibold text-green-600 dark:text-green-400">
                        {stats.completedTasks}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        In Progress
                      </span>
                      <span className="text-lg font-semibold text-blue-600 dark:text-blue-400">
                        {
                          allTasks.filter((t) => t.status === "in_progress")
                            .length
                        }
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        To Do
                      </span>
                      <span className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                        {allTasks.filter((t) => t.status === "todo").length}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-4">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{
                          width: `${
                            stats.totalTasks > 0
                              ? (stats.completedTasks / stats.totalTasks) * 100
                              : 0
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Budget Overview
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Total Budget
                      </span>
                      <span className="text-lg font-semibold text-gray-900 dark:text-white">
                        ${stats.totalBudget.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Total Spent
                      </span>
                      <span className="text-lg font-semibold text-orange-600 dark:text-orange-400">
                        ${stats.totalCost.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        Remaining
                      </span>
                      <span
                        className={`text-lg font-semibold ${
                          stats.totalBudget - stats.totalCost >= 0
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }`}
                      >
                        $
                        {(stats.totalBudget - stats.totalCost).toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-4">
                      <div
                        className={`h-2 rounded-full ${
                          stats.totalBudget > 0 &&
                          stats.totalCost / stats.totalBudget > 0.8
                            ? "bg-red-600"
                            : "bg-orange-600"
                        }`}
                        style={{
                          width: `${
                            stats.totalBudget > 0
                              ? Math.min(
                                  (stats.totalCost / stats.totalBudget) * 100,
                                  100
                                )
                              : 0
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Project Form */}
      <ProjectForm
        isOpen={isProjectFormOpen}
        onClose={() => {
          setIsProjectFormOpen(false);
          setSelectedProject(null);
        }}
        project={selectedProject}
        onSave={handleSaveProject}
        employees={mockEmployees}
      />

      {/* Meeting Form */}
      <MeetingForm
        isOpen={isMeetingFormOpen}
        onClose={() => {
          setIsMeetingFormOpen(false);
          setSelectedMeeting(null);
        }}
        meeting={selectedMeeting}
        onSave={handleSaveMeeting}
        projects={projects}
        employees={mockEmployees}
      />

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() =>
          setConfirmModal({ isOpen: false, type: "", id: "", name: "" })
        }
        onConfirm={handleConfirmDelete}
        title="Confirm Delete"
        message={`Are you sure you want to delete ${confirmModal.name}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};
