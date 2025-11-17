import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import { AuthProvider } from "./contexts/AuthContext";
import { PermissionProvider } from "./contexts/PermissionContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { MainLayout } from "./components/layout/MainLayout";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";
import Login from "./components/auth/Login";
import { Dashboard } from "./modules/dashboard/Dashboard";
import { HRManagement } from "./modules/hr/HRManagement";
import { InventoryManagement } from "./modules/inventory/InventoryManagement";
import { SalesInvoices } from "./modules/sales/SalesInvoices";
import { Purchasing } from "./modules/purchasing/Purchasing";
import { AccountingFinance } from "./modules/accounting/AccountingFinance";
import { ProjectManagement } from "./modules/projects/ProjectManagement";
import { CRM } from "./modules/crm/CRM";
import { UserManagement } from "./modules/users/UserManagement";
import { Settings } from "./modules/settings/Settings";

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <NotificationProvider>
          <AuthProvider>
            <PermissionProvider>
              <Router>
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route
                    path="/*"
                    element={
                      <ProtectedRoute>
                        <MainLayout>
                          <Routes>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/hr" element={<HRManagement />} />
                            <Route
                              path="/inventory"
                              element={<InventoryManagement />}
                            />
                            <Route path="/sales" element={<SalesInvoices />} />
                            <Route
                              path="/purchasing"
                              element={<Purchasing />}
                            />
                            <Route
                              path="/accounting"
                              element={<AccountingFinance />}
                            />
                            <Route
                              path="/projects"
                              element={<ProjectManagement />}
                            />
                            <Route path="/crm" element={<CRM />} />
                            <Route path="/users" element={<UserManagement />} />
                            <Route path="/settings" element={<Settings />} />
                          </Routes>
                        </MainLayout>
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </Router>
            </PermissionProvider>
          </AuthProvider>
        </NotificationProvider>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;
