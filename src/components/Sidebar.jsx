import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import clsx from "clsx";
import {
  LayoutDashboard,
  Pill,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  FileText,
  AlertTriangle,
  PackageMinus,
  Truck,
  UserCheck,
  ChevronDown,
  Shield,
} from "lucide-react";

const navSections = [
  {
    name: "Dashboard",
    nameAr: "لوحة التحكم",
    path: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Medicines",
    nameAr: "الأدوية",
    icon: Pill,
    children: [
      { name: "All Medicines", nameAr: "كل الأدوية", path: "/medicines" },
      {
        name: "Expiry Tracker",
        nameAr: "تتبع الصلاحية",
        path: "/medicines/expiry",
      },
      {
        name: "Low Stock",
        nameAr: "مخزون منخفض",
        path: "/medicines/low-stock",
      },
    ],
  },
  {
    name: "Sales",
    nameAr: "المبيعات",
    icon: ShoppingCart,
    children: [
      { name: "POS", nameAr: "نقطة البيع", path: "/sales" },
      { name: "Sales History", nameAr: "سجل المبيعات", path: "/sales/history" },
    ],
  },
  {
    name: "Inventory",
    nameAr: "المخزون",
    icon: Package,
    children: [
      { name: "Stock Overview", nameAr: "نظرة عامة", path: "/stock" },
      { name: "Suppliers", nameAr: "الموردين", path: "/inventory/suppliers" },
      {
        name: "Purchase Invoice",
        nameAr: "فاتورة شراء",
        path: "/purchase-invoice",
      },
    ],
  },
  {
    name: "Customers",
    nameAr: "العملاء",
    path: "/customers",
    icon: UserCheck,
  },
  {
    name: "Invoices",
    nameAr: "الفواتير",
    path: "/invoice",
    icon: FileText,
  },
  {
    name: "Reports",
    nameAr: "التقارير",
    path: "/reports",
    icon: BarChart3,
  },
  {
    name: "Users",
    nameAr: "المستخدمين",
    path: "/users",
    icon: Shield,
  },
  {
    name: "Settings",
    nameAr: "الإعدادات",
    path: "/settings",
    icon: Settings,
  },
];

const Sidebar = () => {
  const location = useLocation();
  const [openSections, setOpenSections] = useState({});

  const toggle = (name) =>
    setOpenSections((prev) => ({ ...prev, [name]: !prev[name] }));

  const isChildActive = (section) =>
    section.children?.some((c) => location.pathname === c.path);

  return (
    <aside className="w-64 h-screen shrink-0 glass flex flex-col transition-all duration-300">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3 border-b border-white/5">
        <div className="w-9 h-9 rounded-xl bg-linear-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <span className="text-white font-bold text-lg">+</span>
        </div>
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-cyan-400 to-blue-400">
          صيدلية أحمد خليل
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        {navSections.map((section) => {
          const Icon = section.icon;
          const hasChildren = section.children && section.children.length > 0;
          const isActive = section.path
            ? location.pathname === section.path
            : isChildActive(section);
          const isOpen = openSections[section.name] || isChildActive(section);

          if (hasChildren) {
            return (
              <div key={section.name}>
                <button
                  onClick={() => toggle(section.name)}
                  className={clsx(
                    "w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group",
                    isActive
                      ? "bg-linear-to-r from-cyan-500/15 to-blue-500/10 text-cyan-400"
                      : "text-gray-400 hover:text-white hover:bg-white/5",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={20}
                      className={clsx(
                        isActive
                          ? "text-cyan-400"
                          : "text-gray-500 group-hover:text-white",
                      )}
                    />
                    <span className="font-medium text-sm">
                      {section.nameAr}
                    </span>
                  </div>
                  <ChevronDown
                    size={16}
                    className={clsx(
                      "transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                <div
                  className={clsx(
                    "overflow-hidden transition-all duration-200",
                    isOpen ? "max-h-40 mt-1" : "max-h-0",
                  )}
                >
                  {section.children.map((child) => {
                    const childActive = location.pathname === child.path;
                    return (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={clsx(
                          "block pl-12 pr-4 py-2.5 rounded-xl text-sm transition-all duration-200",
                          childActive
                            ? "text-cyan-400 bg-cyan-500/10"
                            : "text-gray-500 hover:text-white hover:bg-white/5",
                        )}
                      >
                        {child.nameAr}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          }

          return (
            <Link
              key={section.path}
              to={section.path}
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive
                  ? "bg-linear-to-r from-cyan-500/15 to-blue-500/10 text-cyan-400 border-r-2 border-cyan-400"
                  : "text-gray-400 hover:text-white hover:bg-white/5",
              )}
            >
              <Icon
                size={20}
                className={clsx(
                  isActive
                    ? "text-cyan-400"
                    : "text-gray-500 group-hover:text-white",
                )}
              />
              <span className="font-medium text-sm">{section.nameAr}</span>
            </Link>
          );
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-white/5">
        <div className="glass p-3 rounded-xl flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-linear-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm">
            أ
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white truncate">أحمد خليل</p>
            <p className="text-xs text-gray-400">مدير النظام</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
