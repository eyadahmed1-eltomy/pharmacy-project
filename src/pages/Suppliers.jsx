import { useState, useMemo } from "react";
import PageHeader from "../components/PageHeader";
import { suppliers, purchaseInvoices } from "../data/mockData";
import {
  ChevronDown,
  ChevronRight,
  Building2,
  Phone,
  Mail,
  MapPin,
  FileText,
  DollarSign,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Undo2,
  Paperclip,
  Plus,
  TrendingUp,
  CreditCard,
  Banknote,
  Package,
  Eye,
} from "lucide-react";
import clsx from "clsx";
import { Link } from "react-router-dom";

const statusConfig = {
  Paid: {
    color: "bg-green-500/15 text-green-400 border-green-500/20",
    icon: CheckCircle2,
    label: "مدفوع",
  },
  Partial: {
    color: "bg-amber-500/15 text-amber-400 border-amber-500/20",
    icon: Clock,
    label: "جزئي",
  },
  Unpaid: {
    color: "bg-red-500/15 text-red-400 border-red-500/20",
    icon: DollarSign,
    label: "غير مدفوع",
  },
  Overdue: {
    color: "bg-red-600/20 text-red-300 border-red-600/30",
    icon: AlertTriangle,
    label: "متأخر",
  },
  Refunded: {
    color: "bg-purple-500/15 text-purple-400 border-purple-500/20",
    icon: Undo2,
    label: "مرتجع",
  },
};

