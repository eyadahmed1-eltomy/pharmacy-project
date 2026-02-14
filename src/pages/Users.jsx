import { useState } from "react";
import PageHeader from "../components/PageHeader";
import GlassTable from "../components/GlassTable";
import Modal from "../components/Modal";
import { users } from "../data/mockData";
import { Plus, Shield } from "lucide-react";
import clsx from "clsx";

const roleColors = {
  Admin: "bg-purple-500/20 text-purple-400",
  Pharmacist: "bg-blue-500/20 text-blue-400",
  Cashier: "bg-teal-500/20 text-teal-400",
};

const UsersPage = () => {
  const [usersList, setUsersList] = useState(users);
  const [showAdd, setShowAdd] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    pass: "",
    role: "Admin", // Default role
  });

  const columns = [
    {
      key: "name",
      label: "Name",
      sortable: true,
      render: (val) => <span className="text-white font-medium">{val}</span>,
    },
    {
      key: "email",
      label: "Email",
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "role",
      label: "Role",
      align: "center",
      render: (val) => (
        <span
          className={clsx(
            "px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1",
            roleColors[val],
          )}
        >
          <Shield size={12} /> {val}
        </span>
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
            val === "Active"
              ? "bg-green-500/20 text-green-400"
              : "bg-gray-500/20 text-gray-400",
          )}
        >
          {val}
        </span>
      ),
    },
    {
      key: "lastLogin",
      label: "Last Login",
      render: (val) => <span className="text-gray-400">{val}</span>,
    },
  ];

  function addUser(e) {
    e.preventDefault();
    const newUser = {
      id: Date.now(), // Generate a unique ID
      ...formData,
      status: "Active",
      lastLogin: new Date().toISOString().split("T")[0],
    };

    setUsersList([...usersList, newUser]);
    setShowAdd(false);
    setFormData({ name: "", email: "", pass: "", role: "Admin" }); // Reset form
  }

  return (
    <div>
      <PageHeader title="Users & Roles" subtitle="إدارة المستخدمين والصلاحيات">
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
        >
          <Plus size={16} /> إضافة مستخدم
        </button>
      </PageHeader>

      <GlassTable
        columns={columns}
        data={usersList}
        searchKey={["name", "email"]}
      />

      <Modal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        title="إضافة مستخدم جديد"
      >
        <form className="space-y-4" onSubmit={addUser}>
          {[
            {
              label: "الاسم",
              placeholder: "اسم المستخدم",
              id: "name",
              type: "text",
            },
            {
              label: "البريد الإلكتروني",
              placeholder: "email@example.com",
              type: "email",
              id: "email",
            },
            {
              label: "كلمة المرور",
              placeholder: "••••••••",
              type: "password",
              id: "pass",
            },
          ].map((f) => (
            <div key={f.label} className="flex flex-col gap-1.5">
              <label className="text-sm text-gray-400">{f.label}</label>
              <input
                type={f.type}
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
          <div className="flex flex-col gap-1.5">
            <label className="text-sm text-gray-400">الدور</label>
            <select
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50"
            >
              <option value="Admin" className="bg-slate-900">
                Admin
              </option>
              <option value="Pharmacist" className="bg-slate-900">
                Pharmacist
              </option>
              <option value="Cashier" className="bg-slate-900">
                Cashier
              </option>
            </select>
          </div>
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

export default UsersPage;
