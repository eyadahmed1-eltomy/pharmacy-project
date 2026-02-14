import PageHeader from "../components/PageHeader";
import GlassTable from "../components/GlassTable";
import { medicines } from "../data/mockData";
import clsx from "clsx";

const LowStock = () => {
  const lowStockItems = medicines
    .filter((m) => m.stock <= m.minStock)
    .sort((a, b) => a.stock - b.stock);

  const columns = [
    {
      key: "name",
      label: "Medicine",
      sortable: true,
      render: (val, row) => (
        <div>
          <p className="text-white font-medium">{val}</p>
          <p className="text-xs text-gray-500">{row.nameAr}</p>
        </div>
      ),
    },
    {
      key: "stock",
      label: "Current Stock",
      align: "center",
      sortable: true,
      render: (val, row) => (
        <div className="flex items-center justify-center gap-2">
          <span
            className={clsx(
              "font-bold",
              val === 0 ? "text-red-400" : "text-orange-400",
            )}
          >
            {val}
          </span>
          <span className="text-gray-500 text-xs">/ {row.minStock} min</span>
        </div>
      ),
    },
    {
      key: "supplier",
      label: "Supplier",
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "price",
      label: "Price",
      align: "right",
      render: (val) => (
        <span className="text-cyan-400 font-medium">${val.toFixed(2)}</span>
      ),
    },
    {
      key: "status",
      label: "Status",
      align: "center",
      render: (val) => (
        <span
          className={clsx(
            "px-3 py-1 rounded-full text-xs font-medium",
            val === "Out of Stock"
              ? "bg-red-500/20 text-red-400"
              : "bg-orange-500/20 text-orange-400",
          )}
        >
          {val}
        </span>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Low Stock"
        subtitle="الأدوية التي تحتاج إعادة طلب"
        backButton
      >
        <div className="glass px-4 py-2 rounded-xl">
          <span className="text-orange-400 font-bold text-lg">
            {lowStockItems.length}
          </span>
          <span className="text-gray-400 text-sm mr-2">
            {" "}
            items need reorder
          </span>
        </div>
      </PageHeader>

      <GlassTable
        columns={columns}
        data={lowStockItems}
        searchKey="name"
        emptyMessage="All medicines are well stocked! ✅"
      />
    </div>
  );
};

export default LowStock;
