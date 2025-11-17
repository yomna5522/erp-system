import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  Users,
  Shield,
  Lock,
  UserPlus,
} from "lucide-react";
import { mockRoles } from "../../utils/mockData";
import type { Role } from "../../types";
import { usePermission } from "../../contexts/PermissionContext";
import { useNotifications } from "../../contexts/NotificationContext";
import { RoleManagement } from "../../components/roles/RoleManagement";
import { Button } from "../../components/common/Button";
import { TabSlider } from "../../components/common/TabSlider";

type TabType = "users" | "roles" | "permissions" | "auth";

export const UserManagement = () => {
  const { canCreate, canView } = usePermission();
  const { success } = useNotifications();
  const [activeTab, setActiveTab] = useState<TabType>("users");
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = [
    { id: "users" as TabType, label: "Users", icon: Users },
    { id: "roles" as TabType, label: "Roles", icon: Shield },
    { id: "permissions" as TabType, label: "Permissions", icon: Lock },
    { id: "auth" as TabType, label: "Authentication", icon: UserPlus },
  ];

  const mockUsers = [
    {
      id: "1",
      name: "Admin User",
      email: "admin@example.com",
      role: "Admin",
      status: "active",
    },
    {
      id: "2",
      name: "Manager User",
      email: "manager@example.com",
      role: "Manager",
      status: "active",
    },
    {
      id: "3",
      name: "Employee User",
      email: "employee@example.com",
      role: "Employee",
      status: "active",
    },
    {
      id: "4",
      name: "Accountant User",
      email: "accountant@example.com",
      role: "Accountant",
      status: "inactive",
    },
  ];

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRoles = roles.filter((role) =>
    role.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (id: string, type: "user" | "role") => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      if (type === "role") {
        setRoles(roles.filter((r) => r.id !== id));
      }
    }
  };

  return (
    <div className="space-y-6 mt-6">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">User Management</h1>
            <p className="text-primary-100 mt-1">
              Manage users, roles, permissions, and authentication
            </p>
          </div>
          {activeTab === "users" && canCreate("users") && (
            <Button
              variant="secondary"
              className="bg-white text-primary-600 hover:bg-primary-50"
              onClick={() => {
                // TODO: Open user form modal
                success("Info", "User form will be implemented soon");
              }}
            >
              <Plus size={20} />
              Add User
            </Button>
          )}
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
        {activeTab === "users" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Email
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      Role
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
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">
                          {user.name}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {user.email}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900 dark:text-white">
                          {user.role}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            user.status === "active"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button className="text-primary-600 hover:text-primary-900 dark:text-primary-400">
                            <Edit size={18} />
                          </button>
                          <button className="text-red-600 hover:text-red-900 dark:text-red-400">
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

        {activeTab === "roles" && canView("users") && (
          <div className="p-6">
            <RoleManagement roles={roles} onUpdateRoles={setRoles} />
          </div>
        )}

        {activeTab === "permissions" && (
          <div className="p-6">
            <div className="space-y-4">
              {filteredRoles.map((role) => (
                <div
                  key={role.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {role.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <button className="text-primary-600 hover:text-primary-900 dark:text-primary-400">
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(role.id, "role")}
                        className="text-red-600 hover:text-red-900 dark:text-red-400"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {role.permissions.map((perm, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded"
                      >
                        {perm}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "permissions" && (
          <div className="p-6">
            <div className="text-center py-12">
              <Lock className="mx-auto text-gray-400 mb-4" size={48} />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Permissions Management
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Permission management feature coming soon
              </p>
            </div>
          </div>
        )}

        {activeTab === "auth" && (
          <div className="p-6">
            <div className="max-w-md mx-auto">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Login / Sign Up
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter your password"
                  />
                </div>
                <button className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                  Login
                </button>
                <p className="text-center text-sm text-gray-600 dark:text-gray-400">
                  Don't have an account?{" "}
                  <a href="#" className="text-primary-600 hover:underline">
                    Sign up
                  </a>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
