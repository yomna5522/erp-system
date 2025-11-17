import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useAuth } from "./AuthContext";
import type { Permission } from "../types";

interface PermissionContextType {
  hasPermission: (module: string, action: string) => boolean;
  hasAnyPermission: (
    permissions: Array<{ module: string; action: string }>
  ) => boolean;
  canView: (module: string) => boolean;
  canCreate: (module: string) => boolean;
  canEdit: (module: string) => boolean;
  canDelete: (module: string) => boolean;
  canApprove: (module: string) => boolean;
  userRole: string | null;
}

const PermissionContext = createContext<PermissionContextType | undefined>(
  undefined
);

// Define all permissions in the system
export const PERMISSIONS: Record<string, Permission> = {
  // Dashboard
  "dashboard.view": {
    id: "1",
    name: "View Dashboard",
    module: "dashboard",
    action: "view",
    description: "View dashboard",
  },

  // HR Module
  "hr.view": {
    id: "2",
    name: "View HR",
    module: "hr",
    action: "view",
    description: "View HR module",
  },
  "hr.create": {
    id: "3",
    name: "Create Employee",
    module: "hr",
    action: "create",
    description: "Create new employee",
  },
  "hr.edit": {
    id: "4",
    name: "Edit Employee",
    module: "hr",
    action: "edit",
    description: "Edit employee",
  },
  "hr.delete": {
    id: "5",
    name: "Delete Employee",
    module: "hr",
    action: "delete",
    description: "Delete employee",
  },

  // Inventory Module
  "inventory.view": {
    id: "6",
    name: "View Inventory",
    module: "inventory",
    action: "view",
    description: "View inventory",
  },
  "inventory.create": {
    id: "7",
    name: "Create Product",
    module: "inventory",
    action: "create",
    description: "Create new product",
  },
  "inventory.edit": {
    id: "8",
    name: "Edit Product",
    module: "inventory",
    action: "edit",
    description: "Edit product",
  },
  "inventory.delete": {
    id: "9",
    name: "Delete Product",
    module: "inventory",
    action: "delete",
    description: "Delete product",
  },

  // Sales Module
  "sales.view": {
    id: "10",
    name: "View Sales",
    module: "sales",
    action: "view",
    description: "View sales",
  },
  "sales.create": {
    id: "11",
    name: "Create Invoice",
    module: "sales",
    action: "create",
    description: "Create new invoice",
  },
  "sales.edit": {
    id: "12",
    name: "Edit Invoice",
    module: "sales",
    action: "edit",
    description: "Edit invoice",
  },
  "sales.delete": {
    id: "13",
    name: "Delete Invoice",
    module: "sales",
    action: "delete",
    description: "Delete invoice",
  },
  "sales.approve": {
    id: "14",
    name: "Approve Invoice",
    module: "sales",
    action: "approve",
    description: "Approve invoice",
  },

  // Purchasing Module
  "purchasing.view": {
    id: "15",
    name: "View Purchasing",
    module: "purchasing",
    action: "view",
    description: "View purchasing",
  },
  "purchasing.create": {
    id: "16",
    name: "Create Purchase Order",
    module: "purchasing",
    action: "create",
    description: "Create purchase order",
  },
  "purchasing.edit": {
    id: "17",
    name: "Edit Purchase Order",
    module: "purchasing",
    action: "edit",
    description: "Edit purchase order",
  },
  "purchasing.delete": {
    id: "18",
    name: "Delete Purchase Order",
    module: "purchasing",
    action: "delete",
    description: "Delete purchase order",
  },
  "purchasing.approve": {
    id: "19",
    name: "Approve Purchase Order",
    module: "purchasing",
    action: "approve",
    description: "Approve purchase order",
  },

  // Accounting Module
  "accounting.view": {
    id: "20",
    name: "View Accounting",
    module: "accounting",
    action: "view",
    description: "View accounting",
  },
  "accounting.create": {
    id: "21",
    name: "Create Expense",
    module: "accounting",
    action: "create",
    description: "Create expense",
  },
  "accounting.edit": {
    id: "22",
    name: "Edit Expense",
    module: "accounting",
    action: "edit",
    description: "Edit expense",
  },
  "accounting.delete": {
    id: "23",
    name: "Delete Expense",
    module: "accounting",
    action: "delete",
    description: "Delete expense",
  },
  "accounting.approve": {
    id: "24",
    name: "Approve Expense",
    module: "accounting",
    action: "approve",
    description: "Approve expense",
  },

  // Projects Module
  "projects.view": {
    id: "25",
    name: "View Projects",
    module: "projects",
    action: "view",
    description: "View projects",
  },
  "projects.create": {
    id: "26",
    name: "Create Project",
    module: "projects",
    action: "create",
    description: "Create new project",
  },
  "projects.edit": {
    id: "27",
    name: "Edit Project",
    module: "projects",
    action: "edit",
    description: "Edit project",
  },
  "projects.delete": {
    id: "28",
    name: "Delete Project",
    module: "projects",
    action: "delete",
    description: "Delete project",
  },

  // CRM Module
  "crm.view": {
    id: "29",
    name: "View CRM",
    module: "crm",
    action: "view",
    description: "View CRM",
  },
  "crm.create": {
    id: "30",
    name: "Create Lead",
    module: "crm",
    action: "create",
    description: "Create new lead",
  },
  "crm.edit": {
    id: "31",
    name: "Edit Lead",
    module: "crm",
    action: "edit",
    description: "Edit lead",
  },
  "crm.delete": {
    id: "32",
    name: "Delete Lead",
    module: "crm",
    action: "delete",
    description: "Delete lead",
  },

  // Users Module
  "users.view": {
    id: "33",
    name: "View Users",
    module: "users",
    action: "view",
    description: "View users",
  },
  "users.create": {
    id: "34",
    name: "Create User",
    module: "users",
    action: "create",
    description: "Create new user",
  },
  "users.edit": {
    id: "35",
    name: "Edit User",
    module: "users",
    action: "edit",
    description: "Edit user",
  },
  "users.delete": {
    id: "36",
    name: "Delete User",
    module: "users",
    action: "delete",
    description: "Delete user",
  },
  "users.manage_roles": {
    id: "37",
    name: "Manage Roles",
    module: "users",
    action: "manage_roles",
    description: "Manage user roles",
  },

  // Settings Module
  "settings.view": {
    id: "38",
    name: "View Settings",
    module: "settings",
    action: "view",
    description: "View settings",
  },
  "settings.edit": {
    id: "39",
    name: "Edit Settings",
    module: "settings",
    action: "edit",
    description: "Edit settings",
  },
};

