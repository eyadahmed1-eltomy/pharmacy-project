import { useState } from "react";
import PageHeader from "../components/PageHeader";
import GlassTable from "../components/GlassTable";
import Modal from "../components/Modal";
import { customers } from "../data/mockData";
import { Plus } from "lucide-react";

const Customers = () => {
  const [customersList, setCustomersList] = useState(customers);
  const [showAdd, setShowAdd] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "" });

  const columns = [
    {
      key: "name",
      label: "Customer",
      sortable: true,
      render: (val) => <span className="text-white font-medium">{val}</span>,
    },
    {
      key: "phone",
      label: "Phone",
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "totalPurchases",
      label: "Purchases",
      align: "center",
      sortable: true,
      render: (val) => <span className="text-white font-medium">{val}</span>,
    },
    {
      key: "totalSpent",
      label: "Total Spent",
      align: "right",
      sortable: true,
      render: (val) => (
        <span className="text-cyan-400 font-bold">${val.toFixed(2)}</span>
      ),
    },
    {
      key: "lastVisit",
      label: "Last Visit",
      sortable: true,
      render: (val) => <span className="text-gray-400">{val}</span>,
    },
  ];

  const handleAddCustomer = (e) => {
    e.preventDefault();
    const newCustomer = {
      id: Date.now(),
      name: formData.name,
      phone: formData.phone,
      totalPurchases: 0,
      totalSpent: 0,
      lastVisit: new Date().toISOString().split("T")[0],
    };
    setCustomersList([...customersList, newCustomer]);
    setShowAdd(false);
    setFormData({ name: "", phone: "" });
  };

  return (
    <div>
      <PageHeader title="Customers" subtitle="إدارة العملاء">
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
        >
          <Plus size={16} /> إضافة عميل
        </button>
      </PageHeader>

      <GlassTable
        columns={columns}
        data={customersList}
        searchKey={["name", "phone"]}
      />

      <Modal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        title="إضافة عميل جديد"
      >
        <form className="space-y-4" onSubmit={handleAddCustomer}>
          {[
            { label: "الاسم", placeholder: "اسم العميل", id: "name" },
            {
              label: "رقم الهاتف",
              placeholder: "01xxxxxxxxx",
              type: "tel",
              id: "phone",
            },
          ].map((f) => (
            <div key={f.label} className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-400">{f.label}</label>
              <input
                type={f.type || "text"}
                placeholder={f.placeholder}
                value={formData[f.id]}
                onChange={(e) =>
                  setFormData({ ...formData, [f.id]: e.target.value })
                }
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50"
                required
              />
            </div>
          ))}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowAdd(false)}
              className="px-6 py-2.5 rounded-xl glass text-gray-400 text-sm font-medium"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white text-sm font-medium"
            >
              إضافة
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Customers;
