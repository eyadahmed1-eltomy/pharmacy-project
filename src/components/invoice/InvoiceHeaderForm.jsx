import { suppliers } from "../../data/mockData";
import clsx from "clsx";

const inputClasses =
  "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50 transition-colors placeholder:text-gray-600";
const labelClasses = "text-sm text-gray-400 font-medium";
const errorClasses = "text-xs text-red-400 mt-1";

const InvoiceHeaderForm = ({ data, onChange, errors }) => {
  const update = (key, value) => onChange({ ...data, [key]: value });

  return (
    <div className="space-y-6">
      {/* Row 1: Invoice Number + Date */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label className={labelClasses}>
            رقم الفاتورة <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={data.invoiceNumber}
            onChange={(e) => update("invoiceNumber", e.target.value)}
            placeholder="PI-0001"
            className={clsx(
              inputClasses,
              errors.invoiceNumber && "border-red-500/50",
            )}
          />
          {errors.invoiceNumber && (
            <p className={errorClasses}>{errors.invoiceNumber}</p>
          )}
        </div>

        <div>
          <label className={labelClasses}>
            تاريخ الفاتورة <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            value={data.invoiceDate}
            onChange={(e) => update("invoiceDate", e.target.value)}
            className={clsx(
              inputClasses,
              errors.invoiceDate && "border-red-500/50",
            )}
          />
          {errors.invoiceDate && (
            <p className={errorClasses}>{errors.invoiceDate}</p>
          )}
        </div>

        <div>
          <label className={labelClasses}>
            نوع الفاتورة <span className="text-red-400">*</span>
          </label>
          <select
            value={data.invoiceType}
            onChange={(e) => update("invoiceType", e.target.value)}
            className={inputClasses}
          >
            <option value="purchase" className="bg-slate-900">
              شراء (Purchase)
            </option>
            <option value="return" className="bg-slate-900">
              مرتجع (Return)
            </option>
          </select>
        </div>
      </div>

      {/* Row 2: Payment + Due Date + Supplier */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div>
          <label className={labelClasses}>
            طريقة الدفع <span className="text-red-400">*</span>
          </label>
          <select
            value={data.paymentMethod}
            onChange={(e) => update("paymentMethod", e.target.value)}
            className={inputClasses}
          >
            <option value="cash" className="bg-slate-900">
              نقدي (Cash)
            </option>
            <option value="credit" className="bg-slate-900">
              آجل (Credit)
            </option>
          </select>
        </div>

        {data.paymentMethod === "credit" && (
          <div>
            <label className={labelClasses}>تاريخ الاستحقاق</label>
            <input
              type="date"
              value={data.dueDate}
              onChange={(e) => update("dueDate", e.target.value)}
              className={clsx(
                inputClasses,
                errors.dueDate && "border-red-500/50",
              )}
            />
            {errors.dueDate && <p className={errorClasses}>{errors.dueDate}</p>}
          </div>
        )}

        <div>
          <label className={labelClasses}>
            المورد <span className="text-red-400">*</span>
          </label>
          <select
            value={data.supplierId}
            onChange={(e) => update("supplierId", e.target.value)}
            className={clsx(
              inputClasses,
              errors.supplierId && "border-red-500/50",
            )}
          >
            <option value="" className="bg-slate-900">
              اختر المورد...
            </option>
            {suppliers
              .filter((s) => s.status === "Active")
              .map((s) => (
                <option key={s.id} value={s.id} className="bg-slate-900">
                  {s.name}
                </option>
              ))}
          </select>
          {errors.supplierId && (
            <p className={errorClasses}>{errors.supplierId}</p>
          )}
        </div>
      </div>

      {/* Row 3: Notes */}
      <div>
        <label className={labelClasses}>ملاحظات</label>
        <textarea
          value={data.notes}
          onChange={(e) => update("notes", e.target.value)}
          placeholder="ملاحظات إضافية على الفاتورة..."
          rows={3}
          className={clsx(inputClasses, "resize-none")}
        />
      </div>
    </div>
  );
};

export default InvoiceHeaderForm;
