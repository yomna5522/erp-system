import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { User } from "../types";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  changePassword: (
    oldPassword: string,
    newPassword: string
  ) => Promise<boolean>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users - In real app, this would come from backend
const mockUsers: User[] = [
  {
    id: "1",
    name: "Admin User",
    email: "admin@erp.com",
    password: "admin123", // In real app, this would be hashed
    role: "admin",
    phone: "+1-555-0001",
    department: "IT",
    position: "System Administrator",
    status: "active",
    createdAt: "2024-01-01",
    updatedAt: "2024-01-01",
  },
  {
    id: "2",
    name: "Manager User",
    email: "manager@erp.com",
    password: "manager123",
    role: "manager",
    phone: "+1-555-0002",
    department: "Sales",
    position: "Sales Manager",
    status: "active",
    createdAt: "2024-01-02",
    updatedAt: "2024-01-02",
  },
  {
    id: "3",
    name: "Employee User",
    email: "employee@erp.com",
    password: "employee123",
    role: "employee",
    phone: "+1-555-0003",
    department: "HR",
    position: "HR Assistant",
    status: "active",
    createdAt: "2024-01-03",
    updatedAt: "2024-01-03",
  },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem("erp_user");
    if (storedUser) {
      try {
        return JSON.parse(storedUser);
      } catch {
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("erp_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("erp_user");
    }
  }, [user]);

  const login = useCallback(
    async (email: string, password: string): Promise<boolean> => {
      // Simulate API call
      return new Promise((resolve) => {
        setTimeout(() => {
          const foundUser = mockUsers.find(
            (u) => u.email === email && u.password === password
          );

          if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            const userWithLogin = {
              ...userWithoutPassword,
              lastLogin: new Date().toISOString(),
            };
            setUser(userWithLogin as User);
            resolve(true);
          } else {
            resolve(false);
          }
        }, 500);
      });
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("erp_user");
  }, []);

  const updateUser = useCallback(
    (userData: Partial<User>) => {
      if (user) {
        const updatedUser = {
          ...user,
          ...userData,
          updatedAt: new Date().toISOString(),
        };
        setUser(updatedUser);
      }
    },
    [user]
  );

  const changePassword = useCallback(
    async (oldPassword: string, newPassword: string): Promise<boolean> => {
      if (!user) return false;

      // In real app, verify old password with backend
      const foundUser = mockUsers.find((u) => u.id === user.id);
      if (foundUser && foundUser.password === oldPassword) {
        // In real app, this would be an API call
        updateUser({ password: newPassword } as Partial<User>);
        return true;
      }
      return false;
    },
    [user, updateUser]
  );

  const value = {
    user,
    login,
    logout,
    updateUser,
    changePassword,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
