import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  UserCircle,
  Phone,
  Mail,
  Calendar,
  TrendingUp,
  Building,
  DollarSign,
} from "lucide-react";
import { mockLeads, mockCustomers } from "../../utils/mockData";
import type { Lead, Customer } from "../../types";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useNotifications } from "../../contexts/NotificationContext";
import { Button } from "../../components/common/Button";
import { TabSlider } from "../../components/common/TabSlider";

type TabType = "leads" | "customers" | "followups" | "analytics";

export const CRM = () => {
  const { success, error } = useNotifications();
  const [activeTab, setActiveTab] = useState<TabType>("leads");
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = [
    { id: "leads" as TabType, label: "Leads", icon: UserCircle },
    { id: "customers" as TabType, label: "Customers", icon: UserCircle },
    { id: "followups" as TabType, label: "Follow-ups", icon: Calendar },
    { id: "analytics" as TabType, label: "Analytics", icon: TrendingUp },
  ];

  const leadConversionData = [
    { month: "Jan", leads: 45, converted: 12 },
    { month: "Feb", leads: 52, converted: 15 },
    { month: "Mar", leads: 48, converted: 14 },
    { month: "Apr", leads: 61, converted: 18 },
    { month: "May", leads: 55, converted: 16 },
    { month: "Jun", leads: 67, converted: 20 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "converted":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "qualified":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "contacted":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200";
      case "new":
        return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200";
      default:
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
    }
  };

  const filteredLeads = leads.filter(
    (lead) =>
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCustomers = customers.filter(
    (cust) =>
      cust.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cust.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDelete = (
    id: string,
    type: "lead" | "customer",
    name: string
  ) => {
    if (
      window.confirm(
        `Are you sure you want to delete ${name}? This action cannot be undone.`
      )
    ) {
      try {
        if (type === "lead") {
          setLeads(leads.filter((l) => l.id !== id));
          success("Lead Deleted", `${name} has been removed from the system.`);
        } else {
          setCustomers(customers.filter((c) => c.id !== id));
          success(
            "Customer Deleted",
            `${name} has been removed from the system.`
          );
        }
      } catch (err) {
        error("Delete Failed", "Failed to delete item. Please try again.");
      }
    }
  };

  const getStats = () => {
    const totalLeads = leads.length;
    const convertedLeads = leads.filter((l) => l.status === "converted").length;
    const totalValue = leads.reduce((sum, l) => sum + l.value, 0);
    return { totalLeads, convertedLeads, totalValue };
  };

  const stats = getStats();

  return (
    <div className="space-y-6 mt-6">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">CRM</h1>
            <p className="text-primary-100 mt-1">
              Manage leads, customers, follow-ups, and communication history
            </p>
          </div>
          <Button
            variant="secondary"
            className="bg-white text-primary-600 hover:bg-primary-50"
          >
            <Plus size={20} />
            {activeTab === "leads" ? "Add Lead" : "Add Customer"}
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Leads</p>
                <p className="text-2xl font-bold mt-1">{stats.totalLeads}</p>
              </div>
              <UserCircle className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Converted</p>
                <p className="text-2xl font-bold mt-1">
                  {stats.convertedLeads}
                </p>
              </div>
              <TrendingUp className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Value</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalValue.toLocaleString()}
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
                </button>
              );
            })}
          </TabSlider>
        </div>

        {/* Content */}
        {activeTab === "leads" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search leads..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="text-center py-12">
                <UserCircle className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No leads found
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center">
                          <UserCircle
                            className="text-primary-600 dark:text-primary-400"
                            size={20}
                          />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {lead.name}
                          </h3>
                          {lead.company && (
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {lead.company}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors">
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() =>
                            handleDelete(lead.id, "lead", lead.name)
                          }
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Mail size={14} />
                        <span>{lead.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Phone size={14} />
                        <span>{lead.phone}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusColor(
                          lead.status
                        )}`}
                      >
                        {lead.status}
                      </span>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign
                          size={14}
                          className="text-gray-500 dark:text-gray-400"
                        />
                        <span className="text-gray-900 dark:text-white font-medium">
                          ${lead.value.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <Calendar size={14} />
                        <span>{lead.createdAt}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "customers" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search customers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredCustomers.length === 0 ? (
              <div className="text-center py-12">
                <UserCircle className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No customers found
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredCustomers.map((customer) => (
                  <div
                    key={customer.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-all"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center">
                          <UserCircle
                            className="text-primary-600 dark:text-primary-400"
                            size={20}
                          />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {customer.name}
                          </h3>
                          {customer.company && (
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {customer.company}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors">
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() =>
                            handleDelete(customer.id, "customer", customer.name)
                          }
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                    <div className="space-y-2 mb-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Mail size={14} />
                        <span>{customer.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Phone size={14} />
                        <span>{customer.phone}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Building
                          size={14}
                          className="text-gray-500 dark:text-gray-400"
                        />
                        <span className="text-gray-900 dark:text-white font-medium">
                          {customer.totalOrders} orders
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign
                          size={14}
                          className="text-gray-500 dark:text-gray-400"
                        />
                        <span className="text-gray-900 dark:text-white font-medium">
                          ${customer.totalRevenue.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "followups" && (
          <div className="p-6">
            <div className="text-center py-12">
              <Calendar className="mx-auto text-gray-400 mb-4" size={48} />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Follow-ups
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Follow-up tracking feature coming soon
              </p>
            </div>
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Lead Conversion Analytics
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={leadConversionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="leads"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    name="Leads"
                  />
                  <Line
                    type="monotone"
                    dataKey="converted"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Converted"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
