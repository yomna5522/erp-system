import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  DollarSign,
  TrendingUp,
  FileText,
  BarChart3,
  Calendar,
  Tag,
  Building2,
  BookOpen,
  CreditCard,
  Receipt,
  Wallet,
  PieChart as PieChartIcon,
  TrendingDown,
  Calculator,
} from "lucide-react";
import {
  mockExpenses,
  mockRevenues,
  mockChartOfAccounts,
  mockAccountsPayable,
  mockAccountsReceivable,
  mockBudgets,
  mockTaxRecords,
  mockJournalEntries,
  mockGeneralLedgerEntries,
  mockCustomers,
  mockVendors,
  mockDepartments,
  mockInvoices,
  mockProjects,
} from "../../utils/mockData";
import type {
  Expense,
  Revenue,
  ChartOfAccount,
  AccountsPayable,
  AccountsReceivable,
  Budget,
  TaxRecord,
  JournalEntry,
  GeneralLedgerEntry,
} from "../../types";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useNotifications } from "../../contexts/NotificationContext";
import { Button } from "../../components/common/Button";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import { Pagination } from "../../components/common/Pagination";
import { TabSlider } from "../../components/common/TabSlider";
import { ExpenseForm } from "./forms/ExpenseForm";
import { RevenueForm } from "./forms/RevenueForm";
import { JournalEntryForm } from "./forms/JournalEntryForm";

type TabType =
  | "expenses"
  | "revenue"
  | "chart"
  | "journal"
  | "ledger"
  | "payable"
  | "receivable"
  | "budget"
  | "tax"
  | "balance"
  | "profit";

