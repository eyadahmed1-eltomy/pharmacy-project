import { useMemo } from "react";

const InvoiceSummary = ({
  items,
  taxRate = 14,
  discount = 0,
  onDiscountChange,
}) => {
  const subtotal = useMemo(() => {
    return items.reduce((sum, item) => sum + (item.total || 0), 0);
  }, [items]);

  const taxAmount = subtotal * (taxRate / 100);
  const grandTotal = subtotal + taxAmount - discount;
  const filledCount = items.filter((i) => i.barcode || i.medicineName).length;
  const totalQty = items.reduce(
    (sum, i) => sum + (parseFloat(i.quantity) || 0),
    0,
  );

  return (
    <div className="glass rounded-2xl p-5 space-y-4 sticky top-0">
      <h3 className="text-white font-bold text-sm border-b border-white/10 pb-3">
        ملخص الفاتورة
      </h3>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/5 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-white">{filledCount}</p>
          <p className="text-xs text-gray-500">عدد الأصناف</p>
        </div>
        <div className="bg-white/5 rounded-xl p-3 text-center">
          <p className="text-xl font-bold text-white">{totalQty}</p>
          <p className="text-xs text-gray-500">إجمالي الكمية</p>
        </div>
      </div>

      {/* Totals */}
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-400">المجموع الفرعي</span>
          <span className="text-white font-medium">${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-400">الضريبة ({taxRate}%)</span>
          <span className="text-white font-medium">
            ${taxAmount.toFixed(2)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-gray-400">الخصم</span>
          <div className="flex items-center gap-1">
            <span className="text-gray-500 text-xs">$</span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={discount || ""}
              onChange={(e) =>
                onDiscountChange(parseFloat(e.target.value) || 0)
              }
              placeholder="0.00"
              className="w-20 bg-white/5 border border-white/10 rounded-lg px-2 py-1 text-white text-sm text-right focus:outline-none focus:border-cyan-500/50"
            />
          </div>
        </div>

        <div className="border-t border-white/10 pt-3 flex justify-between items-center">
          <span className="text-white font-bold">الإجمالي</span>
          <span className="text-2xl font-bold text-cyan-400">
            ${grandTotal.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default InvoiceSummary;
