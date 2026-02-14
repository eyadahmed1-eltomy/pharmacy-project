import { useState } from "react";
import PageHeader from "../components/PageHeader";
import Modal from "../components/Modal";
import { medicines } from "../data/mockData";
import {
  Search,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Banknote,
  ShoppingCart,
} from "lucide-react";
import clsx from "clsx";

const Sales = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);
  const [showPayment, setShowPayment] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cash");

  const searchResults =
    searchTerm.length >= 2
      ? medicines.filter(
          (m) =>
            m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            m.nameAr.includes(searchTerm),
        )
      : [];

  const addToCart = (med) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === med.id);
      if (existing)
        return prev.map((c) =>
          c.id === med.id ? { ...c, qty: c.qty + 1 } : c,
        );
      return [...prev, { ...med, qty: 1 }];
    });
    setSearchTerm("");
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev.map((c) =>
        c.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c,
      ),
    );
  };

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((c) => c.id !== id));

  const subtotal = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const tax = subtotal * 0.14;
  const total = subtotal + tax;

  const handlePayment = () => {
    setShowPayment(false);
    setCart([]);
  };

  return (
    <div className="h-full flex flex-col">
      <PageHeader title="Point of Sale" subtitle="نقطة البيع" />

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 min-h-0">
        {/* Products Section */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          {/* Search */}
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              size={18}
            />
            <input
              type="text"
              placeholder="ابحث عن دواء..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
            {searchResults.length > 0 && (
              <div className="absolute z-20 top-full mt-2 left-0 right-0 glass rounded-xl max-h-60 overflow-y-auto border border-white/10">
                {searchResults.map((med) => (
                  <button
                    key={med.id}
                    onClick={() => addToCart(med)}
                    className="w-full text-left px-4 py-3 hover:bg-white/10 transition-colors flex justify-between items-center"
                  >
                    <div>
                      <p className="text-white font-medium">{med.name}</p>
                      <p className="text-xs text-gray-500">
                        {med.nameAr} • Stock: {med.stock}
                      </p>
                    </div>
                    <span className="text-cyan-400 font-bold">
                      ${med.price.toFixed(2)}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Quick Add Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 overflow-y-auto">
            {medicines.slice(0, 8).map((med) => (
              <button
                key={med.id}
                onClick={() => addToCart(med)}
                className="glass rounded-xl p-4 text-left hover:bg-white/10 transition-all group"
              >
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-3 text-cyan-400 group-hover:scale-110 transition-transform">
                  💊
                </div>
                <p className="text-white text-sm font-medium truncate">
                  {med.name}
                </p>
                <p className="text-cyan-400 font-bold text-sm mt-1">
                  ${med.price.toFixed(2)}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Stock: {med.stock}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Cart Section */}
        <div className="glass rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingCart size={18} className="text-cyan-400" />
              <h3 className="text-white font-bold">Cart</h3>
            </div>
            <span className="text-gray-400 text-sm">{cart.length} items</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {cart.length === 0 ? (
              <div className="h-full flex items-center justify-center text-gray-500 text-sm">
                السلة فارغة
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="bg-white/5 rounded-xl p-3 flex items-center gap-3"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">
                      {item.name}
                    </p>
                    <p className="text-cyan-400 text-xs">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="text-white font-medium text-sm w-6 text-center">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <p className="text-white font-bold text-sm w-16 text-right">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Cart Summary */}
          <div className="p-4 border-t border-white/10 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Subtotal</span>
              <span className="text-white">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">Tax (14%)</span>
              <span className="text-white">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold border-t border-white/10 pt-3">
              <span className="text-white">Total</span>
              <span className="text-cyan-400">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={() => setShowPayment(true)}
              disabled={cart.length === 0}
              className="w-full py-3 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white font-bold flex items-center justify-center gap-2 disabled:opacity-30 hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
            >
              <CreditCard size={18} /> الدفع
            </button>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <Modal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        title="الدفع"
      >
        <div className="space-y-6">
          <div className="text-center">
            <p className="text-gray-400 text-sm">المبلغ الإجمالي</p>
            <p className="text-4xl font-bold text-cyan-400 mt-2">
              ${total.toFixed(2)}
            </p>
          </div>
          <div className="flex gap-3">
            {[
              { key: "cash", label: "نقدي", icon: Banknote },
              { key: "card", label: "بطاقة", icon: CreditCard },
            ].map((m) => (
              <button
                key={m.key}
                onClick={() => setPaymentMethod(m.key)}
                className={clsx(
                  "flex-1 p-4 rounded-xl flex flex-col items-center gap-2 transition-all",
                  paymentMethod === m.key
                    ? "bg-cyan-500/20 border border-cyan-500/30 text-cyan-400"
                    : "glass text-gray-400",
                )}
              >
                <m.icon size={24} />
                <span className="text-sm font-medium">{m.label}</span>
              </button>
            ))}
          </div>
          <button
            onClick={handlePayment}
            className="w-full py-3 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white font-bold hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
          >
            تأكيد الدفع
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Sales;
