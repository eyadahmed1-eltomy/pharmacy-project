import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Save, Send, X } from "lucide-react";
import clsx from "clsx";

import InvoiceStepIndicator from "../components/invoice/InvoiceStepIndicator";
import InvoiceHeaderForm from "../components/invoice/InvoiceHeaderForm";
import InvoiceItemsTable from "../components/invoice/InvoiceItemsTable";
import InvoiceSummary from "../components/invoice/InvoiceSummary";
import InvoiceFileUpload from "../components/invoice/InvoiceFileUpload";

const DRAFT_KEY = "pharma_purchase_invoice_draft";

const defaultHeader = {
  invoiceNumber: "",
  invoiceDate: new Date().toISOString().split("T")[0],
  invoiceType: "purchase",
  paymentMethod: "cash",
  dueDate: "",
  supplierId: "",
  notes: "",
};

const createEmptyRow = () => ({
  id: Date.now() + Math.random(),
  barcode: "",
  medicineName: "",
  medicineNameAr: "",
  quantity: "",
  unitPrice: "",
  total: 0,
});

const PurchaseInvoice = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [headerData, setHeaderData] = useState(defaultHeader);
  const [headerErrors, setHeaderErrors] = useState({});
  const [items, setItems] = useState([createEmptyRow()]);
  const [discount, setDiscount] = useState(0);
  const [scannedFile, setScannedFile] = useState(null);
  const [draftSaved, setDraftSaved] = useState(false);

  // Load draft on mount
  useEffect(() => {
    try {
      const draft = localStorage.getItem(DRAFT_KEY);
      if (draft) {
        const parsed = JSON.parse(draft);
        if (parsed.headerData) setHeaderData(parsed.headerData);
        if (parsed.items?.length) setItems(parsed.items);
        if (parsed.discount) setDiscount(parsed.discount);
        if (parsed.step) setStep(parsed.step);
      }
    } catch {
      /* ignore */
    }
  }, []);

  // Auto-save draft every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const draft = { headerData, items, discount, step };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    }, 5000);
    return () => clearInterval(timer);
  }, [headerData, items, discount, step]);

  const saveDraft = useCallback(() => {
    const draft = { headerData, items, discount, step };
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 2000);
  }, [headerData, items, discount, step]);

  // Validate Step 1
  const validateHeader = () => {
    const err = {};
    if (!headerData.invoiceNumber.trim()) err.invoiceNumber = "مطلوب";
    if (!headerData.invoiceDate) err.invoiceDate = "مطلوب";
    if (!headerData.supplierId) err.supplierId = "اختر المورد";
    if (headerData.paymentMethod === "credit" && !headerData.dueDate)
      err.dueDate = "مطلوب للدفع الآجل";
    setHeaderErrors(err);
    return Object.keys(err).length === 0;
  };

  const goNext = () => {
    if (step === 1 && validateHeader()) setStep(2);
  };

  const goBack = () => {
    if (step === 2) setStep(1);
  };

  const handleSubmit = () => {
    const filledItems = items.filter((i) => i.barcode || i.medicineName);
    if (filledItems.length === 0) return;
    // In real app: POST to API
    localStorage.removeItem(DRAFT_KEY);
    navigate("/stock");
  };

  const handleClose = () => {
    navigate(-1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-dashboard-bg/95 backdrop-blur-sm flex flex-col">
      {/* Top Bar */}
      <div className="shrink-0 border-b border-white/10 bg-white/2 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={handleClose}
              className="p-2 rounded-xl hover:bg-white/10 text-gray-400 hover:text-white transition-all"
            >
              <X size={20} />
            </button>
            <div>
              <h1 className="text-lg font-bold text-white">
                فاتورة شراء جديدة
              </h1>
              <p className="text-xs text-gray-500">New Purchase Invoice</p>
            </div>
          </div>

          <InvoiceStepIndicator currentStep={step} />

          <div className="flex items-center gap-2">
            <button
              onClick={saveDraft}
              className={clsx(
                "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all",
                draftSaved
                  ? "bg-green-500/20 text-green-400"
                  : "glass text-gray-400 hover:text-white",
              )}
            >
              <Save size={16} /> {draftSaved ? "تم الحفظ ✓" : "حفظ مسودة"}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-6 py-6">
          {/* Step 1 — Header */}
          {step === 1 && (
            <div className="max-w-4xl mx-auto space-y-5">
              {/* Invoice Data Form */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-white font-bold mb-6 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-xs font-bold">
                    1
                  </span>
                  بيانات الفاتورة
                </h2>
                <InvoiceHeaderForm
                  data={headerData}
                  onChange={setHeaderData}
                  errors={headerErrors}
                />
              </div>

              {/* Separate Attachment Section — Digital/Physical Reference */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-white font-bold mb-1 flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-violet-500/20 flex items-center justify-center text-violet-400 text-xs font-bold">
                    📎
                  </span>
                  المرفقات — مرجع رقمي
                </h2>
                <p className="text-xs text-gray-500 mb-4 mr-9">
                  صورة الفاتورة الأصلية كمرجع رقمي في حال ضياع النسخة الورقية —
                  لا تؤثر على بيانات الفاتورة
                </p>
                <InvoiceFileUpload
                  file={scannedFile}
                  onFileChange={setScannedFile}
                />
              </div>
            </div>
          )}

          {/* Step 2 — Items */}
          {step === 2 && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Invoice Header Summary (sticky) */}
              <div className="lg:col-span-3">
                {/* Compact header info */}
                <div className="glass rounded-2xl p-4 mb-4 flex items-center gap-6 text-sm flex-wrap">
                  <div>
                    <span className="text-gray-500">Invoice: </span>
                    <span className="text-white font-medium">
                      {headerData.invoiceNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Date: </span>
                    <span className="text-white">{headerData.invoiceDate}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Type: </span>
                    <span
                      className={clsx(
                        "font-medium",
                        headerData.invoiceType === "purchase"
                          ? "text-green-400"
                          : "text-orange-400",
                      )}
                    >
                      {headerData.invoiceType === "purchase"
                        ? "Purchase"
                        : "Return"}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-500">Payment: </span>
                    <span className="text-white">
                      {headerData.paymentMethod === "cash" ? "Cash" : "Credit"}
                    </span>
                  </div>
                  <button
                    onClick={goBack}
                    className="ml-auto text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    تعديل البيانات ↩
                  </button>
                </div>

                <InvoiceItemsTable items={items} onItemsChange={setItems} />
              </div>

              {/* Summary Sidebar */}
              <div className="lg:col-span-1">
                <InvoiceSummary
                  items={items}
                  discount={discount}
                  onDiscountChange={setDiscount}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="shrink-0 border-t border-white/10 bg-white/2 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            {step === 2 && (
              <button
                onClick={goBack}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl glass text-gray-400 hover:text-white text-sm font-medium transition-all"
              >
                <ArrowLeft size={16} /> السابق
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {step === 1 && (
              <button
                onClick={goNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 text-white font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/20 transition-all"
              >
                التالي <ArrowRight size={16} />
              </button>
            )}
            {step === 2 && (
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-linear-to-r from-green-500 to-emerald-500 text-white font-medium text-sm hover:shadow-lg hover:shadow-green-500/20 transition-all"
              >
                <Send size={16} /> تأكيد الفاتورة
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseInvoice;
