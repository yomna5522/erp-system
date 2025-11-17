import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Users,
  Calendar,
  DollarSign,
  Briefcase,
  Building,
  Mail,
  Clock,
} from "lucide-react";
import {
  mockEmployees,
  mockDepartments,
  mockRoles,
  mockHRRoles,
  mockAttendance,
  mockPayroll,
} from "../../utils/mockData";
import type {
  Employee,
  Department,
  Role,
  HRRole,
  Attendance,
  Payroll,
} from "../../types";
import { EmployeeForm } from "./forms/EmployeeForm";
import { AttendanceForm } from "./forms/AttendanceForm";
import { PayrollForm } from "./forms/PayrollForm";
import { HRRoleForm } from "./forms/HRRoleForm";
import { DepartmentForm } from "./forms/DepartmentForm";
import { useNotifications } from "../../contexts/NotificationContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { Button } from "../../components/common/Button";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import { TabSlider } from "../../components/common/TabSlider";

type TabType = "employees" | "departments" | "roles" | "attendance" | "payroll";

export const HRManagement = () => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>("employees");
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
  const [departments, setDepartments] = useState<Department[]>(mockDepartments);
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [hrRoles, setHrRoles] = useState<HRRole[]>(mockHRRoles);
  const [attendance, setAttendance] = useState<Attendance[]>(mockAttendance);
  const [payroll, setPayroll] = useState<Payroll[]>(mockPayroll);
  const [searchQuery, setSearchQuery] = useState("");
  const [isEmployeeFormOpen, setIsEmployeeFormOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [isAttendanceFormOpen, setIsAttendanceFormOpen] = useState(false);
  const [selectedAttendance, setSelectedAttendance] =
    useState<Attendance | null>(null);
  const [isPayrollFormOpen, setIsPayrollFormOpen] = useState(false);
  const [selectedPayroll, setSelectedPayroll] = useState<Payroll | null>(null);
  const [isHRRoleFormOpen, setIsHRRoleFormOpen] = useState(false);
  const [selectedHRRole, setSelectedHRRole] = useState<HRRole | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type:
      | "employee"
      | "department"
      | "role"
      | "hrRole"
      | "attendance"
      | "payroll";
    id: string;
    name: string;
  }>({
    isOpen: false,
    type: "employee",
    id: "",
    name: "",
  });
  const [isDeptFormOpen, setIsDeptFormOpen] = useState(false);
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  const tabs = [
    {
      id: "employees" as TabType,
      label: t("hr.employees"),
      icon: Users,
      count: employees.length,
    },
    {
      id: "departments" as TabType,
      label: t("hr.departments"),
      icon: Building,
      count: departments.length,
    },
    {
      id: "roles" as TabType,
      label: t("hr.roles"),
      icon: Briefcase,
      count: hrRoles.length,
    },
    {
      id: "attendance" as TabType,
      label: t("hr.attendance"),
      icon: Calendar,
      count: attendance.length,
    },
    {
      id: "payroll" as TabType,
      label: t("hr.payroll"),
      icon: DollarSign,
      count: payroll.length,
    },
  ];

  const handleDelete = (
    id: string,
    type:
      | "employee"
      | "department"
      | "role"
      | "hrRole"
      | "attendance"
      | "payroll",
    name: string
  ) => {
    setConfirmModal({ isOpen: true, type, id, name });
  };

  const confirmDelete = () => {
    const { type, id, name } = confirmModal;
    try {
      if (type === "employee") {
        setEmployees(employees.filter((e) => e.id !== id));
        success(
          t("hr.employeeDeleted"),
          t("hr.employeeRemoved").replace("{name}", name)
        );
      } else if (type === "department") {
        setDepartments(departments.filter((d) => d.id !== id));
        success("Department Deleted", `${name} department has been removed.`);
      } else if (type === "role") {
        setRoles(roles.filter((r) => r.id !== id));
        success("Role Deleted", `${name} role has been removed.`);
      } else if (type === "hrRole") {
        setHrRoles(hrRoles.filter((r) => r.id !== id));
        success(
          t("hr.hrRoleUpdated"),
          t("hr.hrRoleUpdatedMessage").replace("{name}", name)
        );
      } else if (type === "attendance") {
        setAttendance(attendance.filter((a) => a.id !== id));
        success("Attendance Deleted", `Attendance record has been removed.`);
      } else if (type === "payroll") {
        setPayroll(payroll.filter((p) => p.id !== id));
        success("Payroll Deleted", `Payroll record has been removed.`);
      }
    } catch (err) {
      error(t("hr.deleteFailed"), t("hr.deleteFailedMessage"));
    }
    setConfirmModal({ isOpen: false, type: "employee", id: "", name: "" });
  };

  const handleSaveEmployee = (employeeData: Omit<Employee, "id">) => {
    if (selectedEmployee) {
      // Update existing
      setEmployees(
        employees.map((e) =>
          e.id === selectedEmployee.id
            ? { ...selectedEmployee, ...employeeData }
            : e
        )
      );
      success(
        t("hr.employeeUpdated"),
        t("hr.employeeUpdatedMessage").replace("{name}", employeeData.name)
      );
    } else {
      // Add new
      const newEmployee: Employee = {
        ...employeeData,
        id: Math.random().toString(36).substring(7),
      };
      setEmployees([...employees, newEmployee]);
      success(
        t("hr.employeeCreated"),
        t("hr.employeeCreatedMessage").replace("{name}", employeeData.name)
      );
    }
    setSelectedEmployee(null);
    setIsEmployeeFormOpen(false);
  };

  const handleEditEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsEmployeeFormOpen(true);
  };

  const handleAddEmployee = () => {
    setSelectedEmployee(null);
    setIsEmployeeFormOpen(true);
  };

  const handleSaveAttendance = (attendanceData: Omit<Attendance, "id">) => {
    if (selectedAttendance) {
      setAttendance(
        attendance.map((a) =>
          a.id === selectedAttendance.id
            ? { ...selectedAttendance, ...attendanceData }
            : a
        )
      );
      success(t("hr.attendanceUpdated"), t("hr.attendanceUpdatedMessage"));
    } else {
      const newAttendance: Attendance = {
        id: Date.now().toString(),
        ...attendanceData,
      };
      setAttendance([...attendance, newAttendance]);
      success(t("hr.attendanceRecorded"), t("hr.attendanceRecordedMessage"));
    }
    setIsAttendanceFormOpen(false);
    setSelectedAttendance(null);
  };

  const handleSavePayroll = (payrollData: Omit<Payroll, "id">) => {
    if (selectedPayroll) {
      setPayroll(
        payroll.map((p) =>
          p.id === selectedPayroll.id
            ? { ...selectedPayroll, ...payrollData }
            : p
        )
      );
      success(t("hr.payrollUpdated"), t("hr.payrollUpdatedMessage"));
    } else {
      const newPayroll: Payroll = {
        id: Date.now().toString(),
        ...payrollData,
      };
      setPayroll([...payroll, newPayroll]);
      success(t("hr.payrollCreated"), t("hr.payrollCreatedMessage"));
    }
    setIsPayrollFormOpen(false);
    setSelectedPayroll(null);
  };

  const handleSaveHRRole = (
    roleData: Omit<HRRole, "id" | "employeeCount" | "createdAt" | "updatedAt">
  ) => {
    if (selectedHRRole) {
      setHrRoles(
        hrRoles.map((r) =>
          r.id === selectedHRRole.id
            ? {
                ...selectedHRRole,
                ...roleData,
                updatedAt: new Date().toISOString(),
              }
            : r
        )
      );
      success(t("hr.hrRoleUpdated"), t("hr.hrRoleUpdatedMessage"));
    } else {
      const newHRRole: HRRole = {
        id: Date.now().toString(),
        ...roleData,
        employeeCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setHrRoles([...hrRoles, newHRRole]);
      success(t("hr.hrRoleCreated"), t("hr.hrRoleCreatedMessage"));
    }
    setIsHRRoleFormOpen(false);
    setSelectedHRRole(null);
  };

  const handleEditAttendance = (att: Attendance) => {
    setSelectedAttendance(att);
    setIsAttendanceFormOpen(true);
  };

  const handleEditPayroll = (pay: Payroll) => {
    setSelectedPayroll(pay);
    setIsPayrollFormOpen(true);
  };

  const handleEditHRRole = (role: HRRole) => {
    setSelectedHRRole(role);
    setIsHRRoleFormOpen(true);
  };

  const handleSaveDepartment = (departmentData: Omit<Department, "id">) => {
    if (selectedDept) {
      setDepartments(
        departments.map((d) =>
          d.id === selectedDept.id ? { ...selectedDept, ...departmentData } : d
        )
      );
      success(
        t("hr.departmentUpdated"),
        t("hr.departmentUpdatedMessage").replace("{name}", departmentData.name)
      );
    } else {
      const newDepartment: Department = {
        id: Date.now().toString(),
        ...departmentData,
      };
      setDepartments([...departments, newDepartment]);
      success(
        t("hr.departmentCreated"),
        t("hr.departmentCreatedMessage").replace("{name}", departmentData.name)
      );
    }
    setIsDeptFormOpen(false);
    setSelectedDept(null);
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const uniqueDepartments = Array.from(
    new Set(employees.map((e) => e.department))
  );

  const filteredAttendance = attendance.filter(
    (att) =>
      att.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      att.date.includes(searchQuery) ||
      att.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredPayroll = payroll.filter(
    (pay) =>
      pay.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pay.payPeriod.includes(searchQuery) ||
      pay.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredHRRoles = hrRoles.filter(
    (role) =>
      role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      role.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStats = () => {
    const activeEmployees = employees.filter(
      (e) => e.status === "active"
    ).length;
    const totalSalary = employees.reduce((sum, e) => sum + e.salary, 0);
    const avgSalary = employees.length > 0 ? totalSalary / employees.length : 0;
    return { activeEmployees, totalSalary, avgSalary };
  };

  const stats = getStats();

  return (
    <div className="space-y-6 mt-6 animate-in fade-in duration-300">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">{t("hr.title")}</h1>
            <p className="text-primary-100 mt-1">{t("hr.subtitle")}</p>
          </div>
          <Button
            onClick={handleAddEmployee}
            variant="secondary"
            className="bg-white text-primary-600 hover:bg-primary-50"
          >
            <Plus size={20} />
            {t("hr.addEmployee")}
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">
                  {t("hr.totalEmployees")}
                </p>
                <p className="text-2xl font-bold mt-1">{employees.length}</p>
              </div>
              <Users className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">
                  {t("hr.activeEmployees")}
                </p>
                <p className="text-2xl font-bold mt-1">
                  {stats.activeEmployees}
                </p>
              </div>
              <Users className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">
                  {t("hr.averageSalary")}
                </p>
                <p className="text-2xl font-bold mt-1">
                  ${Math.round(stats.avgSalary).toLocaleString()}
                </p>
              </div>
              <DollarSign className="text-primary-200" size={32} />
            </div>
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
                  {tab.count !== undefined && (
                    <span className="ml-1 px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </TabSlider>
        </div>

        {/* Content */}
        {activeTab === "employees" && (
          <div className="p-6">
            {/* Search and Filter */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("hr.searchEmployees")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button variant="outline">
                <Filter size={18} />
                {t("common.filter")}
              </Button>
            </div>

            {/* Employees Grid */}
            {filteredEmployees.length === 0 ? (
              <div className="text-center py-12">
                <Users className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  {t("hr.noEmployees")}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredEmployees.map((employee) => (
                  <div
                    key={employee.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800 group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg">
                          {employee.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                            {employee.name}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {employee.position}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditEmployee(employee)}
                          className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                          title={t("hr.editEmployee")}
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() =>
                            handleDelete(employee.id, "employee", employee.name)
                          }
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          title={t("hr.deleteEmployee")}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Mail size={14} />
                        <span className="truncate">{employee.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Building size={14} />
                        <span>{employee.department}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <DollarSign size={14} />
                        <span>${employee.salary.toLocaleString()}/year</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Clock size={14} />
                        <span>
                          {t("hr.hired")}:{" "}
                          {new Date(employee.hireDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          employee.status === "active"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                        }`}
                      >
                        {employee.status}
                      </span>
                      <button className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 font-medium">
                        {t("hr.viewDetails")}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "departments" && (
          <div className="p-6">
            <div className="flex justify-end mb-4">
              <Button
                onClick={() => {
                  setIsDeptFormOpen(true);
                  setSelectedDept(null);
                }}
              >
                <Plus size={18} />
                {t("hr.addDepartment")}
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {departments.map((dept) => (
                <div
                  key={dept.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center">
                        <Building
                          className="text-primary-600 dark:text-primary-400"
                          size={20}
                        />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {dept.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedDept(dept);
                          setIsDeptFormOpen(true);
                        }}
                        className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() =>
                          handleDelete(dept.id, "department", dept.name)
                        }
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Users size={14} />
                      <span>Manager: {dept.manager}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Users size={14} />
                      <span>{dept.employeeCount} employees</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "roles" && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("hr.searchRoles")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedHRRole(null);
                  setIsHRRoleFormOpen(true);
                }}
              >
                <Plus size={18} />
                {t("hr.createNewRole")}
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredHRRoles.map((role) => (
                <div
                  key={role.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800"
                >
                  <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
                          <Briefcase
                            className="text-purple-600 dark:text-purple-400"
                            size={20}
                          />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {role.name}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {role.code} • {role.department}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditHRRole(role)}
                          className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() =>
                            handleDelete(role.id, "hrRole", role.name)
                          }
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <DollarSign size={14} />
                        <span>
                          Base Salary: ${role.baseSalary.toLocaleString()}
                        </span>
                      </div>
                      {role.description && (
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {role.description}
                        </p>
                      )}
                      {role.responsibilities &&
                        role.responsibilities.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                              Responsibilities:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {role.responsibilities
                                .slice(0, 3)
                                .map((resp, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
                                  >
                                    {resp}
                                  </span>
                                ))}
                              {role.responsibilities.length > 3 && (
                                <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                                  +{role.responsibilities.length - 3} more
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      {role.skills && role.skills.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">
                            Skills:
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {role.skills.slice(0, 3).map((skill, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-1 text-xs bg-primary-100 dark:bg-primary-900/20 text-primary-800 dark:text-primary-200 rounded"
                              >
                                {skill}
                              </span>
                            ))}
                            {role.skills.length > 3 && (
                              <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
                                +{role.skills.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Users size={14} />
                        <span>{role.employeeCount} employees</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "attendance" && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("hr.searchAttendance")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedAttendance(null);
                  setIsAttendanceFormOpen(true);
                }}
              >
                <Plus size={18} />
                {t("hr.recordAttendance")}
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Employee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Check In
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Check Out
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Hours
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Overtime
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredAttendance.map((att) => (
                    <tr
                      key={att.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {att.employeeName}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">
                          {new Date(att.date).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">
                          {att.checkIn || "-"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">
                          {att.checkOut || "-"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">
                          {att.totalHours.toFixed(2)}h
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">
                          {att.overtimeHours > 0
                            ? `${att.overtimeHours.toFixed(2)}h`
                            : "-"}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            att.status === "present"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : att.status === "absent"
                              ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                              : att.status === "late"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              : att.status === "leave"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                              : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {att.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditAttendance(att)}
                            className="text-primary-600 hover:text-primary-900 dark:text-primary-400"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                att.id,
                                "attendance",
                                att.employeeName
                              )
                            }
                            className="text-red-600 hover:text-red-900 dark:text-red-400"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "payroll" && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("hr.searchPayroll")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedPayroll(null);
                  setIsPayrollFormOpen(true);
                }}
              >
                <Plus size={18} />
                {t("hr.createPayroll")}
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Employee
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Pay Period
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Gross Pay
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Deductions
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Net Pay
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredPayroll.map((pay) => (
                    <tr
                      key={pay.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {pay.employeeName}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {pay.position}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">
                          {pay.payPeriod}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(pay.payDate).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          $
                          {pay.grossPay.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">
                          $
                          {(
                            pay.tax +
                            pay.socialSecurity +
                            pay.healthInsurance +
                            pay.retirement +
                            pay.deductions
                          ).toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-green-600 dark:text-green-400">
                          $
                          {pay.netPay.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            pay.status === "paid"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : pay.status === "approved"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                              : pay.status === "pending"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {pay.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditPayroll(pay)}
                            className="text-primary-600 hover:text-primary-900 dark:text-primary-400"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(pay.id, "payroll", pay.employeeName)
                            }
                            className="text-red-600 hover:text-red-900 dark:text-red-400"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Employee Form Modal */}
      <EmployeeForm
        isOpen={isEmployeeFormOpen}
        onClose={() => {
          setIsEmployeeFormOpen(false);
          setSelectedEmployee(null);
        }}
        employee={selectedEmployee}
        onSave={handleSaveEmployee}
        departments={uniqueDepartments}
      />

      {/* Attendance Form Modal */}
      <AttendanceForm
        isOpen={isAttendanceFormOpen}
        onClose={() => {
          setIsAttendanceFormOpen(false);
          setSelectedAttendance(null);
        }}
        attendance={selectedAttendance}
        onSave={handleSaveAttendance}
        employees={employees.map((e) => ({ id: e.id, name: e.name }))}
      />

      {/* Payroll Form Modal */}
      <PayrollForm
        isOpen={isPayrollFormOpen}
        onClose={() => {
          setIsPayrollFormOpen(false);
          setSelectedPayroll(null);
        }}
        payroll={selectedPayroll}
        onSave={handleSavePayroll}
        employees={employees.map((e) => ({
          id: e.id,
          name: e.name,
          email: e.email,
          department: e.department,
          position: e.position,
          salary: e.salary,
        }))}
      />

      {/* HR Role Form Modal */}
      <HRRoleForm
        isOpen={isHRRoleFormOpen}
        onClose={() => {
          setIsHRRoleFormOpen(false);
          setSelectedHRRole(null);
        }}
        role={selectedHRRole}
        onSave={handleSaveHRRole}
        departments={uniqueDepartments}
      />

      {/* Department Form Modal */}
      <DepartmentForm
        isOpen={isDeptFormOpen}
        onClose={() => {
          setIsDeptFormOpen(false);
          setSelectedDept(null);
        }}
        department={selectedDept}
        onSave={handleSaveDepartment}
        managers={employees.map((e) => ({ id: e.id, name: e.name }))}
      />

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() =>
          setConfirmModal({ isOpen: false, type: "employee", id: "", name: "" })
        }
        onConfirm={confirmDelete}
        title={t("common.confirm")}
        message={`${t("hr.confirmDelete").replace(
          "{name}",
          confirmModal.name
        )} ${t("hr.confirmDeleteMessage")}`}
        confirmText={t("common.delete")}
        cancelText={t("common.cancel")}
        variant="danger"
      />
    </div>
  );
};
