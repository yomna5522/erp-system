import { useState, type ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { useLanguage } from "../../contexts/LanguageContext";

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isRTL } = useLanguage();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar isOpen={sidebarOpen} onToggle={toggleSidebar} />
      <Navbar onMenuToggle={toggleSidebar} />
      <main
        className="pt-16 lg:pl-64 p-4 lg:p-6 custom-scrollbar overflow-y-auto max-h-screen"
        dir={isRTL ? "rtl" : "ltr"}
      >
        {children}
      </main>
    </div>
  );
};
