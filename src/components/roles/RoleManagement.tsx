import { useState } from "react";
import { useNotifications } from "../../contexts/NotificationContext";
import { PERMISSIONS } from "../../contexts/PermissionContext";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { Shield, Plus, Edit, Trash2, Save, X } from "lucide-react";
import type { Role } from "../../types";

interface RoleManagementProps {
  roles: Role[];
  onUpdateRoles: (roles: Role[]) => void;
}

export const RoleManagement = ({
  roles,
  onUpdateRoles,
}: RoleManagementProps) => {
  const { success, error } = useNotifications();
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [roleName, setRoleName] = useState("");
  const [roleDescription, setRoleDescription] = useState("");
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  // Group permissions by module
  const permissionsByModule = Object.values(PERMISSIONS).reduce((acc, perm) => {
    if (!acc[perm.module]) {
      acc[perm.module] = [];
    }
    acc[perm.module].push(perm);
    return acc;
  }, {} as Record<string, (typeof PERMISSIONS)[string][]>);

  const handleCreateRole = () => {
    if (!roleName.trim()) {
      error("Validation Error", "Role name is required.");
      return;
    }

    if (roles.some((r) => r.name.toLowerCase() === roleName.toLowerCase())) {
      error("Validation Error", "A role with this name already exists.");
      return;
    }

    const newRole: Role = {
      id: Date.now().toString(),
      name: roleName,
      description: roleDescription,
      permissions: selectedPermissions,
      isSystem: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onUpdateRoles([...roles, newRole]);
    success("Role Created", `${roleName} role has been created successfully.`);
    setIsCreating(false);
    setRoleName("");
    setRoleDescription("");
    setSelectedPermissions([]);
  };

  const handleEditRole = (role: Role) => {
    setEditingRole(role);
    setRoleName(role.name);
    setRoleDescription(role.description);
    setSelectedPermissions([...role.permissions]);
    setIsCreating(false);
  };

  const handleUpdateRole = () => {
    if (!editingRole) return;

    if (!roleName.trim()) {
      error("Validation Error", "Role name is required.");
      return;
    }

    const updatedRoles = roles.map((r) =>
      r.id === editingRole.id
        ? {
            ...r,
            name: roleName,
            description: roleDescription,
            permissions: selectedPermissions,
            updatedAt: new Date().toISOString(),
          }
        : r
    );

    onUpdateRoles(updatedRoles);
    success("Role Updated", `${roleName} role has been updated successfully.`);
    setEditingRole(null);
    setRoleName("");
    setRoleDescription("");
    setSelectedPermissions([]);
  };

  const handleDeleteRole = (role: Role) => {
    if (role.isSystem) {
      error("Cannot Delete", "System roles cannot be deleted.");
      return;
    }

    if (
      window.confirm(
        `Are you sure you want to delete the role "${role.name}"? This action cannot be undone.`
      )
    ) {
      const updatedRoles = roles.filter((r) => r.id !== role.id);
      onUpdateRoles(updatedRoles);
      success(
        "Role Deleted",
        `${role.name} role has been deleted successfully.`
      );
    }
  };

  const togglePermission = (permissionId: string) => {
    if (selectedPermissions.includes(permissionId)) {
      setSelectedPermissions(
        selectedPermissions.filter((id) => id !== permissionId)
      );
    } else {
      setSelectedPermissions([...selectedPermissions, permissionId]);
    }
  };

  const selectAllModulePermissions = (module: string) => {
    const modulePerms = permissionsByModule[module] || [];
    const modulePermIds = modulePerms.map((p) => p.id);
    const allSelected = modulePermIds.every((id) =>
      selectedPermissions.includes(id)
    );

    if (allSelected) {
      setSelectedPermissions(
        selectedPermissions.filter((id) => !modulePermIds.includes(id))
      );
    } else {
      const newPerms = [...new Set([...selectedPermissions, ...modulePermIds])];
      setSelectedPermissions(newPerms);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Role Management
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage roles and their permissions for the ERP system
          </p>
        </div>
        <Button
          onClick={() => {
            setIsCreating(true);
            setEditingRole(null);
            setRoleName("");
            setRoleDescription("");
            setSelectedPermissions([]);
          }}
          variant="primary"
        >
          <Plus size={20} />
          Create Role
        </Button>
      </div>

      {/* Create/Edit Form */}
      {(isCreating || editingRole) && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {isCreating ? "Create New Role" : "Edit Role"}
            </h3>
            <button
              onClick={() => {
                setIsCreating(false);
                setEditingRole(null);
                setRoleName("");
                setRoleDescription("");
                setSelectedPermissions([]);
              }}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X size={24} />
            </button>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Role Name *
              </label>
              <Input
                type="text"
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                placeholder="e.g., Sales Manager"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description
              </label>
              <Input
                type="text"
                value={roleDescription}
                onChange={(e) => setRoleDescription(e.target.value)}
                placeholder="Role description"
              />
            </div>
          </div>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white">
                Permissions
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {selectedPermissions.length} permission(s) selected
              </p>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded-lg p-4">
              {Object.entries(permissionsByModule).map(([module, perms]) => (
                <div
                  key={module}
                  className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h5 className="text-sm font-semibold text-gray-900 dark:text-white capitalize">
                      {module} Module
                    </h5>
                    <button
                      onClick={() => selectAllModulePermissions(module)}
                      className="text-xs text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      {perms.every((p) => selectedPermissions.includes(p.id))
                        ? "Deselect All"
                        : "Select All"}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {perms.map((perm) => (
                      <label
                        key={perm.id}
                        className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={selectedPermissions.includes(perm.id)}
                          onChange={() => togglePermission(perm.id)}
                          className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                        />
                        <div className="flex-1">
                          <p className="text-sm text-gray-900 dark:text-white">
                            {perm.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {perm.description}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => {
                setIsCreating(false);
                setEditingRole(null);
                setRoleName("");
                setRoleDescription("");
                setSelectedPermissions([]);
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={isCreating ? handleCreateRole : handleUpdateRole}
            >
              <Save size={18} />
              {isCreating ? "Create Role" : "Update Role"}
            </Button>
          </div>
        </div>
      )}

      {/* Roles List */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700">
        <div className="p-6">
          <div className="space-y-4">
            {roles.map((role) => (
              <div
                key={role.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center">
                      <Shield
                        className="text-primary-600 dark:text-primary-400"
                        size={20}
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {role.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {role.description || "No description"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {role.isSystem && (
                      <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        System Role
                      </span>
                    )}
                    <button
                      onClick={() => handleEditRole(role)}
                      className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                    >
                      <Edit size={18} />
                    </button>
                    {!role.isSystem && (
                      <button
                        onClick={() => handleDeleteRole(role)}
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                    {role.permissions.length} permission(s) assigned
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {role.permissions.slice(0, 5).map((permId) => {
                      const perm = Object.values(PERMISSIONS).find(
                        (p) => p.id === permId
                      );
                      return perm ? (
                        <span
                          key={permId}
                          className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
                        >
                          {perm.name}
                        </span>
                      ) : null;
                    })}
                    {role.permissions.length > 5 && (
                      <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300">
                        +{role.permissions.length - 5} more
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