export const AccountingFinance = () => {
  const { success, error } = useNotifications();
  const [activeTab, setActiveTab] = useState<TabType>("expenses");
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [revenues, setRevenues] = useState<Revenue[]>(mockRevenues);
  const [chartOfAccounts, setChartOfAccounts] =
    useState<ChartOfAccount[]>(mockChartOfAccounts);
  const [accountsPayable, setAccountsPayable] =
    useState<AccountsPayable[]>(mockAccountsPayable);
  const [accountsReceivable, setAccountsReceivable] = useState<
    AccountsReceivable[]
  >(mockAccountsReceivable);
  const [budgets, setBudgets] = useState<Budget[]>(mockBudgets);
  const [taxRecords, setTaxRecords] = useState<TaxRecord[]>(mockTaxRecords);
  const [journalEntries, setJournalEntries] =
    useState<JournalEntry[]>(mockJournalEntries);
  const [generalLedgerEntries, setGeneralLedgerEntries] = useState<
    GeneralLedgerEntry[]
  >(mockGeneralLedgerEntries);
  const [searchQuery, setSearchQuery] = useState("");
  const [isExpenseFormOpen, setIsExpenseFormOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [isRevenueFormOpen, setIsRevenueFormOpen] = useState(false);
  const [selectedRevenue, setSelectedRevenue] = useState<Revenue | null>(null);
  const [isJournalEntryFormOpen, setIsJournalEntryFormOpen] = useState(false);
  const [selectedJournalEntry, setSelectedJournalEntry] =
    useState<JournalEntry | null>(null);
  const [expensesPage, setExpensesPage] = useState(1);
  const [revenuesPage, setRevenuesPage] = useState(1);
  const [journalPage, setJournalPage] = useState(1);
  const [ledgerPage, setLedgerPage] = useState(1);
  const [payablePage, setPayablePage] = useState(1);
  const [receivablePage, setReceivablePage] = useState(1);
  const [budgetPage, setBudgetPage] = useState(1);
  const [taxPage, setTaxPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type: string;
    id: string;
    description: string;
  }>({
    isOpen: false,
    type: "",
    id: "",
    description: "",
  });

  const tabs = [
    { id: "expenses" as TabType, label: "Expenses", icon: DollarSign },
    { id: "revenue" as TabType, label: "Revenue", icon: TrendingUp },
    { id: "chart" as TabType, label: "Chart of Accounts", icon: BookOpen },
    { id: "journal" as TabType, label: "Journal Entries", icon: FileText },
    { id: "ledger" as TabType, label: "General Ledger", icon: BookOpen },
    { id: "payable" as TabType, label: "Accounts Payable", icon: CreditCard },
    {
      id: "receivable" as TabType,
      label: "Accounts Receivable",
      icon: Receipt,
    },
    { id: "budget" as TabType, label: "Budgets", icon: PieChartIcon },
    { id: "tax" as TabType, label: "Tax Management", icon: Calculator },
    { id: "balance" as TabType, label: "Balance Sheet", icon: FileText },
    { id: "profit" as TabType, label: "Profit & Loss", icon: BarChart3 },
  ];

  const expenseData = [
    { month: "Jan", expenses: 28000 },
    { month: "Feb", expenses: 30000 },
    { month: "Mar", expenses: 32000 },
    { month: "Apr", expenses: 35000 },
    { month: "May", expenses: 33000 },
    { month: "Jun", expenses: 38000 },
  ];

  const categoryData = [
    { name: "Office Supplies", value: 15 },
    { name: "Utilities", value: 20 },
    { name: "Marketing", value: 30 },
    { name: "Travel", value: 15 },
    { name: "Other", value: 20 },
  ];

  const COLORS = ["#0ea5e9", "#3b82f6", "#8b5cf6", "#ec4899", "#f59e0b"];

  // Pagination calculations
  const getPaginatedData = <T,>(data: T[], page: number, perPage: number) => {
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    return data.slice(startIndex, endIndex);
  };

  const getTotalPages = (dataLength: number, perPage: number) => {
    return Math.ceil(dataLength / perPage) || 1;
  };

  // Filtering
  const filteredExpenses = expenses.filter(
    (exp) =>
      exp.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.expenseNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.vendor?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.department?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRevenues = revenues.filter(
    (rev) =>
      rev.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.revenueNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.customer?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredChartOfAccounts = chartOfAccounts.filter(
    (acc) =>
      acc.accountCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.accountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAccountsPayable = accountsPayable.filter(
    (ap) =>
      ap.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ap.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ap.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAccountsReceivable = accountsReceivable.filter(
    (ar) =>
      ar.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ar.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ar.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredBudgets = budgets.filter(
    (bud) =>
      bud.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bud.budgetNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bud.accountName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTaxRecords = taxRecords.filter(
    (tax) =>
      tax.taxCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tax.taxName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tax.taxType.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredJournalEntries = journalEntries.filter(
    (je) =>
      je.entryNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      je.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      je.reference?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      je.status.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGeneralLedgerEntries = generalLedgerEntries.filter(
    (gle) =>
      gle.entryNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gle.accountCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gle.accountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gle.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      gle.journalEntryNumber
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      gle.source.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const paginatedExpenses = getPaginatedData(
    filteredExpenses,
    expensesPage,
    itemsPerPage
  );
  const paginatedRevenues = getPaginatedData(
    filteredRevenues,
    revenuesPage,
    itemsPerPage
  );
  const paginatedAccountsPayable = getPaginatedData(
    filteredAccountsPayable,
    payablePage,
    itemsPerPage
  );
  const paginatedAccountsReceivable = getPaginatedData(
    filteredAccountsReceivable,
    receivablePage,
    itemsPerPage
  );
  const paginatedBudgets = getPaginatedData(
    filteredBudgets,
    budgetPage,
    itemsPerPage
  );
  const paginatedTaxRecords = getPaginatedData(
    filteredTaxRecords,
    taxPage,
    itemsPerPage
  );
  const paginatedJournalEntries = getPaginatedData(
    filteredJournalEntries,
    journalPage,
    itemsPerPage
  );
  const paginatedGeneralLedgerEntries = getPaginatedData(
    filteredGeneralLedgerEntries,
    ledgerPage,
    itemsPerPage
  );

  // Reset page when search changes
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setExpensesPage(1);
    setRevenuesPage(1);
    setPayablePage(1);
    setReceivablePage(1);
    setBudgetPage(1);
    setTaxPage(1);
    setJournalPage(1);
    setLedgerPage(1);
  };

  // Reset page when tab changes
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setExpensesPage(1);
    setRevenuesPage(1);
    setPayablePage(1);
    setReceivablePage(1);
    setBudgetPage(1);
    setTaxPage(1);
    setJournalPage(1);
    setLedgerPage(1);
  };

  const handleDelete = (id: string, type: string, description: string) => {
    setConfirmModal({ isOpen: true, type, id, description });
  };

  const confirmDelete = () => {
    try {
      const { type, id } = confirmModal;
      if (type === "expense") {
        setExpenses(expenses.filter((e) => e.id !== id));
        success(
          "Expense Deleted",
          `${confirmModal.description} has been removed.`
        );
      } else if (type === "revenue") {
        setRevenues(revenues.filter((r) => r.id !== id));
        success(
          "Revenue Deleted",
          `${confirmModal.description} has been removed.`
        );
      } else if (type === "account") {
        setChartOfAccounts(chartOfAccounts.filter((a) => a.id !== id));
        success(
          "Account Deleted",
          `${confirmModal.description} has been removed.`
        );
      } else if (type === "payable") {
        setAccountsPayable(accountsPayable.filter((ap) => ap.id !== id));
        success(
          "Account Payable Deleted",
          `${confirmModal.description} has been removed.`
        );
      } else if (type === "receivable") {
        setAccountsReceivable(accountsReceivable.filter((ar) => ar.id !== id));
        success(
          "Account Receivable Deleted",
          `${confirmModal.description} has been removed.`
        );
      } else if (type === "budget") {
        setBudgets(budgets.filter((b) => b.id !== id));
        success(
          "Budget Deleted",
          `${confirmModal.description} has been removed.`
        );
      } else if (type === "tax") {
        setTaxRecords(taxRecords.filter((t) => t.id !== id));
        success(
          "Tax Record Deleted",
          `${confirmModal.description} has been removed.`
        );
      } else if (type === "journal") {
        setJournalEntries(journalEntries.filter((je) => je.id !== id));
        success(
          "Journal Entry Deleted",
          `${confirmModal.description} has been removed.`
        );
      } else if (type === "ledger") {
        setGeneralLedgerEntries(
          generalLedgerEntries.filter((gle) => gle.id !== id)
        );
        success(
          "General Ledger Entry Deleted",
          `${confirmModal.description} has been removed.`
        );
      }
      setConfirmModal({ isOpen: false, type: "", id: "", description: "" });
    } catch (err) {
      error("Delete Failed", "Failed to delete item. Please try again.");
    }
  };

  const handleEditExpense = (expense: Expense) => {
    setSelectedExpense(expense);
    setIsExpenseFormOpen(true);
  };

  const handleSaveExpense = (
    expenseData: Omit<
      Expense,
      "id" | "expenseNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedExpense) {
      setExpenses(
        expenses.map((e) =>
          e.id === selectedExpense.id
            ? {
                ...selectedExpense,
                ...expenseData,
                updatedAt: new Date().toISOString(),
              }
            : e
        )
      );
      success("Expense Updated", "Expense has been updated successfully.");
    } else {
      const newExpense: Expense = {
        ...expenseData,
        id: `expense-${Date.now()}`,
        expenseNumber: `EXP-2024-${String(expenses.length + 1).padStart(
          3,
          "0"
        )}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setExpenses([...expenses, newExpense]);
      success("Expense Created", "Expense has been created successfully.");
    }
    setSelectedExpense(null);
  };

  const handleSaveRevenue = (
    revenueData: Omit<
      Revenue,
      "id" | "revenueNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedRevenue) {
      setRevenues(
        revenues.map((r) =>
          r.id === selectedRevenue.id
            ? {
                ...selectedRevenue,
                ...revenueData,
                updatedAt: new Date().toISOString(),
              }
            : r
        )
      );
      success("Revenue Updated", "Revenue has been updated successfully.");
    } else {
      const newRevenue: Revenue = {
        ...revenueData,
        id: `revenue-${Date.now()}`,
        revenueNumber: `REV-2024-${String(revenues.length + 1).padStart(
          3,
          "0"
        )}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setRevenues([...revenues, newRevenue]);
      success("Revenue Created", "Revenue has been created successfully.");
    }
    setSelectedRevenue(null);
  };

  const handleSaveJournalEntry = (
    entryData: Omit<
      JournalEntry,
      "id" | "entryNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedJournalEntry) {
      setJournalEntries(
        journalEntries.map((je) =>
          je.id === selectedJournalEntry.id
            ? {
                ...selectedJournalEntry,
                ...entryData,
                updatedAt: new Date().toISOString(),
              }
            : je
        )
      );
      success(
        "Journal Entry Updated",
        "Journal entry has been updated successfully."
      );
    } else {
      const newEntry: JournalEntry = {
        ...entryData,
        id: `journal-${Date.now()}`,
        entryNumber: `JE-2024-${String(journalEntries.length + 1).padStart(
          3,
          "0"
        )}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setJournalEntries([...journalEntries, newEntry]);
      success(
        "Journal Entry Created",
        "Journal entry has been created successfully."
      );
    }
    setSelectedJournalEntry(null);
  };

  const getStats = () => {
    const totalExpenses = expenses.reduce((sum, e) => sum + e.total, 0);
    const totalRevenue = revenues.reduce((sum, r) => sum + r.total, 0);
    const netProfit = totalRevenue - totalExpenses;
    const totalPayable = accountsPayable.reduce(
      (sum, ap) => sum + ap.balance,
      0
    );
    const totalReceivable = accountsReceivable.reduce(
      (sum, ar) => sum + ar.balance,
      0
    );
    const totalAssets = chartOfAccounts
      .filter((acc) => acc.accountType === "asset")
      .reduce((sum, acc) => sum + acc.currentBalance, 0);
    const totalLiabilities = chartOfAccounts
      .filter((acc) => acc.accountType === "liability")
      .reduce((sum, acc) => sum + acc.currentBalance, 0);
    return {
      totalExpenses,
      totalRevenue,
      netProfit,
      totalPayable,
      totalReceivable,
      totalAssets,
      totalLiabilities,
    };
  };

  const stats = getStats();

  return (
    <div className="space-y-6 mt-6">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">Accounting & Finance</h1>
            <p className="text-primary-100 mt-1">
              Comprehensive accounting management with all modules
            </p>
          </div>
          <div className="flex gap-2">
            {activeTab === "expenses" && (
              <Button
                onClick={() => {
                  setSelectedExpense(null);
                  setIsExpenseFormOpen(true);
                }}
                variant="secondary"
                className="bg-white text-primary-600 hover:bg-primary-50"
              >
                <Plus size={20} />
                Add Expense
              </Button>
            )}
            {activeTab === "revenue" && (
              <Button
                onClick={() => {
                  setSelectedRevenue(null);
                  setIsRevenueFormOpen(true);
                }}
                variant="secondary"
                className="bg-white text-primary-600 hover:bg-primary-50"
              >
                <Plus size={20} />
                Add Revenue
              </Button>
            )}
            {activeTab === "journal" && (
              <Button
                onClick={() => {
                  setSelectedJournalEntry(null);
                  setIsJournalEntryFormOpen(true);
                }}
                variant="secondary"
                className="bg-white text-primary-600 hover:bg-primary-50"
              >
                <Plus size={20} />
                Create Journal Entry
              </Button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalRevenue.toLocaleString()}
                </p>
              </div>
              <TrendingUp className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Expenses</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalExpenses.toLocaleString()}
                </p>
              </div>
              <DollarSign className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Net Profit</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.netProfit.toLocaleString()}
                </p>
              </div>
              <BarChart3 className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Accounts Payable</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalPayable.toLocaleString()}
                </p>
              </div>
              <CreditCard className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Accounts Receivable</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalReceivable.toLocaleString()}
                </p>
              </div>
              <Receipt className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Assets</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalAssets.toLocaleString()}
                </p>
              </div>
              <Wallet className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">Total Liabilities</p>
                <p className="text-2xl font-bold mt-1">
                  ${stats.totalLiabilities.toLocaleString()}
                </p>
              </div>
              <TrendingDown className="text-primary-200" size={32} />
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
                  onClick={() => handleTabChange(tab.id)}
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
        {activeTab === "expenses" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search expenses..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredExpenses.length === 0 ? (
              <div className="text-center py-12">
                <DollarSign className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No expenses found
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedExpenses.map((expense) => {
                    const getStatusColor = (status: string) => {
                      switch (status) {
                        case "paid":
                          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
                        case "approved":
                          return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
                        case "pending":
                          return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
                        case "rejected":
                          return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
                        case "cancelled":
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                        default:
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                      }
                    };

                    return (
                      <div
                        key={expense.id}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {expense.expenseNumber || `EXP-${expense.id}`}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {expense.description}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              expense.status
                            )}`}
                          >
                            {expense.status.charAt(0).toUpperCase() +
                              expense.status.slice(1)}
                          </span>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Amount:
                            </span>
                            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                              $
                              {expense.total.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <Tag
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              {expense.category}
                              {expense.subCategory &&
                                ` - ${expense.subCategory}`}
                            </span>
                          </div>

                          {expense.vendor && (
                            <div className="flex items-center gap-2 text-sm">
                              <Building2
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Vendor:
                              </span>
                              <span className="text-gray-900 dark:text-white font-medium">
                                {expense.vendor}
                              </span>
                            </div>
                          )}

                          {expense.department && (
                            <div className="flex items-center gap-2 text-sm">
                              <Building2
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Department:
                              </span>
                              <span className="text-gray-900 dark:text-white">
                                {expense.department}
                              </span>
                            </div>
                          )}

                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Date:
                            </span>
                            <span className="text-gray-900 dark:text-white">
                              {new Date(expense.date).toLocaleDateString()}
                            </span>
                          </div>

                          {expense.accountCode && (
                            <div className="flex items-center gap-2 text-sm">
                              <FileText
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Account:
                              </span>
                              <span className="text-gray-900 dark:text-white">
                                {expense.accountCode} - {expense.accountName}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <button
                            onClick={() => handleEditExpense(expense)}
                            className="flex-1 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                            title="Edit Expense"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                expense.id,
                                "expense",
                                expense.description
                              )
                            }
                            className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                            title="Delete Expense"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6">
                  <Pagination
                    currentPage={expensesPage}
                    totalPages={getTotalPages(
                      filteredExpenses.length,
                      itemsPerPage
                    )}
                    onPageChange={setExpensesPage}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredExpenses.length}
                    onItemsPerPageChange={setItemsPerPage}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {activeTab === "revenue" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search revenue..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredRevenues.length === 0 ? (
              <div className="text-center py-12">
                <TrendingUp className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No revenue found
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedRevenues.map((revenue) => {
                    const getStatusColor = (status: string) => {
                      switch (status) {
                        case "received":
                          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
                        case "confirmed":
                          return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
                        case "pending":
                          return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
                        case "cancelled":
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                        default:
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                      }
                    };

                    return (
                      <div
                        key={revenue.id}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {revenue.revenueNumber || `REV-${revenue.id}`}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {revenue.description}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              revenue.status
                            )}`}
                          >
                            {revenue.status.charAt(0).toUpperCase() +
                              revenue.status.slice(1)}
                          </span>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Amount:
                            </span>
                            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                              $
                              {revenue.total.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <Tag
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              {revenue.source} - {revenue.category}
                            </span>
                          </div>

                          {revenue.customer && (
                            <div className="flex items-center gap-2 text-sm">
                              <Building2
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Customer:
                              </span>
                              <span className="text-gray-900 dark:text-white font-medium">
                                {revenue.customer}
                              </span>
                            </div>
                          )}

                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Date:
                            </span>
                            <span className="text-gray-900 dark:text-white">
                              {new Date(revenue.date).toLocaleDateString()}
                            </span>
                          </div>

                          {revenue.accountCode && (
                            <div className="flex items-center gap-2 text-sm">
                              <FileText
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Account:
                              </span>
                              <span className="text-gray-900 dark:text-white">
                                {revenue.accountCode} - {revenue.accountName}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <button
                            onClick={() => {
                              setSelectedRevenue(revenue);
                              setIsRevenueFormOpen(true);
                            }}
                            className="flex-1 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                            title="Edit Revenue"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                revenue.id,
                                "revenue",
                                revenue.description
                              )
                            }
                            className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                            title="Delete Revenue"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6">
                  <Pagination
                    currentPage={revenuesPage}
                    totalPages={getTotalPages(
                      filteredRevenues.length,
                      itemsPerPage
                    )}
                    onPageChange={setRevenuesPage}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredRevenues.length}
                    onItemsPerPageChange={setItemsPerPage}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Chart of Accounts Tab */}
        {activeTab === "chart" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search accounts..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredChartOfAccounts.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No accounts found
                </p>
              </div>
            ) : (
              <>
                {/* Group accounts by type */}
                {(() => {
                  const groupedAccounts = filteredChartOfAccounts.reduce(
                    (acc, account) => {
                      const type = account.accountType;
                      if (!acc[type]) {
                        acc[type] = [];
                      }
                      acc[type].push(account);
                      return acc;
                    },
                    {} as Record<string, ChartOfAccount[]>
                  );

                  const typeOrder = [
                    "asset",
                    "liability",
                    "equity",
                    "revenue",
                    "expense",
                    "cost_of_goods_sold",
                  ];
                  const typeLabels: Record<string, string> = {
                    asset: "Assets",
                    liability: "Liabilities",
                    equity: "Equity",
                    revenue: "Revenue",
                    expense: "Expenses",
                    cost_of_goods_sold: "Cost of Goods Sold",
                  };
                  const typeColors: Record<string, string> = {
                    asset:
                      "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
                    liability:
                      "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
                    equity:
                      "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
                    revenue:
                      "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800",
                    expense:
                      "bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800",
                    cost_of_goods_sold:
                      "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",
                  };
                  const typeHeaderColors: Record<string, string> = {
                    asset:
                      "bg-blue-100 dark:bg-blue-900/40 text-blue-900 dark:text-blue-100",
                    liability:
                      "bg-red-100 dark:bg-red-900/40 text-red-900 dark:text-red-100",
                    equity:
                      "bg-green-100 dark:bg-green-900/40 text-green-900 dark:text-green-100",
                    revenue:
                      "bg-purple-100 dark:bg-purple-900/40 text-purple-900 dark:text-purple-100",
                    expense:
                      "bg-orange-100 dark:bg-orange-900/40 text-orange-900 dark:text-orange-100",
                    cost_of_goods_sold:
                      "bg-yellow-100 dark:bg-yellow-900/40 text-yellow-900 dark:text-yellow-100",
                  };

                  return (
                    <div className="space-y-6">
                      {typeOrder.map((type) => {
                        const accounts = groupedAccounts[type] || [];
                        if (accounts.length === 0) return null;

                        const totalBalance = accounts.reduce(
                          (sum, acc) => sum + acc.currentBalance,
                          0
                        );

                        return (
                          <div
                            key={type}
                            className={`rounded-lg border-2 ${typeColors[type]} p-4`}
                          >
                            <div
                              className={`flex items-center justify-between p-4 rounded-lg mb-4 ${typeHeaderColors[type]}`}
                            >
                              <h3 className="text-xl font-bold">
                                {typeLabels[type]}
                              </h3>
                              <div className="flex items-center gap-4">
                                <span className="text-sm font-medium">
                                  {accounts.length} Account
                                  {accounts.length !== 1 ? "s" : ""}
                                </span>
                                <span className="text-lg font-bold">
                                  Total: $
                                  {totalBalance.toLocaleString("en-US", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  })}
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                              {accounts.map((account) => {
                                const getTypeColor = (type: string) => {
                                  switch (type) {
                                    case "asset":
                                      return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
                                    case "liability":
                                      return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
                                    case "equity":
                                      return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
                                    case "revenue":
                                      return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
                                    case "expense":
                                      return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
                                    default:
                                      return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                                  }
                                };

                                return (
                                  <div
                                    key={account.id}
                                    className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-4 hover:shadow-lg transition-shadow cursor-pointer"
                                    onClick={() => {
                                      // Make it interactive - could show details or filter by account
                                      setSearchQuery(account.accountCode);
                                    }}
                                  >
                                    <div className="flex items-start justify-between mb-3">
                                      <div className="flex-1">
                                        <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-1">
                                          {account.accountCode}
                                        </h4>
                                        <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
                                          {account.accountName}
                                        </p>
                                        {account.subCategory && (
                                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                            {account.subCategory}
                                          </p>
                                        )}
                                      </div>
                                      <span
                                        className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(
                                          account.accountType
                                        )}`}
                                      >
                                        {account.accountType
                                          .charAt(0)
                                          .toUpperCase() +
                                          account.accountType.slice(1)}
                                      </span>
                                    </div>

                                    <div className="space-y-2">
                                      <div className="flex items-center justify-between">
                                        <span className="text-xs text-gray-600 dark:text-gray-400">
                                          Balance:
                                        </span>
                                        <span className="text-base font-bold text-primary-600 dark:text-primary-400">
                                          $
                                          {account.currentBalance.toLocaleString(
                                            "en-US",
                                            {
                                              minimumFractionDigits: 2,
                                              maximumFractionDigits: 2,
                                            }
                                          )}
                                        </span>
                                      </div>

                                      <div className="flex items-center gap-2 text-xs">
                                        <span className="text-gray-500 dark:text-gray-400">
                                          Normal: {account.normalBalance}
                                        </span>
                                        <span
                                          className={`px-1.5 py-0.5 rounded text-xs ${
                                            account.isActive
                                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                                              : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400"
                                          }`}
                                        >
                                          {account.isActive
                                            ? "Active"
                                            : "Inactive"}
                                        </span>
                                      </div>

                                      {account.description && (
                                        <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                                          {account.description}
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
              </>
            )}
          </div>
        )}

        {/* Journal Entries Tab */}
        {activeTab === "journal" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search journal entries..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredJournalEntries.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No journal entries found
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedJournalEntries.map((entry) => {
                    const getStatusColor = (status: string) => {
                      switch (status) {
                        case "posted":
                          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
                        case "draft":
                          return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
                        case "reversed":
                          return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
                        case "cancelled":
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                        default:
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                      }
                    };

                    return (
                      <div
                        key={entry.id}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {entry.entryNumber}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {entry.description}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              entry.status
                            )}`}
                          >
                            {entry.status.charAt(0).toUpperCase() +
                              entry.status.slice(1)}
                          </span>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Debit:
                            </span>
                            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                              $
                              {entry.totalDebit.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Credit:
                            </span>
                            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                              $
                              {entry.totalCredit.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                Math.abs(entry.totalDebit - entry.totalCredit) <
                                0.01
                                  ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                  : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                              }`}
                            >
                              {Math.abs(entry.totalDebit - entry.totalCredit) <
                              0.01
                                ? "Balanced"
                                : "Not Balanced"}
                            </span>
                            <span className="text-gray-600 dark:text-gray-400">
                              {entry.entries.length} lines
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Date: {new Date(entry.date).toLocaleDateString()}
                            </span>
                          </div>

                          {entry.reference && (
                            <div className="flex items-center gap-2 text-sm">
                              <FileText
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Ref: {entry.reference}
                              </span>
                            </div>
                          )}

                          {entry.postedAt && (
                            <div className="flex items-center gap-2 text-sm">
                              <Tag
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Posted:{" "}
                                {new Date(entry.postedAt).toLocaleDateString()}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <button
                            onClick={() => {
                              setSelectedJournalEntry(entry);
                              setIsJournalEntryFormOpen(true);
                            }}
                            className="flex-1 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                            title="Edit Journal Entry"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                entry.id,
                                "journal",
                                entry.entryNumber
                              )
                            }
                            className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                            title="Delete Journal Entry"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6">
                  <Pagination
                    currentPage={journalPage}
                    totalPages={getTotalPages(
                      filteredJournalEntries.length,
                      itemsPerPage
                    )}
                    onPageChange={setJournalPage}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredJournalEntries.length}
                    onItemsPerPageChange={setItemsPerPage}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* General Ledger Tab */}
        {activeTab === "ledger" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search general ledger entries..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredGeneralLedgerEntries.length === 0 ? (
              <div className="text-center py-12">
                <BookOpen className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No general ledger entries found
                </p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Entry #
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Account
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Description
                        </th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Debit
                        </th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Credit
                        </th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Balance
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                          Source
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                      {paginatedGeneralLedgerEntries.map((entry) => (
                        <tr
                          key={entry.id}
                          className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                        >
                          <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                            {entry.entryNumber}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                            {new Date(entry.date).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">
                            <div>
                              <div className="font-medium">
                                {entry.accountCode} - {entry.accountName}
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                            {entry.description}
                          </td>
                          <td className="px-4 py-3 text-sm text-right font-medium text-gray-900 dark:text-white">
                            {entry.debit > 0
                              ? `$${entry.debit.toLocaleString("en-US", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}`
                              : "-"}
                          </td>
                          <td className="px-4 py-3 text-sm text-right font-medium text-gray-900 dark:text-white">
                            {entry.credit > 0
                              ? `$${entry.credit.toLocaleString("en-US", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}`
                              : "-"}
                          </td>
                          <td className="px-4 py-3 text-sm text-right font-medium text-primary-600 dark:text-primary-400">
                            $
                            {entry.balance.toLocaleString("en-US", {
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 2,
                            })}
                          </td>
                          <td className="px-4 py-3 text-sm">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                entry.source === "invoice"
                                  ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                                  : entry.source === "expense"
                                  ? "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                                  : entry.source === "payment"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                  : entry.source === "revenue"
                                  ? "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400"
                                  : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                              }`}
                            >
                              {entry.source.charAt(0).toUpperCase() +
                                entry.source.slice(1)}
                            </span>
                            {entry.journalEntryNumber && (
                              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                JE: {entry.journalEntryNumber}
                              </div>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-6">
                  <Pagination
                    currentPage={ledgerPage}
                    totalPages={getTotalPages(
                      filteredGeneralLedgerEntries.length,
                      itemsPerPage
                    )}
                    onPageChange={setLedgerPage}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredGeneralLedgerEntries.length}
                    onItemsPerPageChange={setItemsPerPage}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Accounts Payable Tab */}
        {activeTab === "payable" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search accounts payable..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredAccountsPayable.length === 0 ? (
              <div className="text-center py-12">
                <CreditCard className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No accounts payable found
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedAccountsPayable.map((ap) => {
                    const getStatusColor = (status: string) => {
                      switch (status) {
                        case "paid":
                          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
                        case "partial":
                          return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
                        case "open":
                          return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
                        case "overdue":
                          return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
                        case "cancelled":
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                        default:
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                      }
                    };

                    return (
                      <div
                        key={ap.id}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {ap.invoiceNumber}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {ap.vendor}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              ap.status
                            )}`}
                          >
                            {ap.status.charAt(0).toUpperCase() +
                              ap.status.slice(1)}
                          </span>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Total:
                            </span>
                            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                              $
                              {ap.total.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Paid:
                            </span>
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              $
                              {ap.paidAmount.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Balance:
                            </span>
                            <span className="text-sm font-medium text-red-600 dark:text-red-400">
                              $
                              {ap.balance.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Due: {new Date(ap.dueDate).toLocaleDateString()}
                            </span>
                          </div>

                          {ap.purchaseOrderNumber && (
                            <div className="flex items-center gap-2 text-sm">
                              <FileText
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                PO: {ap.purchaseOrderNumber}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <button
                            className="flex-1 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                            title="View Details"
                          >
                            <FileText size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(ap.id, "payable", ap.invoiceNumber)
                            }
                            className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6">
                  <Pagination
                    currentPage={payablePage}
                    totalPages={getTotalPages(
                      filteredAccountsPayable.length,
                      itemsPerPage
                    )}
                    onPageChange={setPayablePage}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredAccountsPayable.length}
                    onItemsPerPageChange={setItemsPerPage}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Accounts Receivable Tab */}
        {activeTab === "receivable" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search accounts receivable..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredAccountsReceivable.length === 0 ? (
              <div className="text-center py-12">
                <Receipt className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No accounts receivable found
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedAccountsReceivable.map((ar) => {
                    const getStatusColor = (status: string) => {
                      switch (status) {
                        case "paid":
                          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
                        case "partial":
                          return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
                        case "open":
                          return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
                        case "overdue":
                          return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400";
                        case "cancelled":
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                        default:
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                      }
                    };

                    return (
                      <div
                        key={ar.id}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {ar.invoiceNumber}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {ar.customer}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              ar.status
                            )}`}
                          >
                            {ar.status.charAt(0).toUpperCase() +
                              ar.status.slice(1)}
                          </span>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Total:
                            </span>
                            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                              $
                              {ar.total.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Paid:
                            </span>
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              $
                              {ar.paidAmount.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Balance:
                            </span>
                            <span className="text-sm font-medium text-green-600 dark:text-green-400">
                              $
                              {ar.balance.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Due: {new Date(ar.dueDate).toLocaleDateString()}
                            </span>
                          </div>

                          {ar.salesOrderNumber && (
                            <div className="flex items-center gap-2 text-sm">
                              <FileText
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                SO: {ar.salesOrderNumber}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <button
                            className="flex-1 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                            title="View Details"
                          >
                            <FileText size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                ar.id,
                                "receivable",
                                ar.invoiceNumber
                              )
                            }
                            className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6">
                  <Pagination
                    currentPage={receivablePage}
                    totalPages={getTotalPages(
                      filteredAccountsReceivable.length,
                      itemsPerPage
                    )}
                    onPageChange={setReceivablePage}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredAccountsReceivable.length}
                    onItemsPerPageChange={setItemsPerPage}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Budgets Tab */}
        {activeTab === "budget" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search budgets..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredBudgets.length === 0 ? (
              <div className="text-center py-12">
                <PieChartIcon
                  className="mx-auto text-gray-400 mb-4"
                  size={48}
                />
                <p className="text-gray-600 dark:text-gray-400">
                  No budgets found
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedBudgets.map((budget) => {
                    const getStatusColor = (status: string) => {
                      switch (status) {
                        case "active":
                          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
                        case "approved":
                          return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
                        case "draft":
                          return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
                        case "closed":
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                        default:
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                      }
                    };

                    const varianceColor =
                      budget.variance >= 0
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400";

                    return (
                      <div
                        key={budget.id}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {budget.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {budget.budgetNumber}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              budget.status
                            )}`}
                          >
                            {budget.status.charAt(0).toUpperCase() +
                              budget.status.slice(1)}
                          </span>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Budgeted:
                            </span>
                            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                              $
                              {budget.budgetedAmount.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Actual:
                            </span>
                            <span className="text-sm font-medium text-gray-900 dark:text-white">
                              $
                              {budget.actualAmount.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Variance:
                            </span>
                            <span
                              className={`text-sm font-medium ${varianceColor}`}
                            >
                              $
                              {budget.variance.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                              })}{" "}
                              ({budget.variancePercentage.toFixed(1)}%)
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <Tag
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              {budget.accountCode} - {budget.accountName}
                            </span>
                          </div>

                          {budget.departmentName && (
                            <div className="flex items-center gap-2 text-sm">
                              <Building2
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Department: {budget.departmentName}
                              </span>
                            </div>
                          )}

                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Period: {budget.period}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <button
                            className="flex-1 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                            title="View Details"
                          >
                            <FileText size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(budget.id, "budget", budget.name)
                            }
                            className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6">
                  <Pagination
                    currentPage={budgetPage}
                    totalPages={getTotalPages(
                      filteredBudgets.length,
                      itemsPerPage
                    )}
                    onPageChange={setBudgetPage}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredBudgets.length}
                    onItemsPerPageChange={setItemsPerPage}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Tax Management Tab */}
        {activeTab === "tax" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder="Search tax records..."
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            {filteredTaxRecords.length === 0 ? (
              <div className="text-center py-12">
                <Calculator className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  No tax records found
                </p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paginatedTaxRecords.map((tax) => {
                    const getTypeColor = (type: string) => {
                      switch (type) {
                        case "sales":
                          return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
                        case "purchase":
                          return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
                        case "income":
                          return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
                        case "payroll":
                          return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400";
                        default:
                          return "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300";
                      }
                    };

                    return (
                      <div
                        key={tax.id}
                        className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {tax.taxName}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {tax.taxCode}
                            </p>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(
                              tax.taxType
                            )}`}
                          >
                            {tax.taxType.charAt(0).toUpperCase() +
                              tax.taxType.slice(1)}
                          </span>
                        </div>

                        <div className="space-y-3 mb-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              Rate:
                            </span>
                            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
                              {tax.rate}%
                            </span>
                          </div>

                          {tax.description && (
                            <div className="flex items-center gap-2 text-sm">
                              <FileText
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                {tax.description}
                              </span>
                            </div>
                          )}

                          <div className="flex items-center gap-2 text-sm">
                            <Tag
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Account: {tax.accountCode} - {tax.accountName}
                            </span>
                          </div>

                          {tax.jurisdiction && (
                            <div className="flex items-center gap-2 text-sm">
                              <Building2
                                size={14}
                                className="text-gray-500 dark:text-gray-400"
                              />
                              <span className="text-gray-600 dark:text-gray-400">
                                Jurisdiction: {tax.jurisdiction}
                              </span>
                            </div>
                          )}

                          <div className="flex items-center gap-2 text-sm">
                            <Calendar
                              size={14}
                              className="text-gray-500 dark:text-gray-400"
                            />
                            <span className="text-gray-600 dark:text-gray-400">
                              Effective:{" "}
                              {new Date(tax.effectiveFrom).toLocaleDateString()}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 text-sm">
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                tax.isActive
                                  ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                                  : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                              }`}
                            >
                              {tax.isActive ? "Active" : "Inactive"}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                          <button
                            className="flex-1 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                            title="Edit Tax"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(tax.id, "tax", tax.taxName)
                            }
                            className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors flex items-center justify-center"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6">
                  <Pagination
                    currentPage={taxPage}
                    totalPages={getTotalPages(
                      filteredTaxRecords.length,
                      itemsPerPage
                    )}
                    onPageChange={setTaxPage}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredTaxRecords.length}
                    onItemsPerPageChange={setItemsPerPage}
                  />
                </div>
              </>
            )}
          </div>
        )}

        {/* Balance Sheet Tab */}
        {activeTab === "balance" && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Assets
                </h3>
                <div className="space-y-2">
                  {chartOfAccounts
                    .filter((acc) => acc.accountType === "asset")
                    .map((acc) => (
                      <div
                        key={acc.id}
                        className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded"
                      >
                        <span className="text-gray-700 dark:text-gray-300">
                          {acc.accountName}
                        </span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          $
                          {acc.currentBalance.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                    ))}
                  <div className="flex justify-between p-3 bg-primary-50 dark:bg-primary-900/20 rounded font-semibold">
                    <span className="text-gray-900 dark:text-white">
                      Total Assets
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      $
                      {stats.totalAssets.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Liabilities & Equity
                </h3>
                <div className="space-y-2">
                  {chartOfAccounts
                    .filter(
                      (acc) =>
                        acc.accountType === "liability" ||
                        acc.accountType === "equity"
                    )
                    .map((acc) => (
                      <div
                        key={acc.id}
                        className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded"
                      >
                        <span className="text-gray-700 dark:text-gray-300">
                          {acc.accountName}
                        </span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          $
                          {acc.currentBalance.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                    ))}
                  <div className="flex justify-between p-3 bg-primary-50 dark:bg-primary-900/20 rounded font-semibold">
                    <span className="text-gray-900 dark:text-white">
                      Total Liabilities & Equity
                    </span>
                    <span className="text-gray-900 dark:text-white">
                      $
                      {(
                        stats.totalLiabilities +
                        (chartOfAccounts.find(
                          (acc) => acc.accountType === "equity"
                        )?.currentBalance || 0)
                      ).toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "profit" && (
          <div className="p-6">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                Profit & Loss Summary
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={expenseData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar
                        dataKey="expenses"
                        fill="#ef4444"
                        name="Expenses ($)"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={(props: any) =>
                          `${props.name} ${((props.percent || 0) * 100).toFixed(
                            0
                          )}%`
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
              </div>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700 dark:text-gray-300">
                      Total Revenue
                    </span>
                    <span className="font-semibold text-green-600 dark:text-green-400">
                      $
                      {stats.totalRevenue.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700 dark:text-gray-300">
                      Total Expenses
                    </span>
                    <span className="font-semibold text-red-600 dark:text-red-400">
                      $
                      {stats.totalExpenses.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-gray-300 dark:border-gray-600">
                    <span className="text-lg font-semibold text-gray-900 dark:text-white">
                      Net Profit
                    </span>
                    <span
                      className={`text-lg font-semibold ${
                        stats.netProfit >= 0
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-600 dark:text-red-400"
                      }`}
                    >
                      $
                      {stats.netProfit.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Forms */}
      <ExpenseForm
        isOpen={isExpenseFormOpen}
        onClose={() => {
          setIsExpenseFormOpen(false);
          setSelectedExpense(null);
        }}
        expense={selectedExpense || undefined}
        onSave={handleSaveExpense}
        departments={mockDepartments.map((d) => ({
          id: d.id,
          name: d.name,
        }))}
        projects={[]}
        vendors={mockVendors.map((v) => ({
          id: v.id,
          name: v.name,
        }))}
      />

      <RevenueForm
        isOpen={isRevenueFormOpen}
        onClose={() => {
          setIsRevenueFormOpen(false);
          setSelectedRevenue(null);
        }}
        revenue={selectedRevenue || undefined}
        onSave={handleSaveRevenue}
        customers={mockCustomers.map((c) => ({
          id: c.id,
          name: c.name,
        }))}
        departments={mockDepartments.map((d) => ({
          id: d.id,
          name: d.name,
        }))}
        projects={[]}
        invoices={mockInvoices.map((inv) => ({
          id: inv.id,
          invoiceNumber: inv.invoiceNumber,
          customerId: inv.customerId,
          total: inv.total,
        }))}
      />

      <JournalEntryForm
        isOpen={isJournalEntryFormOpen}
        onClose={() => {
          setIsJournalEntryFormOpen(false);
          setSelectedJournalEntry(null);
        }}
        entry={selectedJournalEntry || undefined}
        onSave={handleSaveJournalEntry}
        accounts={chartOfAccounts.map((acc) => ({
          id: acc.id,
          accountCode: acc.accountCode,
          accountName: acc.accountName,
        }))}
        departments={mockDepartments.map((d) => ({
          id: d.id,
          name: d.name,
        }))}
        projects={mockProjects.map((p) => ({
          id: p.id,
          name: p.name,
        }))}
      />

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() =>
          setConfirmModal({ isOpen: false, type: "", id: "", description: "" })
        }
        onConfirm={confirmDelete}
        title={`Delete ${
          confirmModal.type === "expense"
            ? "Expense"
            : confirmModal.type === "revenue"
            ? "Revenue"
            : confirmModal.type === "account"
            ? "Account"
            : confirmModal.type === "payable"
            ? "Account Payable"
            : confirmModal.type === "receivable"
            ? "Account Receivable"
            : confirmModal.type === "budget"
            ? "Budget"
            : confirmModal.type === "tax"
            ? "Tax Record"
            : confirmModal.type === "journal"
            ? "Journal Entry"
            : confirmModal.type === "ledger"
            ? "General Ledger Entry"
            : "Item"
        }?`}
        message={`Are you sure you want to delete ${confirmModal.description}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};
