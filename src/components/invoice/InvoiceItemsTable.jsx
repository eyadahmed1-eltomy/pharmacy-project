import { useRef, useCallback } from "react";
import { Trash2, Plus } from "lucide-react";
import { barcodeLookup } from "../../data/mockData";

const cellClasses =
  "px-3 py-2 bg-transparent border-0 text-sm text-white focus:outline-none focus:bg-cyan-500/5 w-full transition-colors placeholder:text-gray-600";

const InvoiceItemsTable = ({ items, onItemsChange }) => {
  const tableRef = useRef(null);

  const createEmptyRow = () => ({
    id: Date.now() + Math.random(),
    barcode: "",
    medicineName: "",
    medicineNameAr: "",
    quantity: "",
    unitPrice: "",
    total: 0,
  });

  const updateItem = useCallback(
    (index, field, value) => {
      const updated = [...items];
      updated[index] = { ...updated[index], [field]: value };

      // Barcode auto-fill
      if (field === "barcode" && barcodeLookup[value]) {
        const med = barcodeLookup[value];
        updated[index].medicineName = med.name;
        updated[index].medicineNameAr = med.nameAr;
        updated[index].unitPrice = med.defaultPrice;
      }

      // Recalculate total
      const qty = parseFloat(updated[index].quantity) || 0;
      const price = parseFloat(updated[index].unitPrice) || 0;
      updated[index].total = qty * price;

      // Auto-add empty row if last row has barcode or name
      if (
        index === updated.length - 1 &&
        (updated[index].barcode || updated[index].medicineName)
      ) {
        updated.push(createEmptyRow());
      }

      onItemsChange(updated);
    },
    [items, onItemsChange],
  );

  const removeItem = useCallback(
    (index) => {
      if (items.length <= 1) return;
      const updated = items.filter((_, i) => i !== index);
      onItemsChange(updated);
    },
    [items, onItemsChange],
  );

  const addRow = () => {
    onItemsChange([...items, createEmptyRow()]);
  };

  // Keyboard navigation
  const handleKeyDown = useCallback(
    (e, rowIdx, colIdx) => {
      const cols = 4; // barcode, medicineName, quantity, unitPrice

      if (e.key === "Enter") {
        e.preventDefault();
        // Move to same column, next row
        const nextRow = rowIdx + 1;
        if (nextRow < items.length) {
          const cell = tableRef.current?.querySelector(
            `[data-row="${nextRow}"][data-col="${colIdx}"]`,
          );
          cell?.focus();
        }
      } else if (e.key === "Tab" && !e.shiftKey) {
        const nextCol = colIdx + 1;
        if (nextCol < cols) {
          e.preventDefault();
          const cell = tableRef.current?.querySelector(
            `[data-row="${rowIdx}"][data-col="${nextCol}"]`,
          );
          cell?.focus();
        } else if (rowIdx + 1 < items.length) {
          e.preventDefault();
          const cell = tableRef.current?.querySelector(
            `[data-row="${rowIdx + 1}"][data-col="0"]`,
          );
          cell?.focus();
        }
      }
    },
    [items.length],
  );

  const filledItems = items.filter((it) => it.barcode || it.medicineName);

  return (
    <div className="space-y-4">
      {/* Table Header Info */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500">
          {filledItems.length} صنف •{" "}
          <span className="text-gray-600">Enter ↓ للنزول • Tab → للتنقل</span>
        </p>
        <button
          onClick={addRow}
          className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <Plus size={14} /> إضافة صف
        </button>
      </div>

      {/* Excel-like Table */}
      <div className="glass rounded-2xl overflow-hidden" ref={tableRef}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-8">
                  #
                </th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-40">
                  Barcode
                </th>
                <th className="text-left px-3 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Medicine Name
                </th>
                <th className="text-center px-3 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-24">
                  Qty
                </th>
                <th className="text-center px-3 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-28">
                  Unit Price
                </th>
                <th className="text-right px-3 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-28">
                  Total
                </th>
                <th className="w-10"></th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, rowIdx) => (
                <tr
                  key={item.id}
                  className="border-b border-white/5 hover:bg-white/2 transition-colors group"
                >
                  <td className="px-3 py-0">
                    <span className="text-xs text-gray-600 font-mono">
                      {rowIdx + 1}
                    </span>
                  </td>
                  <td className="px-0 py-0">
                    <input
                      data-row={rowIdx}
                      data-col={0}
                      type="text"
                      value={item.barcode}
                      onChange={(e) =>
                        updateItem(rowIdx, "barcode", e.target.value)
                      }
                      onKeyDown={(e) => handleKeyDown(e, rowIdx, 0)}
                      placeholder="6001234..."
                      className={cellClasses}
                    />
                  </td>
                  <td className="px-0 py-0">
                    <div className="flex items-center gap-2">
                      <input
                        data-row={rowIdx}
                        data-col={1}
                        type="text"
                        value={item.medicineName}
                        onChange={(e) =>
                          updateItem(rowIdx, "medicineName", e.target.value)
                        }
                        onKeyDown={(e) => handleKeyDown(e, rowIdx, 1)}
                        placeholder="Medicine name"
                        className={cellClasses}
                      />
                      {item.medicineNameAr && (
                        <span className="text-xs text-gray-600 shrink-0 pr-2">
                          {item.medicineNameAr}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-0 py-0">
                    <input
                      data-row={rowIdx}
                      data-col={2}
                      type="number"
                      min="0"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(rowIdx, "quantity", e.target.value)
                      }
                      onKeyDown={(e) => handleKeyDown(e, rowIdx, 2)}
                      placeholder="0"
                      className={`${cellClasses} text-center`}
                    />
                  </td>
                  <td className="px-0 py-0">
                    <input
                      data-row={rowIdx}
                      data-col={3}
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateItem(rowIdx, "unitPrice", e.target.value)
                      }
                      onKeyDown={(e) => handleKeyDown(e, rowIdx, 3)}
                      placeholder="0.00"
                      className={`${cellClasses} text-center`}
                    />
                  </td>
                  <td className="px-3 py-2 text-right">
                    <span className="text-sm font-medium text-cyan-400">
                      {item.total > 0 ? `$${item.total.toFixed(2)}` : "—"}
                    </span>
                  </td>
                  <td className="px-2 py-2">
                    {items.length > 1 && (
                      <button
                        onClick={() => removeItem(rowIdx)}
                        className="p-1.5 rounded-lg text-gray-600 hover:text-red-400 hover:bg-red-500/10 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InvoiceItemsTable;
