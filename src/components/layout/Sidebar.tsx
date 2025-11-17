import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Package,
  FileText,
  ShoppingCart,
  DollarSign,
  FolderKanban,
  UserCircle,
  Settings,
  X,
} from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  const { t } = useLanguage();

  const menuItems = [
    {
      path: "/",
      label: t("nav.dashboard"),
      icon: LayoutDashboard,
      key: "dashboard",
    },
    { path: "/hr", label: t("nav.hr"), icon: Users, key: "hr" },
    {
      path: "/inventory",
      label: t("nav.inventory"),
      icon: Package,
      key: "inventory",
    },
    { path: "/sales", label: t("nav.sales"), icon: FileText, key: "sales" },
    {
      path: "/purchasing",
      label: t("nav.purchasing"),
      icon: ShoppingCart,
      key: "purchasing",
    },
    {
      path: "/accounting",
      label: t("nav.accounting"),
      icon: DollarSign,
      key: "accounting",
    },
    {
      path: "/projects",
      label: t("nav.projects"),
      icon: FolderKanban,
      key: "projects",
    },
    { path: "/crm", label: t("nav.crm"), icon: UserCircle, key: "crm" },
    { path: "/users", label: t("nav.users"), icon: Users, key: "users" },
    {
      path: "/settings",
      label: t("nav.settings"),
      icon: Settings,
      key: "settings",
    },
  ];
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        dir="ltr"
        className={`fixed top-0 left-0 h-full w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-xl font-bold text-primary-600 dark:text-primary-400">
            ERP System
          </h1>
          <button
            onClick={onToggle}
            className="lg:hidden text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.key}
                to={item.path}
                onClick={() => {
                  if (window.innerWidth < 1024) {
                    onToggle();
                  }
                }}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? "bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300"
                      : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`
                }
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>
    </>
  );
};