const Suppliers = () => {
  const [expandedSupplier, setExpandedSupplier] = useState(null);
  const [expandedInvoice, setExpandedInvoice] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleSupplier = (id) => {
    setExpandedSupplier((prev) => (prev === id ? null : id));
    setExpandedInvoice(null);
  };

  const toggleInvoice = (id) => {
    setExpandedInvoice((prev) => (prev === id ? null : id));
  };

  const filtered = useMemo(() => {
    if (!searchTerm) return suppliers;
    const q = searchTerm.toLowerCase();
    return suppliers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.contact.toLowerCase().includes(q),
    );
  }, [searchTerm]);

  const getSupplierInvoices = (supplierId) =>
    purchaseInvoices.filter((inv) => inv.supplierId === supplierId);

  const getSupplierFinancials = (supplierId) => {
    const invs = getSupplierInvoices(supplierId);
    return {
      totalBills: invs.length,
      totalAmount: invs.reduce((s, i) => s + i.grandTotal, 0),
      totalPaid: invs.reduce((s, i) => s + i.paid, 0),
      totalRemaining: invs.reduce((s, i) => s + i.remaining, 0),
    };
  };

  return (
    <div>
      <PageHeader title="Suppliers" subtitle="إدارة الموردين والفواتير">
        <Link
          to="/purchase-invoice"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
        >
          <Plus size={16} /> فاتورة شراء جديدة
        </Link>
      </PageHeader>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="ابحث عن مورد..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full max-w-md bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-gray-600"
        />
      </div>

      {/* Supplier Cards */}
      <div className="space-y-4">
        {filtered.map((supplier) => {
          const isOpen = expandedSupplier === supplier.id;
          const fin = getSupplierFinancials(supplier.id);
          const invoices = getSupplierInvoices(supplier.id);

          return (
            <div
              key={supplier.id}
              className={clsx(
                "glass rounded-2xl overflow-hidden transition-all duration-300",
                isOpen && "ring-1 ring-cyan-500/20",
              )}
            >
              {/* Supplier Header Row — Clickable */}
              <button
                onClick={() => toggleSupplier(supplier.id)}
                className="w-full text-left p-5 flex items-center gap-4 hover:bg-white/2 transition-colors"
              >
                {/* Expand Icon */}
                <div
                  className={clsx(
                    "w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 shrink-0",
                    isOpen
                      ? "bg-cyan-500/20 text-cyan-400 rotate-0"
                      : "bg-white/5 text-gray-500",
                  )}
                >
                  {isOpen ? (
                    <ChevronDown size={18} />
                  ) : (
                    <ChevronRight size={18} />
                  )}
                </div>

                {/* Company Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <h3 className="text-white font-bold text-base">
                      {supplier.name}
                    </h3>
                    <span
                      className={clsx(
                        "px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider",
                        supplier.status === "Active"
                          ? "bg-green-500/15 text-green-400"
                          : "bg-gray-500/15 text-gray-500",
                      )}
                    >
                      {supplier.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {supplier.contact} • {supplier.phone}
                  </p>
                </div>

                {/* Financial Summary Pills */}
                <div className="hidden md:flex items-center gap-3 shrink-0">
                  <div className="text-center px-4 py-1.5 rounded-xl bg-white/5">
                    <p className="text-xs text-gray-500">الفواتير</p>
                    <p className="text-sm font-bold text-white">
                      {fin.totalBills}
                    </p>
                  </div>
                  <div className="text-center px-4 py-1.5 rounded-xl bg-white/5">
                    <p className="text-xs text-gray-500">الإجمالي</p>
                    <p className="text-sm font-bold text-cyan-400">
                      ${fin.totalAmount.toFixed(0)}
                    </p>
                  </div>
                  <div className="text-center px-4 py-1.5 rounded-xl bg-white/5">
                    <p className="text-xs text-gray-500">المدفوع</p>
                    <p className="text-sm font-bold text-green-400">
                      ${fin.totalPaid.toFixed(0)}
                    </p>
                  </div>
                  {fin.totalRemaining > 0 && (
                    <div className="text-center px-4 py-1.5 rounded-xl bg-red-500/5 border border-red-500/10">
                      <p className="text-xs text-red-400/70">المتبقي</p>
                      <p className="text-sm font-bold text-red-400">
                        ${fin.totalRemaining.toFixed(0)}
                      </p>
                    </div>
                  )}
                </div>
              </button>

              {/* Expanded Content */}
              {isOpen && (
                <div className="border-t border-white/5 animate-in slide-in-from-top-2 duration-200">
                  {/* Supplier Detail Bar */}
                  <div className="px-5 py-4 bg-white/1.5 flex flex-wrap gap-x-8 gap-y-2 text-xs">
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <Mail size={12} className="text-gray-600" />{" "}
                      {supplier.email}
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <MapPin size={12} className="text-gray-600" />{" "}
                      {supplier.address}
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-400">
                      <FileText size={12} className="text-gray-600" /> Tax:{" "}
                      {supplier.taxId}
                    </span>
                  </div>

                  {/* Financial Overview Bar */}
                  <div className="px-5 py-3 flex items-center gap-4 border-t border-white/5">
                    <div className="flex-1 bg-white/5 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-linear-to-r from-green-500 to-emerald-400 rounded-full transition-all duration-500"
                        style={{
                          width: `${fin.totalAmount > 0 ? (fin.totalPaid / fin.totalAmount) * 100 : 0}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 shrink-0">
                      {fin.totalAmount > 0
                        ? Math.round((fin.totalPaid / fin.totalAmount) * 100)
                        : 0}
                      % مدفوع
                    </span>
                  </div>

                  {/* Invoices List */}
                  <div className="px-5 pb-5">
                    <div className="flex items-center justify-between mb-3 mt-2">
                      <h4 className="text-sm font-bold text-gray-300 flex items-center gap-2">
                        <TrendingUp size={14} className="text-cyan-400" />{" "}
                        الفواتير
                      </h4>
                    </div>

                    <div className="space-y-2">
                      {invoices.map((inv) => {
                        const sc = statusConfig[inv.status];
                        const StatusIcon = sc.icon;
                        const isInvOpen = expandedInvoice === inv.id;

                        return (
                          <div
                            key={inv.id}
                            className={clsx(
                              "rounded-xl border transition-all duration-200",
                              isInvOpen
                                ? "border-white/10 bg-white/3"
                                : "border-transparent bg-white/2 hover:bg-white/4",
                            )}
                          >
                            {/* Invoice Row */}
                            <button
                              onClick={() => toggleInvoice(inv.id)}
                              className="w-full text-left px-4 py-3.5 flex items-center gap-3"
                            >
                              <div
                                className={clsx(
                                  "w-6 h-6 rounded flex items-center justify-center transition-transform duration-200",
                                  isInvOpen && "rotate-90",
                                )}
                              >
                                <ChevronRight
                                  size={14}
                                  className="text-gray-600"
                                />
                              </div>

                              {/* Invoice ID + Date */}
                              <div className="flex-1 min-w-0 flex items-center gap-4">
                                <div>
                                  <span className="text-white font-medium text-sm">
                                    {inv.id}
                                  </span>
                                  <span className="text-[10px] text-gray-600 ml-2">
                                    {inv.date}
                                  </span>
                                </div>
                                {inv.type === "return" && (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-orange-500/15 text-orange-400">
                                    مرتجع
                                  </span>
                                )}
                              </div>

                              {/* Payment Method */}
                              <div className="hidden sm:flex items-center gap-1 text-xs text-gray-500">
                                {inv.paymentMethod === "cash" ? (
                                  <Banknote size={12} />
                                ) : (
                                  <CreditCard size={12} />
                                )}
                                <span>
                                  {inv.paymentMethod === "cash"
                                    ? "نقدي"
                                    : "آجل"}
                                </span>
                              </div>

                              {/* Amount */}
                              <div className="text-right w-24">
                                <p className="text-sm font-bold text-white">
                                  ${inv.grandTotal.toFixed(0)}
                                </p>
                                {inv.remaining > 0 && (
                                  <p className="text-[10px] text-red-400">
                                    -${inv.remaining.toFixed(0)}
                                  </p>
                                )}
                              </div>

                              {/* Status Badge */}
                              <div
                                className={clsx(
                                  "flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border",
                                  sc.color,
                                )}
                              >
                                <StatusIcon size={12} />
                                {sc.label}
                              </div>

                              {/* Attachment Badge */}
                              {inv.hasAttachment && (
                                <div
                                  className="w-7 h-7 rounded-lg bg-violet-500/10 flex items-center justify-center"
                                  title="مرفق مسح ضوئي"
                                >
                                  <Paperclip
                                    size={13}
                                    className="text-violet-400"
                                  />
                                </div>
                              )}
                            </button>

                            {/* Invoice Expanded Detail */}
                            {isInvOpen && (
                              <div className="px-4 pb-4 border-t border-white/5 pt-3 ml-9 space-y-4">
                                {/* Info Grid */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                  {[
                                    {
                                      label: "المجموع الفرعي",
                                      value: `$${inv.subtotal.toFixed(2)}`,
                                      color: "text-gray-300",
                                    },
                                    {
                                      label: "الضريبة",
                                      value: `$${inv.tax.toFixed(2)}`,
                                      color: "text-gray-300",
                                    },
                                    {
                                      label: "الخصم",
                                      value:
                                        inv.discount > 0
                                          ? `-$${inv.discount.toFixed(2)}`
                                          : "—",
                                      color:
                                        inv.discount > 0
                                          ? "text-green-400"
                                          : "text-gray-600",
                                    },
                                    {
                                      label: "الإجمالي النهائي",
                                      value: `$${inv.grandTotal.toFixed(2)}`,
                                      color: "text-cyan-400 font-bold",
                                    },
                                  ].map((d) => (
                                    <div
                                      key={d.label}
                                      className="bg-white/5 rounded-xl p-3"
                                    >
                                      <p className="text-[10px] text-gray-500 mb-1">
                                        {d.label}
                                      </p>
                                      <p className={clsx("text-sm", d.color)}>
                                        {d.value}
                                      </p>
                                    </div>
                                  ))}
                                </div>

                                {/* Payment Progress */}
                                <div className="bg-white/5 rounded-xl p-4">
                                  <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs text-gray-400">
                                      حالة الدفع
                                    </span>
                                    <span className="text-xs text-gray-500">
                                      ${inv.paid.toFixed(2)} / $
                                      {inv.grandTotal.toFixed(2)}
                                    </span>
                                  </div>
                                  <div className="w-full bg-white/5 rounded-full h-2.5 overflow-hidden">
                                    <div
                                      className={clsx(
                                        "h-full rounded-full transition-all duration-500",
                                        inv.status === "Paid" ||
                                          inv.status === "Refunded"
                                          ? "bg-green-500"
                                          : inv.status === "Overdue"
                                            ? "bg-red-500"
                                            : "bg-amber-500",
                                      )}
                                      style={{
                                        width: `${inv.grandTotal > 0 ? Math.min((inv.paid / inv.grandTotal) * 100, 100) : 0}%`,
                                      }}
                                    />
                                  </div>
                                  <div className="flex justify-between mt-2 text-[11px]">
                                    <span className="text-green-400">
                                      مدفوع: ${inv.paid.toFixed(2)}
                                    </span>
                                    {inv.remaining > 0 && (
                                      <span className="text-red-400">
                                        متبقي: ${inv.remaining.toFixed(2)}
                                      </span>
                                    )}
                                  </div>
                                  {inv.dueDate && (
                                    <p className="text-[11px] text-gray-500 mt-2 flex items-center gap-1">
                                      <Clock size={10} /> تاريخ الاستحقاق:{" "}
                                      {inv.dueDate}
                                      {new Date(inv.dueDate) < new Date() &&
                                        inv.remaining > 0 && (
                                          <span className="text-red-400 font-semibold ml-2">
                                            ⚠ متأخر
                                          </span>
                                        )}
                                    </p>
                                  )}
                                </div>

                                {/* Items Table */}
                                <div>
                                  <p className="text-xs text-gray-400 mb-2 flex items-center gap-1.5">
                                    <Package size={12} /> الأصناف (
                                    {inv.items.length})
                                  </p>
                                  <div className="rounded-xl overflow-hidden border border-white/5">
                                    <table className="w-full">
                                      <thead>
                                        <tr className="bg-white/5">
                                          <th className="text-left px-3 py-2 text-[10px] text-gray-500 font-semibold uppercase">
                                            Barcode
                                          </th>
                                          <th className="text-left px-3 py-2 text-[10px] text-gray-500 font-semibold uppercase">
                                            Medicine
                                          </th>
                                          <th className="text-center px-3 py-2 text-[10px] text-gray-500 font-semibold uppercase">
                                            Qty
                                          </th>
                                          <th className="text-right px-3 py-2 text-[10px] text-gray-500 font-semibold uppercase">
                                            Unit Price
                                          </th>
                                          <th className="text-right px-3 py-2 text-[10px] text-gray-500 font-semibold uppercase">
                                            Total
                                          </th>
                                        </tr>
                                      </thead>
                                      <tbody>
                                        {inv.items.map((item, idx) => (
                                          <tr
                                            key={idx}
                                            className="border-t border-white/5"
                                          >
                                            <td className="px-3 py-2 text-xs text-gray-500 font-mono">
                                              {item.barcode}
                                            </td>
                                            <td className="px-3 py-2 text-xs text-white">
                                              {item.name}
                                            </td>
                                            <td className="px-3 py-2 text-xs text-gray-300 text-center">
                                              {item.qty}
                                            </td>
                                            <td className="px-3 py-2 text-xs text-gray-300 text-right">
                                              ${item.unitPrice.toFixed(2)}
                                            </td>
                                            <td className="px-3 py-2 text-xs text-cyan-400 font-medium text-right">
                                              ${item.total.toFixed(2)}
                                            </td>
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>

                                {/* Attachment & Notes Row */}
                                <div className="flex flex-col sm:flex-row gap-3">
                                  {/* Scanned Image Attachment Reference */}
                                  <div
                                    className={clsx(
                                      "flex-1 rounded-xl border p-3 flex items-center gap-3",
                                      inv.hasAttachment
                                        ? "border-violet-500/20 bg-violet-500/5"
                                        : "border-white/5 bg-white/2",
                                    )}
                                  >
                                    <div
                                      className={clsx(
                                        "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                                        inv.hasAttachment
                                          ? "bg-violet-500/15"
                                          : "bg-white/5",
                                      )}
                                    >
                                      <Paperclip
                                        size={18}
                                        className={
                                          inv.hasAttachment
                                            ? "text-violet-400"
                                            : "text-gray-600"
                                        }
                                      />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs font-medium text-gray-300">
                                        {inv.hasAttachment
                                          ? "نسخة رقمية متوفرة"
                                          : "لا يوجد مرفق"}
                                      </p>
                                      <p className="text-[10px] text-gray-500">
                                        {inv.hasAttachment
                                          ? "صورة الفاتورة الأصلية محفوظة كمرجع رقمي"
                                          : "يمكن إرفاق صورة الفاتورة لاحقاً"}
                                      </p>
                                    </div>
                                    {inv.hasAttachment && (
                                      <button className="px-3 py-1.5 rounded-lg bg-violet-500/10 text-violet-400 text-[11px] font-medium hover:bg-violet-500/20 transition-colors flex items-center gap-1">
                                        <Eye size={12} /> عرض
                                      </button>
                                    )}
                                  </div>

                                  {/* Notes */}
                                  {inv.notes && (
                                    <div className="flex-1 rounded-xl border border-white/5 bg-white/2 p-3">
                                      <p className="text-[10px] text-gray-500 mb-1">
                                        ملاحظات
                                      </p>
                                      <p className="text-xs text-gray-300">
                                        {inv.notes}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {invoices.length === 0 && (
                        <div className="text-center py-6 text-gray-600 text-sm">
                          لا توجد فواتير لهذا المورد
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Suppliers;
