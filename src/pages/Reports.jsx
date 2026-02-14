import { useState } from "react";
import PageHeader from "../components/PageHeader";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { monthlySalesChart, medicines } from "../data/mockData";
import { Download, FileSpreadsheet } from "lucide-react";
import clsx from "clsx";

const tabs = [
  { key: "sales", label: "المبيعات" },
  { key: "profit", label: "الأرباح" },
  { key: "expiry", label: "الصلاحية" },
  { key: "stock", label: "المخزون" },
];

const COLORS = [
  "#14b8a6",
  "#3b82f6",
  "#8b5cf6",
  "#f97316",
  "#ef4444",
  "#06b6d4",
];

const Reports = () => {
  const [activeTab, setActiveTab] = useState("sales");

  const categoryData = Object.entries(
    medicines.reduce((acc, m) => {
      acc[m.category] = (acc[m.category] || 0) + m.stock;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value }));

  return (
    <div>
      <PageHeader title="Reports" subtitle="التقارير والإحصائيات">
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass glass-hover text-gray-300 font-medium text-sm transition-all">
          <Download size={16} /> Export PDF
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl glass glass-hover text-gray-300 font-medium text-sm transition-all">
          <FileSpreadsheet size={16} /> Export Excel
        </button>
      </PageHeader>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={clsx(
              "px-5 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
              activeTab === tab.key
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                : "glass text-gray-400 hover:text-white",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-4">
            {activeTab === "sales"
              ? "المبيعات"
              : activeTab === "profit"
                ? "الأرباح"
                : activeTab === "stock"
                  ? "الصلاحية"
                  : "المخزون"}
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySalesChart}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.05)"
                  vertical={false}
                  // style={{margin:100}}
                />
                <XAxis
                  dataKey="name"
                  stroke="#94a3b8"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={12}
                  tickLine={false}
                  axisLine={true}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#1e293b",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Bar
                  dataKey={activeTab === "profit" ? "profit" : "sales"}
                  fill="#2EC4B6"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="glass p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-4">
            توزيع الدواء
          </h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                  labelLine={true}
                  
                >
                  {categoryData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    borderColor: "#1e293b",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
