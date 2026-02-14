import { useState } from "react";
import PageHeader from "../components/PageHeader";
import GlassTable from "../components/GlassTable";
import Modal from "../components/Modal";
import { medicines, categories } from "../data/mockData";
import { Plus, Filter } from "lucide-react";
import clsx from "clsx";

const statusColors = {
  "In Stock": "bg-green-500/20 text-green-400",
  "Low Stock": "bg-orange-500/20 text-orange-400",
  "Out of Stock": "bg-red-500/20 text-red-400",
};

const Medicines = () => {
  const [medicinesList, setMedicinesList] = useState(medicines);
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [formData, setFormData] = useState({
    name: "",
    nameAr: "",
    category: "",
    price: "",
    stock: "",
    minStock: "",
    supplier: "",
    batch: "",
    expiry: "",
  });

  const filtered =
    activeCategory === "All"
      ? medicinesList
      : medicinesList.filter((m) => m.category === activeCategory);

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
      key: "category",
      label: "Category",
      sortable: true,
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "price",
      label: "Price",
      align: "right",
      sortable: true,
      render: (val) => (
        <span className="text-cyan-400 font-medium">
          ${Number(val).toFixed(2)}
        </span>
      ),
    },
    {
      key: "stock",
      label: "Stock",
      align: "center",
      sortable: true,
      render: (val) => <span className="text-white font-medium">{val}</span>,
    },
    {
      key: "expiry",
      label: "Expiry",
      sortable: true,
      render: (val) => <span className="text-gray-400">{val}</span>,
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
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const stock = parseInt(formData.stock) || 0;
    const minStock = parseInt(formData.minStock) || 0;

    let status = "In Stock";
    if (stock === 0) status = "Out of Stock";
    else if (stock <= minStock) status = "Low Stock";

    const newMedicine = {
      id: Date.now(),
      ...formData,
      price: parseFloat(formData.price) || 0,
      stock,
      minStock,
      status,
    };

    setMedicinesList([...medicinesList, newMedicine]);
    setShowAddModal(false);
    setFormData({
      name: "",
      nameAr: "",
      category: "",
      price: "",
      stock: "",
      minStock: "",
      supplier: "",
      batch: "",
      expiry: "",
    });
  };

  return (
    <div>
      <PageHeader title="Medicines" subtitle="إدارة الأدوية في الصيدلية">
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
        >
          <Plus size={16} /> إضافة دواء
        </button>
      </PageHeader>

      {/* Category Filter */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
        <Filter size={16} className="text-gray-400 shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={clsx(
              "px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap",
              activeCategory === cat
                ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/30"
                : "glass text-gray-400 hover:text-white",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <GlassTable
        columns={columns}
        data={filtered}
        searchKey={["name", "nameAr"]}
        pageSize={8}
      />

      {/* Add Medicine Modal */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="إضافة دواء جديد"
        size="lg"
      >
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {[
            {
              label: "Medicine Name",
              key: "name",
              type: "text",
              placeholder: "e.g. Paracetamol",
            },
            {
              label: "الاسم بالعربية",
              key: "nameAr",
              type: "text",
              placeholder: "مثال: باراسيتامول",
            },
            {
              label: "Category",
              key: "category",
              type: "select",
              options: categories.filter((c) => c !== "All"),
            },
            {
              label: "Price",
              key: "price",
              type: "number",
              placeholder: "0.00",
            },
            { label: "Stock", key: "stock", type: "number", placeholder: "0" },
            {
              label: "Min Stock",
              key: "minStock",
              type: "number",
              placeholder: "0",
            },
            {
              label: "Supplier",
              key: "supplier",
              type: "text",
              placeholder: "Supplier name",
            },
            {
              label: "Batch",
              key: "batch",
              type: "text",
              placeholder: "BCH-XXX",
            },
            { label: "Expiry Date", key: "expiry", type: "date" },
          ].map((field) => (
            <div key={field.key} className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-400">{field.label}</label>
              {field.type === "select" ? (
                <select
                  value={formData[field.key]}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.key]: e.target.value })
                  }
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50"
                >
                  <option value="" className="bg-slate-900">
                    Select...
                  </option>
                  {field.options.map((o) => (
                    <option key={o} value={o} className="bg-slate-900">
                      {o}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type}
                  placeholder={field.placeholder || ""}
                  value={formData[field.key]}
                  onChange={(e) =>
                    setFormData({ ...formData, [field.key]: e.target.value })
                  }
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50"
                />
              )}
            </div>
          ))}
          <div className="md:col-span-2 flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="px-6 py-2.5 rounded-xl glass text-gray-400 hover:text-white text-sm font-medium transition-colors"
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white text-sm font-medium hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
            >
              إضافة
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Medicines;
