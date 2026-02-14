import PageHeader from "../components/PageHeader";
import GlassTable from "../components/GlassTable";
import { transactions } from "../data/mockData";
import { Printer } from "lucide-react";
import clsx from "clsx";

const statusColors = {
  Completed: "bg-green-500/20 text-green-400",
  Pending: "bg-yellow-500/20 text-yellow-400",
  Refunded: "bg-red-500/20 text-red-400",
};

const Invoice = () => {
  const columns = [
    {
      key: "id",
      label: "Invoice ID",
      render: (val) => <span className="text-white font-medium">{val}</span>,
    },
    {
      key: "date",
      label: "Date",
      sortable: true,
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "customer",
      label: "Customer",
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "items",
      label: "Items",
      align: "center",
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "total",
      label: "Total",
      align: "right",
      sortable: true,
      render: (val) => (
        <span className="text-cyan-400 font-bold">${val.toFixed(2)}</span>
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
            statusColors[val],
          )}
        >
          {val}
        </span>
      ),
    },
    {
      key: "id",
      label: "",
      align: "center",
      render: () => (
        <button className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all">
          <Printer size={16} />
        </button>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Invoices" subtitle="إدارة الفواتير" />
      <GlassTable
        columns={columns}
        data={transactions}
        searchKey={["id", "customer"]}
      />
    </div>
  );
};

export default Invoice;
