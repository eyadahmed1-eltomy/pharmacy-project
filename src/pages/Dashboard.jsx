import StatCard from "../components/StatCard";
import SalesChart from "../components/SalesChart";
import MedicineList from "../components/MedicineList";
import RecentTransactions from "../components/RecentTransactions";
import {
  DollarSign,
  Package,
  AlertTriangle,
  TrendingUp,
  Zap,
  Plus,
} from "lucide-react";
import { Link } from "react-router-dom";
import { dashboardStats } from "../data/mockData";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Page Title + Quick Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-gray-400 mt-1">مرحباً بك في لوحة التحكم</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/sales"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
          >
            <Zap size={16} />
            بيع سريع
          </Link>
          <Link
            to="/medicines"
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass glass-hover text-gray-300 font-medium text-sm transition-all"
          >
            <Plus size={16} />
            إضافة دواء
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="إجمالي المبيعات"
          value={`$${dashboardStats.totalSales.toLocaleString()}`}
          icon={DollarSign}
          color="blue"
          trend={12}
        />
        <StatCard
          title="الأدوية المتاحة"
          value={dashboardStats.totalMedicines}
          icon={Package}
          color="teal"
        />
        <StatCard
          title="مخزون منخفض"
          value={dashboardStats.lowStock}
          icon={AlertTriangle}
          color="orange"
        />
        <StatCard
          title="أرباح الشهر"
          value={`$${dashboardStats.monthlyProfit.toLocaleString()}`}
          icon={TrendingUp}
          color="purple"
          trend={-8}
        />
      </div>

      {/* Charts + Medicine List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[350px]">
          <SalesChart />
        </div>
        <div className="lg:col-span-1 h-[350px]">
          <MedicineList />
        </div>
      </div>

      {/* Recent Transactions */}
      <RecentTransactions />
    </div>
  );
};

export default Dashboard;
