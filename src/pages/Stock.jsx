import PageHeader from "../components/PageHeader";
import GlassTable from "../components/GlassTable";
import StatCard from "../components/StatCard";
import { medicines } from "../data/mockData";
import { Package, AlertTriangle, PackageX, TrendingUp } from "lucide-react";

const Stock = () => {
  const totalStock = medicines.reduce((sum, m) => sum + m.stock, 0);
  const inStock = medicines.filter((m) => m.status === "In Stock").length;
  const lowStock = medicines.filter((m) => m.status === "Low Stock").length;
  const outOfStock = medicines.filter(
    (m) => m.status === "Out of Stock",
  ).length;

  const columns = [
    {
      key: "name",
      label: "Medicine",
      sortable: true,
      render: (val, row) => (
        <div>
          <p className="text-white font-medium">{val}</p>
          <p className="text-xs text-gray-500">{row.batch}</p>
        </div>
      ),
    },
    {
      key: "category",
      label: "Category",
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "stock",
      label: "Qty",
      align: "center",
      sortable: true,
      render: (val) => <span className="text-white font-medium">{val}</span>,
    },
    {
      key: "minStock",
      label: "Min",
      align: "center",
      render: (val) => <span className="text-gray-400">{val}</span>,
    },
    {
      key: "supplier",
      label: "Supplier",
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (val) => {
        const colors = {
          "In Stock": "bg-green-500/20 text-green-400",
          "Low Stock": "bg-orange-500/20 text-orange-400",
          "Out of Stock": "bg-red-500/20 text-red-400",
        };
        return (
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${colors[val]}`}
          >
            {val}
          </span>
        );
      },
    },
  ];

  return (
    <div>
      <PageHeader title="Stock Overview" subtitle="نظرة عامة على المخزون" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="إجمالي المخزون"
          value={totalStock.toLocaleString()}
          icon={Package}
          color="blue"
        />
        <StatCard title="متاح" value={inStock} icon={TrendingUp} color="teal" />
        <StatCard
          title="منخفض"
          value={lowStock}
          icon={AlertTriangle}
          color="orange"
        />
        <StatCard
          title="نفذ"
          value={outOfStock}
          icon={PackageX}
          color="purple"
        />
      </div>

      <GlassTable
        columns={columns}
        data={medicines}
        searchKey={["name", "category", "supplier"]}
      />
    </div>
  );
};

export default Stock;
