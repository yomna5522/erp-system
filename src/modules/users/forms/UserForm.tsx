import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Input } from "../../../components/common/Input";
import { Select } from "../../../components/common/Select";
import { Button } from "../../../components/common/Button";
import type { User } from "../../../types";
import { useNotifications } from "../../../contexts/NotificationContext";
import { User as UserIcon, Mail, Phone, Building2, Shield, Lock } from "lucide-react";
import { mockRoles } from "../../../utils/mockData";

interface UserFormProps {
  user?: User | null;
  onSave: (user: Omit<User, "id" | "createdAt" | "updatedAt" | "lastLogin">) => void;
  onClose: () => void;
}

export const UserForm = ({ user, onSave, onClose }: UserFormProps) => {
  const { success, error } = useNotifications();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<Omit<User, "id" | "createdAt" | "updatedAt" | "lastLogin">>({
    defaultValues: user || {
      name: "",
      email: "",
      password: "",
      role: "",
      status: "active",
      phone: "",
      department: "",
      position: "",
      avatar: "",
    },
  });

  useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
        password: "",
        role: user.role,
        status: user.status,
        phone: user.phone || "",
        department: user.department || "",
        position: user.position || "",
        avatar: user.avatar || "",
      });
    } else {
      reset({
        name: "",
        email: "",
        password: "",
        role: "",
        status: "active",
        phone: "",
        department: "",
        position: "",
        avatar: "",
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: Omit<User, "id" | "createdAt" | "updatedAt" | "lastLogin">) => {
    try {
      if (!user && !data.password) {
        error("Validation Error", "Password is required for new users.");
        return;
      }
      
      await new Promise((resolve) => setTimeout(resolve, 500));
      onSave(data);
      success("User Saved", user ? "User updated successfully." : "User created successfully.");
      onClose();
    } catch (err) {
      error("Save Failed", "Failed to save user. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          User Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Full Name *
            </label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                {...register("name", { required: "Name is required" })}
                error={errors.name?.message}
                placeholder="John Doe"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="email"
                {...register("email", { required: "Email is required" })}
                error={errors.email?.message}
                placeholder="user@example.com"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              {user ? "New Password (leave blank to keep current)" : "Password *"}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="password"
                {...register("password", { required: !user ? "Password is required" : false, minLength: user ? undefined : 6 })}
                error={errors.password?.message}
                placeholder={user ? "Enter new password" : "Enter password (min 6 characters)"}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Role *
            </label>
            <div className="relative">
              <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Select
                {...register("role", { required: "Role is required" })}
                error={errors.role?.message}
                options={[
                  { value: "", label: "Select Role" },
                  ...mockRoles.map((role) => ({
                    value: role.name,
                    label: role.name,
                  })),
                ]}
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Status *
            </label>
            <Select
              {...register("status", { required: "Status is required" })}
              error={errors.status?.message}
              options={[
                { value: "active", label: "Active" },
                { value: "inactive", label: "Inactive" },
                { value: "suspended", label: "Suspended" },
              ]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Phone
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="tel"
                {...register("phone")}
                placeholder="+1-555-0000"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Department
            </label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input
                type="text"
                {...register("department")}
                placeholder="IT"
                className="pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Position
            </label>
            <Input
              type="text"
              {...register("position")}
              placeholder="System Administrator"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200 dark:border-gray-700 sticky bottom-0 bg-gray-50 dark:bg-gray-900/50 -mx-6 -mb-6 px-6 py-4">
        <Button type="button" variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={isSubmitting}>
          {user ? "Update User" : "Create User"}
        </Button>
      </div>
    </form>
  );
};

