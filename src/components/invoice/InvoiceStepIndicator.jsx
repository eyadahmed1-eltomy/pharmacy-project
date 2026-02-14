import clsx from "clsx";
import { Check } from "lucide-react";

const steps = [
  { num: 1, label: "بيانات الفاتورة", labelEn: "Invoice Header" },
  { num: 2, label: "أصناف الفاتورة", labelEn: "Invoice Items" },
];

const InvoiceStepIndicator = ({ currentStep }) => {
  return (
    <div className="flex items-center justify-center gap-0">
      {steps.map((step, i) => (
        <div key={step.num} className="flex items-center">
          {/* Step Circle */}
          <div className="flex items-center gap-3">
            <div
              className={clsx(
                "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all duration-300",
                currentStep > step.num
                  ? "bg-cyan-500 border-cyan-500 text-white"
                  : currentStep === step.num
                    ? "border-cyan-500 text-cyan-400 bg-cyan-500/10"
                    : "border-white/20 text-gray-500 bg-white/5",
              )}
            >
              {currentStep > step.num ? <Check size={18} /> : step.num}
            </div>
            <div className="hidden sm:block">
              <p
                className={clsx(
                  "text-sm font-medium",
                  currentStep >= step.num ? "text-white" : "text-gray-500",
                )}
              >
                {step.labelEn}
              </p>
              <p
                className={clsx(
                  "text-xs",
                  currentStep >= step.num ? "text-cyan-400" : "text-gray-600",
                )}
              >
                {step.label}
              </p>
            </div>
          </div>

          {/* Connector Line */}
          {i < steps.length - 1 && (
            <div
              className={clsx(
                "w-24 h-0.5 mx-4 transition-all duration-300",
                currentStep > step.num ? "bg-cyan-500" : "bg-white/10",
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default InvoiceStepIndicator;