// Define role permissions
const ROLE_PERMISSIONS: Record<string, string[]> = {
  admin: [
    // Admin has all permissions
    ...Object.values(PERMISSIONS).map((p) => p.id),
  ],
  manager: [
    "1",
    "2",
    "3",
    "4",
    "5", // Dashboard, HR full access
    "6",
    "7",
    "8",
    "9", // Inventory full access
    "10",
    "11",
    "12",
    "13",
    "14", // Sales full access
    "15",
    "16",
    "17",
    "18",
    "19", // Purchasing full access
    "20",
    "21",
    "22",
    "23",
    "24", // Accounting full access
    "25",
    "26",
    "27",
    "28", // Projects full access
    "29",
    "30",
    "31",
    "32", // CRM full access
    "33",
    "34",
    "35", // Users view, create, edit (no delete)
    "38",
    "39", // Settings view and edit
  ],
  employee: [
    "1", // Dashboard view
    "2", // HR view
    "6", // Inventory view
    "10", // Sales view
    "15", // Purchasing view
    "20", // Accounting view
    "25", // Projects view
    "29", // CRM view
    "38", // Settings view
  ],
};

export const PermissionProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();

  const userPermissions = useMemo(() => {
    if (!user) return [];
    return ROLE_PERMISSIONS[user.role] || [];
  }, [user]);

  const hasPermission = (module: string, action: string): boolean => {
    if (!user) return false;
    if (user.role === "admin") return true; // Admin has all permissions

    const permissionKey = `${module}.${action}`;
    const permission = PERMISSIONS[permissionKey];
    if (!permission) return false;

    return userPermissions.includes(permission.id);
  };

  const hasAnyPermission = (
    permissions: Array<{ module: string; action: string }>
  ): boolean => {
    return permissions.some((p) => hasPermission(p.module, p.action));
  };

  const canView = (module: string) => hasPermission(module, "view");
  const canCreate = (module: string) => hasPermission(module, "create");
  const canEdit = (module: string) => hasPermission(module, "edit");
  const canDelete = (module: string) => hasPermission(module, "delete");
  const canApprove = (module: string) => hasPermission(module, "approve");

  const value = {
    hasPermission,
    hasAnyPermission,
    canView,
    canCreate,
    canEdit,
    canDelete,
    canApprove,
    userRole: user?.role || null,
  };

  return (
    <PermissionContext.Provider value={value}>
      {children}
    </PermissionContext.Provider>
  );
};

export const usePermission = () => {
  const context = useContext(PermissionContext);
  if (!context) {
    throw new Error("usePermission must be used within PermissionProvider");
  }
  return context;
};
