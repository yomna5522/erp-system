import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  Search,
  AlertTriangle,
  Package,
  ShoppingBag,
  Building2,
  DollarSign,
  Box,
  ArrowRightLeft,
  ArrowUpDown,
  Warehouse as WarehouseIcon,
} from "lucide-react";
import {
  mockProducts,
  mockCategories,
  mockSuppliers,
  mockWarehouses,
  mockStockMovements,
  mockStockTransfers,
  mockStockAdjustments,
} from "../../utils/mockData";
import type {
  Product,
  Category,
  Supplier,
  Warehouse,
  StockMovement,
  StockTransfer,
  StockAdjustment,
} from "../../types";
import { ProductForm } from "./forms/ProductForm";
import { CategoryForm } from "./forms/CategoryForm";
import { SupplierForm } from "./forms/SupplierForm";
import { StockMovementForm } from "./forms/StockMovementForm";
import { StockTransferForm } from "./forms/StockTransferForm";
import { StockAdjustmentForm } from "./forms/StockAdjustmentForm";
import { useNotifications } from "../../contexts/NotificationContext";
import { useLanguage } from "../../contexts/LanguageContext";
import { Button } from "../../components/common/Button";
import { ConfirmModal } from "../../components/common/ConfirmModal";
import { Pagination } from "../../components/common/Pagination";
import { TabSlider } from "../../components/common/TabSlider";

type TabType =
  | "products"
  | "categories"
  | "suppliers"
  | "warehouses"
  | "movements"
  | "transfers"
  | "adjustments"
  | "alerts";

