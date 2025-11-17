import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Users, DollarSign, Package, FileText } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";

const revenueData = [
  { name: "Jan", revenue: 45000, expenses: 28000 },
  { name: "Feb", revenue: 52000, expenses: 30000 },
  { name: "Mar", revenue: 48000, expenses: 32000 },
  { name: "Apr", revenue: 61000, expenses: 35000 },
  { name: "May", revenue: 55000, expenses: 33000 },
  { name: "Jun", revenue: 67000, expenses: 38000 },
];

const salesData = [
  { name: "Q1", sales: 145000 },
  { name: "Q2", sales: 183000 },
  { name: "Q3", sales: 165000 },
  { name: "Q4", sales: 210000 },
];

const categoryData = [
  { name: "Electronics", value: 35 },
  { name: "Accessories", value: 25 },
  { name: "Software", value: 20 },
  { name: "Services", value: 20 },
];

const COLORS = ["#0ea5e9", "#3b82f6", "#8b5cf6", "#ec4899"];

export const Dashboard = () => {
  const { t } = useLanguage();

  const recentActivities = [
    {
      id: 1,
      type: "invoice",
      message: t("dashboard.newInvoiceCreated").replace(
        "{invoice}",
        "INV-2024-005"
      ),
      time: `2 ${t("dashboard.hoursAgo")}`,
    },
    {
      id: 2,
      type: "order",
      message: t("dashboard.purchaseOrderReceived").replace(
        "{order}",
        "PO-2024-004"
      ),
      time: `5 ${t("dashboard.hoursAgo")}`,
    },
    {
      id: 3,
      type: "employee",
      message: t("dashboard.newEmployeeAdded").replace(
        "{name}",
        "Sarah Connor"
      ),
      time: `1 ${t("dashboard.daysAgo")}`,
    },
    {
      id: 4,
      type: "product",
      message: t("dashboard.productStockAlert").replace(
        "{product}",
        'Monitor 27"'
      ),
      time: `2 ${t("dashboard.daysAgo")}`,
    },
    {
      id: 5,
      type: "customer",
      message: t("dashboard.newCustomerRegistered").replace(
        "{name}",
        "Tech Corp"
      ),
      time: `3 ${t("dashboard.daysAgo")}`,
    },
  ];

  return (
    <div className="space-y-6 mt-6">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <div>
          <h1 className="text-3xl font-bold">{t("dashboard.title")}</h1>
          <p className="text-primary-100 mt-1">{t("dashboard.welcomeBack")}</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("dashboard.totalRevenue")}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                $245,000
              </p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                <TrendingUp size={14} />
                +12.5% {t("dashboard.fromLastMonth")}
              </p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <DollarSign
                className="text-blue-600 dark:text-blue-400"
                size={24}
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("dashboard.totalEmployees")}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                156
              </p>
              <p className="text-sm text-green-600 dark:text-green-400 mt-1 flex items-center gap-1">
                <TrendingUp size={14} />
                +5 {t("dashboard.newThisMonth")}
              </p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
              <Users className="text-green-600 dark:text-green-400" size={24} />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("dashboard.totalProducts")}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                1,245
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                12 {t("dashboard.lowStockAlerts")}
              </p>
            </div>
            <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <Package
                className="text-purple-600 dark:text-purple-400"
                size={24}
              />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {t("dashboard.pendingInvoices")}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                24
              </p>
              <p className="text-sm text-orange-600 dark:text-orange-400 mt-1">
                $45,000 {t("dashboard.pending")}
              </p>
            </div>
            <div className="p-3 bg-orange-100 dark:bg-orange-900 rounded-lg">
              <FileText
                className="text-orange-600 dark:text-orange-400"
                size={24}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue vs Expenses */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {t("dashboard.revenueVsExpenses")}
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#0ea5e9"
                strokeWidth={2}
                name={t("dashboard.revenue")}
              />
              <Line
                type="monotone"
                dataKey="expenses"
                stroke="#ef4444"
                strokeWidth={2}
                name={t("dashboard.expenses")}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Sales by Quarter */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {t("dashboard.salesByQuarter")}
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sales" fill="#0ea5e9" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Distribution and Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {t("dashboard.salesByCategory")}
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(props: any) =>
                  `${props.name} ${((props.percent || 0) * 100).toFixed(0)}%`
                }
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activities */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            {t("dashboard.recentActivity")}
          </h2>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-3 pb-4 border-b border-gray-200 dark:border-gray-700 last:border-0"
              >
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2"></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900 dark:text-white">
                    {activity.message}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