export const InventoryManagement = () => {
  const { success, error } = useNotifications();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabType>("products");
  const [products, setProducts] = useState<Product[]>(mockProducts);
  const [categories, setCategories] = useState<Category[]>(mockCategories);
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [warehouses, setWarehouses] = useState<Warehouse[]>(mockWarehouses);
  const [stockMovements, setStockMovements] =
    useState<StockMovement[]>(mockStockMovements);
  const [stockTransfers, setStockTransfers] =
    useState<StockTransfer[]>(mockStockTransfers);
  const [stockAdjustments, setStockAdjustments] =
    useState<StockAdjustment[]>(mockStockAdjustments);
  const [searchQuery, setSearchQuery] = useState("");

  // Pagination states
  const [productsPage, setProductsPage] = useState(1);
  const [categoriesPage, setCategoriesPage] = useState(1);
  const [suppliersPage, setSuppliersPage] = useState(1);
  const [warehousesPage, setWarehousesPage] = useState(1);
  const [movementsPage, setMovementsPage] = useState(1);
  const [transfersPage, setTransfersPage] = useState(1);
  const [adjustmentsPage, setAdjustmentsPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Form states
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );
  const [isSupplierFormOpen, setIsSupplierFormOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(
    null
  );
  const [isMovementFormOpen, setIsMovementFormOpen] = useState(false);
  const [selectedMovement, setSelectedMovement] =
    useState<StockMovement | null>(null);
  const [isTransferFormOpen, setIsTransferFormOpen] = useState(false);
  const [selectedTransfer, setSelectedTransfer] =
    useState<StockTransfer | null>(null);
  const [isAdjustmentFormOpen, setIsAdjustmentFormOpen] = useState(false);
  const [selectedAdjustment, setSelectedAdjustment] =
    useState<StockAdjustment | null>(null);

  // Confirm modal state
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    type:
      | "product"
      | "category"
      | "supplier"
      | "warehouse"
      | "movement"
      | "transfer"
      | "adjustment";
    id: string;
    name: string;
  }>({
    isOpen: false,
    type: "product",
    id: "",
    name: "",
  });

  const tabs = [
    {
      id: "products" as TabType,
      label: t("inventory.products"),
      icon: Package,
      count: products.length,
    },
    {
      id: "categories" as TabType,
      label: t("inventory.categories"),
      icon: ShoppingBag,
      count: categories.length,
    },
    {
      id: "suppliers" as TabType,
      label: t("inventory.suppliers"),
      icon: Building2,
      count: suppliers.length,
    },
    {
      id: "warehouses" as TabType,
      label: t("inventory.warehouses"),
      icon: WarehouseIcon,
      count: warehouses.length,
    },
    {
      id: "movements" as TabType,
      label: t("inventory.stockMovements"),
      icon: ArrowUpDown,
      count: stockMovements.length,
    },
    {
      id: "transfers" as TabType,
      label: t("inventory.stockTransfers"),
      icon: ArrowRightLeft,
      count: stockTransfers.length,
    },
    {
      id: "adjustments" as TabType,
      label: t("inventory.stockAdjustments"),
      icon: Edit,
      count: stockAdjustments.length,
    },
    {
      id: "alerts" as TabType,
      label: t("inventory.stockLevels"),
      icon: AlertTriangle,
    },
  ];

  const lowStockProducts = products.filter((p) => p.stock <= p.minStock);

  // Filter functions
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.barcode?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCategories = categories.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredWarehouses = warehouses.filter(
    (w) =>
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMovements = stockMovements.filter(
    (m) =>
      m.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.productSku.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.reference?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTransfers = stockTransfers.filter(
    (t) =>
      t.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.transferNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredAdjustments = stockAdjustments.filter(
    (a) =>
      a.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.adjustmentNumber.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination calculations
  const getPaginatedData = <T,>(data: T[], page: number, perPage: number) => {
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    return data.slice(startIndex, endIndex);
  };

  const getTotalPages = (dataLength: number, perPage: number) => {
    return Math.ceil(dataLength / perPage) || 1;
  };

  // Reset page when search changes
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setProductsPage(1);
    setCategoriesPage(1);
    setSuppliersPage(1);
    setWarehousesPage(1);
    setMovementsPage(1);
    setTransfersPage(1);
    setAdjustmentsPage(1);
  };

  // Reset page when tab changes
  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setProductsPage(1);
    setCategoriesPage(1);
    setSuppliersPage(1);
    setWarehousesPage(1);
    setMovementsPage(1);
    setTransfersPage(1);
    setAdjustmentsPage(1);
  };

  // Paginated data
  const paginatedProducts = getPaginatedData(
    filteredProducts,
    productsPage,
    itemsPerPage
  );
  const paginatedCategories = getPaginatedData(
    filteredCategories,
    categoriesPage,
    itemsPerPage
  );
  const paginatedSuppliers = getPaginatedData(
    filteredSuppliers,
    suppliersPage,
    itemsPerPage
  );
  const paginatedWarehouses = getPaginatedData(
    filteredWarehouses,
    warehousesPage,
    itemsPerPage
  );
  const paginatedMovements = getPaginatedData(
    filteredMovements,
    movementsPage,
    itemsPerPage
  );
  const paginatedTransfers = getPaginatedData(
    filteredTransfers,
    transfersPage,
    itemsPerPage
  );
  const paginatedAdjustments = getPaginatedData(
    filteredAdjustments,
    adjustmentsPage,
    itemsPerPage
  );

  // Delete handlers
  const handleDelete = (
    id: string,
    type:
      | "product"
      | "category"
      | "supplier"
      | "warehouse"
      | "movement"
      | "transfer"
      | "adjustment",
    name: string
  ) => {
    setConfirmModal({ isOpen: true, type, id, name });
  };

  const confirmDelete = () => {
    const { type, id, name } = confirmModal;
    try {
      if (type === "product") {
        setProducts(products.filter((p) => p.id !== id));
        success("Product Deleted", `${name} has been removed from the system.`);
      } else if (type === "category") {
        setCategories(categories.filter((c) => c.id !== id));
        success("Category Deleted", `${name} category has been removed.`);
      } else if (type === "supplier") {
        setSuppliers(suppliers.filter((s) => s.id !== id));
        success("Supplier Deleted", `${name} supplier has been removed.`);
      } else if (type === "warehouse") {
        setWarehouses(warehouses.filter((w) => w.id !== id));
        success("Warehouse Deleted", `${name} warehouse has been removed.`);
      } else if (type === "movement") {
        setStockMovements(stockMovements.filter((m) => m.id !== id));
        success("Stock Movement Deleted", `Stock movement has been removed.`);
      } else if (type === "transfer") {
        setStockTransfers(stockTransfers.filter((t) => t.id !== id));
        success("Stock Transfer Deleted", `Stock transfer has been removed.`);
      } else if (type === "adjustment") {
        setStockAdjustments(stockAdjustments.filter((a) => a.id !== id));
        success(
          "Stock Adjustment Deleted",
          `Stock adjustment has been removed.`
        );
      }
    } catch (err) {
      error("Delete Failed", "Failed to delete item. Please try again.");
    }
    setConfirmModal({ isOpen: false, type: "product", id: "", name: "" });
  };

  // Save handlers
  const handleSaveProduct = (
    productData: Omit<Product, "id" | "createdAt" | "updatedAt">
  ) => {
    if (selectedProduct) {
      setProducts(
        products.map((p) =>
          p.id === selectedProduct.id
            ? {
                ...selectedProduct,
                ...productData,
                updatedAt: new Date().toISOString(),
              }
            : p
        )
      );
      success("Product Updated", "Product has been updated successfully.");
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        ...productData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setProducts([...products, newProduct]);
      success("Product Created", "Product has been created successfully.");
    }
    setIsProductFormOpen(false);
    setSelectedProduct(null);
  };

  const handleSaveCategory = (
    categoryData: Omit<
      Category,
      "id" | "productCount" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedCategory) {
      setCategories(
        categories.map((c) =>
          c.id === selectedCategory.id
            ? {
                ...selectedCategory,
                ...categoryData,
                updatedAt: new Date().toISOString(),
              }
            : c
        )
      );
      success("Category Updated", "Category has been updated successfully.");
    } else {
      const newCategory: Category = {
        id: Date.now().toString(),
        ...categoryData,
        productCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCategories([...categories, newCategory]);
      success("Category Created", "Category has been created successfully.");
    }
    setIsCategoryFormOpen(false);
    setSelectedCategory(null);
  };

  const handleSaveSupplier = (
    supplierData: Omit<
      Supplier,
      "id" | "totalOrders" | "totalSpent" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedSupplier) {
      setSuppliers(
        suppliers.map((s) =>
          s.id === selectedSupplier.id
            ? {
                ...selectedSupplier,
                ...supplierData,
                updatedAt: new Date().toISOString(),
              }
            : s
        )
      );
      success("Supplier Updated", "Supplier has been updated successfully.");
    } else {
      const newSupplier: Supplier = {
        id: Date.now().toString(),
        ...supplierData,
        totalOrders: 0,
        totalSpent: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setSuppliers([...suppliers, newSupplier]);
      success("Supplier Created", "Supplier has been created successfully.");
    }
    setIsSupplierFormOpen(false);
    setSelectedSupplier(null);
  };

  const handleSaveMovement = (
    movementData: Omit<StockMovement, "id" | "createdAt">
  ) => {
    if (selectedMovement) {
      setStockMovements(
        stockMovements.map((m) =>
          m.id === selectedMovement.id
            ? { ...selectedMovement, ...movementData }
            : m
        )
      );
      // Update product stock
      const product = products.find((p) => p.id === movementData.productId);
      if (product) {
        setProducts(
          products.map((p) =>
            p.id === movementData.productId
              ? {
                  ...p,
                  stock: movementData.newStock,
                  updatedAt: new Date().toISOString(),
                }
              : p
          )
        );
      }
      success(
        "Stock Movement Updated",
        "Stock movement has been updated successfully."
      );
    } else {
      const newMovement: StockMovement = {
        id: Date.now().toString(),
        ...movementData,
        createdAt: new Date().toISOString(),
      };
      setStockMovements([...stockMovements, newMovement]);
      // Update product stock
      const product = products.find((p) => p.id === movementData.productId);
      if (product) {
        setProducts(
          products.map((p) =>
            p.id === movementData.productId
              ? {
                  ...p,
                  stock: movementData.newStock,
                  updatedAt: new Date().toISOString(),
                }
              : p
          )
        );
      }
      success(
        "Stock Movement Recorded",
        "Stock movement has been recorded successfully."
      );
    }
    setIsMovementFormOpen(false);
    setSelectedMovement(null);
  };

  const handleSaveTransfer = (
    transferData: Omit<
      StockTransfer,
      "id" | "transferNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedTransfer) {
      setStockTransfers(
        stockTransfers.map((t) =>
          t.id === selectedTransfer.id
            ? {
                ...selectedTransfer,
                ...transferData,
                updatedAt: new Date().toISOString(),
              }
            : t
        )
      );
      success(
        "Stock Transfer Updated",
        "Stock transfer has been updated successfully."
      );
    } else {
      const newTransfer: StockTransfer = {
        id: Date.now().toString(),
        transferNumber: `TRF-${new Date().getFullYear()}-${String(
          Math.floor(Math.random() * 10000)
        ).padStart(4, "0")}`,
        ...transferData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setStockTransfers([...stockTransfers, newTransfer]);
      success(
        "Stock Transfer Created",
        "Stock transfer has been created successfully."
      );
    }
    setIsTransferFormOpen(false);
    setSelectedTransfer(null);
  };

  const handleSaveAdjustment = (
    adjustmentData: Omit<
      StockAdjustment,
      "id" | "adjustmentNumber" | "createdAt" | "updatedAt"
    >
  ) => {
    if (selectedAdjustment) {
      setStockAdjustments(
        stockAdjustments.map((a) =>
          a.id === selectedAdjustment.id
            ? {
                ...selectedAdjustment,
                ...adjustmentData,
                updatedAt: new Date().toISOString(),
              }
            : a
        )
      );
      // Update product stock
      const product = products.find((p) => p.id === adjustmentData.productId);
      if (product && adjustmentData.status === "approved") {
        setProducts(
          products.map((p) =>
            p.id === adjustmentData.productId
              ? {
                  ...p,
                  stock: adjustmentData.newStock,
                  updatedAt: new Date().toISOString(),
                }
              : p
          )
        );
      }
      success(
        "Stock Adjustment Updated",
        "Stock adjustment has been updated successfully."
      );
    } else {
      const newAdjustment: StockAdjustment = {
        id: Date.now().toString(),
        adjustmentNumber: `ADJ-${new Date().getFullYear()}-${String(
          Math.floor(Math.random() * 10000)
        ).padStart(4, "0")}`,
        ...adjustmentData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setStockAdjustments([...stockAdjustments, newAdjustment]);
      // Update product stock if approved
      if (adjustmentData.status === "approved") {
        const product = products.find((p) => p.id === adjustmentData.productId);
        if (product) {
          setProducts(
            products.map((p) =>
              p.id === adjustmentData.productId
                ? {
                    ...p,
                    stock: adjustmentData.newStock,
                    updatedAt: new Date().toISOString(),
                  }
                : p
            )
          );
        }
      }
      success(
        "Stock Adjustment Created",
        "Stock adjustment has been created successfully."
      );
    }
    setIsAdjustmentFormOpen(false);
    setSelectedAdjustment(null);
  };

  // Edit handlers
  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsProductFormOpen(true);
  };

  const handleEditCategory = (category: Category) => {
    setSelectedCategory(category);
    setIsCategoryFormOpen(true);
  };

  const handleEditSupplier = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setIsSupplierFormOpen(true);
  };

  const handleEditMovement = (movement: StockMovement) => {
    setSelectedMovement(movement);
    setIsMovementFormOpen(true);
  };

  const handleEditTransfer = (transfer: StockTransfer) => {
    setSelectedTransfer(transfer);
    setIsTransferFormOpen(true);
  };

  const handleEditAdjustment = (adjustment: StockAdjustment) => {
    setSelectedAdjustment(adjustment);
    setIsAdjustmentFormOpen(true);
  };

  // Stats
  const getStats = () => {
    const totalProducts = products.length;
    const totalValue = products.reduce((sum, p) => sum + p.cost * p.stock, 0);
    const lowStockCount = lowStockProducts.length;
    const totalCategories = categories.length;
    const totalSuppliers = suppliers.length;
    const totalWarehouses = warehouses.length;
    return {
      totalProducts,
      totalValue,
      lowStockCount,
      totalCategories,
      totalSuppliers,
      totalWarehouses,
    };
  };

  const stats = getStats();

  return (
    <div className="space-y-6 mt-6">
      {/* Header with Stats */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg shadow-lg p-6 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">{t("inventory.title")}</h1>
            <p className="text-primary-100 mt-1">{t("inventory.subtitle")}</p>
          </div>
          {activeTab === "products" && (
            <Button
              variant="secondary"
              className="bg-white text-primary-600 hover:bg-primary-50"
              onClick={() => {
                setSelectedProduct(null);
                setIsProductFormOpen(true);
              }}
            >
              <Plus size={20} />
              {t("inventory.addProduct")}
            </Button>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">
                  {t("inventory.products")}
                </p>
                <p className="text-2xl font-bold mt-1">{stats.totalProducts}</p>
              </div>
              <Package className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">
                  {t("common.total")} {t("common.value")}
                </p>
                <p className="text-2xl font-bold mt-1">
                  ${Math.round(stats.totalValue).toLocaleString()}
                </p>
              </div>
              <DollarSign className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">
                  {t("inventory.lowStock")}
                </p>
                <p className="text-2xl font-bold mt-1">{stats.lowStockCount}</p>
              </div>
              <AlertTriangle className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">
                  {t("inventory.categories")}
                </p>
                <p className="text-2xl font-bold mt-1">
                  {stats.totalCategories}
                </p>
              </div>
              <ShoppingBag className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">
                  {t("inventory.suppliers")}
                </p>
                <p className="text-2xl font-bold mt-1">
                  {stats.totalSuppliers}
                </p>
              </div>
              <Building2 className="text-primary-200" size={32} />
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-primary-100 text-sm">
                  {t("inventory.warehouses")}
                </p>
                <p className="text-2xl font-bold mt-1">
                  {stats.totalWarehouses}
                </p>
              </div>
              <WarehouseIcon className="text-primary-200" size={32} />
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
                  {tab.count !== undefined && (
                    <span className="ml-1 px-2 py-0.5 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                      {tab.count}
                    </span>
                  )}
                  {tab.id === "alerts" && lowStockProducts.length > 0 && (
                    <span className="ml-1 px-2 py-0.5 text-xs bg-red-500 text-white rounded-full">
                      {lowStockProducts.length}
                    </span>
                  )}
                </button>
              );
            })}
          </TabSlider>
        </div>

        {/* Content */}
        {activeTab === "products" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("inventory.searchProducts")}
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedProduct(null);
                  setIsProductFormOpen(true);
                }}
              >
                <Plus size={18} />
                {t("inventory.addProduct")}
              </Button>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-12">
                <Package className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 dark:text-gray-400">
                  {t("inventory.noProducts")}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-12 h-12 rounded-lg bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center flex-shrink-0">
                          <Package
                            className="text-primary-600 dark:text-primary-400"
                            size={24}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
                            {product.name}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {t("inventory.sku")}: {product.sku}
                          </p>
                          {product.barcode && (
                            <p className="text-xs text-gray-400 dark:text-gray-500">
                              {t("inventory.barcode")}: {product.barcode}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                          title={t("inventory.editProduct")}
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() =>
                            handleDelete(product.id, "product", product.name)
                          }
                          className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                          title={t("inventory.deleteProduct")}
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    {product.description && (
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                        {product.description}
                      </p>
                    )}

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          {t("inventory.category")}:
                        </span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {product.category}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          {t("inventory.supplier")}:
                        </span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {product.supplier}
                        </span>
                      </div>
                      {product.brand && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            {t("inventory.brand")}:
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {product.brand}
                          </span>
                        </div>
                      )}
                      {product.model && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            {t("inventory.model")}:
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {product.model}
                          </span>
                        </div>
                      )}
                      {product.location && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600 dark:text-gray-400">
                            {t("inventory.location")}:
                          </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {product.location}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-4 mb-3">
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign
                          size={14}
                          className="text-gray-500 dark:text-gray-400"
                        />
                        <span className="text-gray-900 dark:text-white font-medium">
                          ${product.price.toFixed(2)}
                        </span>
                        <span className="text-gray-500 dark:text-gray-400 text-xs">
                          ({t("inventory.costPrice")}: $
                          {product.cost.toFixed(2)})
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Box
                          size={14}
                          className="text-gray-500 dark:text-gray-400"
                        />
                        <span className="text-gray-900 dark:text-white font-medium">
                          {product.stock} {product.unit}
                        </span>
                      </div>
                    </div>

                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          product.stock > product.minStock * 2
                            ? "bg-green-500"
                            : product.stock > product.minStock
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{
                          width: `${Math.min(
                            (product.stock /
                              (product.maxStock || product.minStock * 3)) *
                              100,
                            100
                          )}%`,
                        }}
                      ></div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
                      <span>
                        {t("inventory.minStock")}: {product.minStock}
                      </span>
                      {product.maxStock && (
                        <span>
                          {t("inventory.maxStock")}: {product.maxStock}
                        </span>
                      )}
                      <span>
                        {t("inventory.reorderPoint")}: {product.reorderPoint}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          product.status === "in_stock"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : product.status === "low_stock"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            : product.status === "out_of_stock"
                            ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                            : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {product.status === "in_stock"
                          ? t("inventory.inStock")
                          : product.status === "low_stock"
                          ? t("inventory.lowStock")
                          : product.status === "out_of_stock"
                          ? t("inventory.outOfStock")
                          : t("inventory.discontinued")}
                      </span>
                      {product.trackSerial && (
                        <span className="px-2 py-1 text-xs bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full">
                          Serial Tracked
                        </span>
                      )}
                      {product.trackBatch && (
                        <span className="px-2 py-1 text-xs bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 rounded-full">
                          Batch Tracked
                        </span>
                      )}
                      {product.warrantyPeriod && (
                        <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 rounded-full">
                          {product.warrantyPeriod}m{" "}
                          {t("inventory.warrantyPeriod")}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "categories" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("inventory.searchCategories")}
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedCategory(null);
                  setIsCategoryFormOpen(true);
                }}
              >
                <Plus size={18} />
                {t("common.add")} {t("inventory.categories")}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginatedCategories.map((category) => (
                <div
                  key={category.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
                        <ShoppingBag
                          className="text-purple-600 dark:text-purple-400"
                          size={20}
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {category.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Code: {category.code}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditCategory(category)}
                        className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() =>
                          handleDelete(category.id, "category", category.name)
                        }
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  {category.description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      {category.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      {category.productCount} products
                    </span>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        category.status === "active"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {category.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            {filteredCategories.length > itemsPerPage && (
              <Pagination
                currentPage={categoriesPage}
                totalPages={getTotalPages(
                  filteredCategories.length,
                  itemsPerPage
                )}
                onPageChange={setCategoriesPage}
                itemsPerPage={itemsPerPage}
                totalItems={filteredCategories.length}
                showItemsPerPage={true}
                onItemsPerPageChange={setItemsPerPage}
              />
            )}
          </div>
        )}

        {activeTab === "suppliers" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("inventory.searchSuppliers")}
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedSupplier(null);
                  setIsSupplierFormOpen(true);
                }}
              >
                <Plus size={18} />
                {t("common.add")} {t("inventory.suppliers")}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginatedSuppliers.map((supplier) => (
                <div
                  key={supplier.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                        <Building2
                          className="text-blue-600 dark:text-blue-400"
                          size={20}
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {supplier.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {supplier.code}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditSupplier(supplier)}
                        className="p-2 text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors"
                      >
                        <Edit size={18} />
                      </button>
                      <button
                        onClick={() =>
                          handleDelete(supplier.id, "supplier", supplier.name)
                        }
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Email:</span>
                      <span>{supplier.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="font-medium">Phone:</span>
                      <span>{supplier.phone}</span>
                    </div>
                    {supplier.contactPerson && (
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Contact:</span>
                        <span>{supplier.contactPerson}</span>
                      </div>
                    )}
                    {supplier.paymentTerms && (
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Terms:</span>
                        <span>{supplier.paymentTerms}</span>
                      </div>
                    )}
                    {supplier.rating && (
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-600 dark:text-gray-400 font-medium">
                          Rating:
                        </span>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <span
                              key={i}
                              className={`text-sm ${
                                i < Math.floor(supplier.rating || 0)
                                  ? "text-yellow-400"
                                  : "text-gray-300 dark:text-gray-600"
                              }`}
                            >
                              ★
                            </span>
                          ))}
                          <span className="text-gray-600 dark:text-gray-400 ml-1">
                            ({supplier.rating?.toFixed(1)})
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      {supplier.totalOrders} orders
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      ${supplier.totalSpent.toLocaleString()} spent
                    </span>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full ${
                        supplier.status === "active"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {supplier.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            {filteredSuppliers.length > itemsPerPage && (
              <Pagination
                currentPage={suppliersPage}
                totalPages={getTotalPages(
                  filteredSuppliers.length,
                  itemsPerPage
                )}
                onPageChange={setSuppliersPage}
                itemsPerPage={itemsPerPage}
                totalItems={filteredSuppliers.length}
                showItemsPerPage={true}
                onItemsPerPageChange={setItemsPerPage}
              />
            )}
          </div>
        )}

        {activeTab === "warehouses" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("inventory.searchWarehouses")}
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginatedWarehouses.map((warehouse) => (
                <div
                  key={warehouse.id}
                  className="border border-gray-200 dark:border-gray-700 rounded-lg p-5 hover:shadow-lg transition-all duration-200 bg-white dark:bg-gray-800"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/20 flex items-center justify-center">
                        <WarehouseIcon
                          className="text-indigo-600 dark:text-indigo-400"
                          size={20}
                        />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {warehouse.name}
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {warehouse.code}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        handleDelete(warehouse.id, "warehouse", warehouse.name)
                      }
                      className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <div className="space-y-2">
                    {warehouse.address && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {warehouse.address}
                        {warehouse.city && `, ${warehouse.city}`}
                        {warehouse.state && `, ${warehouse.state}`}
                        {warehouse.zipCode && ` ${warehouse.zipCode}`}
                      </p>
                    )}
                    {warehouse.manager && (
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <span className="font-medium">Manager:</span>
                        <span>{warehouse.manager}</span>
                      </div>
                    )}
                    {warehouse.capacity && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">
                          Capacity:
                        </span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {warehouse.currentStock || 0} / {warehouse.capacity}
                        </span>
                      </div>
                    )}
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-primary-500 h-2 rounded-full transition-all"
                        style={{
                          width: `${
                            warehouse.capacity && warehouse.currentStock
                              ? (warehouse.currentStock / warehouse.capacity) *
                                100
                              : 0
                          }%`,
                        }}
                      ></div>
                    </div>
                    <span
                      className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                        warehouse.status === "active"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                          : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                      }`}
                    >
                      {warehouse.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            {filteredWarehouses.length > itemsPerPage && (
              <Pagination
                currentPage={warehousesPage}
                totalPages={getTotalPages(
                  filteredWarehouses.length,
                  itemsPerPage
                )}
                onPageChange={setWarehousesPage}
                itemsPerPage={itemsPerPage}
                totalItems={filteredWarehouses.length}
                showItemsPerPage={true}
                onItemsPerPageChange={setItemsPerPage}
              />
            )}
          </div>
        )}

        {activeTab === "movements" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("inventory.searchMovements")}
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedMovement(null);
                  setIsMovementFormOpen(true);
                }}
              >
                <Plus size={18} />
                {t("inventory.recordStockMovement")}
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("common.date")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.product")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.movementType")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.quantity")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.previousStock")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.newStock")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.reference")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("common.actions")}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {paginatedMovements.map((movement) => (
                    <tr
                      key={movement.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {new Date(movement.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {movement.productName}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {movement.productSku}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            movement.movementType === "in"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : movement.movementType === "out"
                              ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                              : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          }`}
                        >
                          {movement.movementType === "in"
                            ? t("inventory.stockIn")
                            : movement.movementType === "out"
                            ? t("inventory.stockOut")
                            : t("inventory.adjustment")}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {movement.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {movement.previousStock}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-600 dark:text-primary-400">
                        {movement.newStock}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {movement.reference || "-"}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditMovement(movement)}
                            className="text-primary-600 hover:text-primary-900 dark:text-primary-400"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                movement.id,
                                "movement",
                                movement.productName
                              )
                            }
                            className="text-red-600 hover:text-red-900 dark:text-red-400"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredMovements.length > itemsPerPage && (
                <Pagination
                  currentPage={movementsPage}
                  totalPages={getTotalPages(
                    filteredMovements.length,
                    itemsPerPage
                  )}
                  onPageChange={setMovementsPage}
                  itemsPerPage={itemsPerPage}
                  totalItems={filteredMovements.length}
                  showItemsPerPage={true}
                  onItemsPerPageChange={setItemsPerPage}
                />
              )}
            </div>
          </div>
        )}

        {activeTab === "transfers" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("inventory.searchTransfers")}
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedTransfer(null);
                  setIsTransferFormOpen(true);
                }}
              >
                <Plus size={18} />
                {t("inventory.createStockTransfer")}
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.transferNumber")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.product")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.quantity")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.fromWarehouse")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.toWarehouse")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.status")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("common.actions")}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {paginatedTransfers.map((transfer) => (
                    <tr
                      key={transfer.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {transfer.transferNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {transfer.productName}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {transfer.productSku}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {transfer.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {transfer.fromWarehouseName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {transfer.toWarehouseName}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            transfer.status === "completed"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : transfer.status === "in_transit"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              : transfer.status === "pending"
                              ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                              : "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300"
                          }`}
                        >
                          {transfer.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditTransfer(transfer)}
                            className="text-primary-600 hover:text-primary-900 dark:text-primary-400"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                transfer.id,
                                "transfer",
                                transfer.transferNumber
                              )
                            }
                            className="text-red-600 hover:text-red-900 dark:text-red-400"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredTransfers.length > itemsPerPage && (
                <Pagination
                  currentPage={transfersPage}
                  totalPages={getTotalPages(
                    filteredTransfers.length,
                    itemsPerPage
                  )}
                  onPageChange={setTransfersPage}
                  itemsPerPage={itemsPerPage}
                  totalItems={filteredTransfers.length}
                  showItemsPerPage={true}
                  onItemsPerPageChange={setItemsPerPage}
                />
              )}
            </div>
          </div>
        )}

        {activeTab === "adjustments" && (
          <div className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={20}
                />
                <input
                  type="text"
                  placeholder={t("inventory.searchAdjustments")}
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  className="pl-10 pr-4 py-2.5 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                />
              </div>
              <Button
                variant="primary"
                onClick={() => {
                  setSelectedAdjustment(null);
                  setIsAdjustmentFormOpen(true);
                }}
              >
                <Plus size={18} />
                {t("inventory.createStockAdjustment")}
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.adjustmentNumber")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.product")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.adjustmentType")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.quantity")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.previousStock")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.newStock")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.reason")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("inventory.status")}
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">
                      {t("common.actions")}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {paginatedAdjustments.map((adjustment) => (
                    <tr
                      key={adjustment.id}
                      className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                        {adjustment.adjustmentNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {adjustment.productName}
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {adjustment.productSku}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            adjustment.adjustmentType === "increase"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : adjustment.adjustmentType === "decrease"
                              ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                              : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          }`}
                        >
                          {adjustment.adjustmentType === "increase"
                            ? t("inventory.increaseStock")
                            : adjustment.adjustmentType === "decrease"
                            ? t("inventory.decreaseStock")
                            : t("inventory.setStock")}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {adjustment.quantity}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                        {adjustment.previousStock}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-primary-600 dark:text-primary-400">
                        {adjustment.newStock}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                        {adjustment.reason}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-semibold rounded-full ${
                            adjustment.status === "approved"
                              ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                              : adjustment.status === "pending"
                              ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                              : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                          }`}
                        >
                          {adjustment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEditAdjustment(adjustment)}
                            className="text-primary-600 hover:text-primary-900 dark:text-primary-400"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() =>
                              handleDelete(
                                adjustment.id,
                                "adjustment",
                                adjustment.adjustmentNumber
                              )
                            }
                            className="text-red-600 hover:text-red-900 dark:text-red-400"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredAdjustments.length > itemsPerPage && (
                <Pagination
                  currentPage={adjustmentsPage}
                  totalPages={getTotalPages(
                    filteredAdjustments.length,
                    itemsPerPage
                  )}
                  onPageChange={setAdjustmentsPage}
                  itemsPerPage={itemsPerPage}
                  totalItems={filteredAdjustments.length}
                  showItemsPerPage={true}
                  onItemsPerPageChange={setItemsPerPage}
                />
              )}
            </div>
          </div>
        )}

        {activeTab === "alerts" && (
          <div className="p-6">
            {lowStockProducts.length > 0 ? (
              <div className="space-y-4">
                {lowStockProducts.map((product) => (
                  <div
                    key={product.id}
                    className="border border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <AlertTriangle
                          className="text-yellow-600 dark:text-yellow-400"
                          size={24}
                        />
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white">
                            {product.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            SKU: {product.sku} | Current Stock: {product.stock}{" "}
                            | Min Stock: {product.minStock} | Reorder Point:{" "}
                            {product.reorderPoint}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            Supplier: {product.supplier} | Reorder Quantity:{" "}
                            {product.reorderQuantity}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // TODO: Create purchase order
                            success(
                              "Info",
                              "Purchase order creation will be implemented soon"
                            );
                          }}
                        >
                          Create PO
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => {
                            setSelectedProduct(product);
                            setIsProductFormOpen(true);
                          }}
                        >
                          View Product
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <AlertTriangle
                  className="mx-auto text-gray-400 mb-4"
                  size={48}
                />
                <p className="text-gray-600 dark:text-gray-400">
                  No stock alerts at this time
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Forms */}
      <ProductForm
        isOpen={isProductFormOpen}
        onClose={() => {
          setIsProductFormOpen(false);
          setSelectedProduct(null);
        }}
        product={selectedProduct}
        onSave={handleSaveProduct}
        categories={categories.map((c) => ({ id: c.id, name: c.name }))}
        suppliers={suppliers.map((s) => ({ id: s.id, name: s.name }))}
        warehouses={warehouses.map((w) => ({ id: w.id, name: w.name }))}
      />

      <CategoryForm
        isOpen={isCategoryFormOpen}
        onClose={() => {
          setIsCategoryFormOpen(false);
          setSelectedCategory(null);
        }}
        category={selectedCategory}
        onSave={handleSaveCategory}
        categories={categories}
      />

      <SupplierForm
        isOpen={isSupplierFormOpen}
        onClose={() => {
          setIsSupplierFormOpen(false);
          setSelectedSupplier(null);
        }}
        supplier={selectedSupplier}
        onSave={handleSaveSupplier}
      />

      <StockMovementForm
        isOpen={isMovementFormOpen}
        onClose={() => {
          setIsMovementFormOpen(false);
          setSelectedMovement(null);
        }}
        movement={selectedMovement}
        onSave={handleSaveMovement}
        products={products.map((p) => ({
          id: p.id,
          name: p.name,
          sku: p.sku,
          stock: p.stock,
        }))}
        warehouses={warehouses.map((w) => ({ id: w.id, name: w.name }))}
      />

      <StockTransferForm
        isOpen={isTransferFormOpen}
        onClose={() => {
          setIsTransferFormOpen(false);
          setSelectedTransfer(null);
        }}
        transfer={selectedTransfer}
        onSave={handleSaveTransfer}
        products={products.map((p) => ({
          id: p.id,
          name: p.name,
          sku: p.sku,
          stock: p.stock,
        }))}
        warehouses={warehouses.map((w) => ({ id: w.id, name: w.name }))}
      />

      <StockAdjustmentForm
        isOpen={isAdjustmentFormOpen}
        onClose={() => {
          setIsAdjustmentFormOpen(false);
          setSelectedAdjustment(null);
        }}
        adjustment={selectedAdjustment}
        onSave={handleSaveAdjustment}
        products={products.map((p) => ({
          id: p.id,
          name: p.name,
          sku: p.sku,
          stock: p.stock,
        }))}
        warehouses={warehouses.map((w) => ({ id: w.id, name: w.name }))}
      />

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={() =>
          setConfirmModal({ isOpen: false, type: "product", id: "", name: "" })
        }
        onConfirm={confirmDelete}
        title="Confirm Delete"
        message={`Are you sure you want to delete ${confirmModal.name}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
      />
    </div>
  );
};
