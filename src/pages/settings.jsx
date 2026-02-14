import { useState } from "react";
import PageHeader from "../components/PageHeader";
import {
  Building2,
  Receipt,
  DollarSign,
  Printer,
  Sun,
  Moon,
  Save,
} from "lucide-react";
import clsx from "clsx";

const sections = [
  { key: "pharmacy", label: "بيانات الصيدلية", icon: Building2 },
  { key: "tax", label: "الضرائب", icon: Receipt },
  { key: "currency", label: "العملة", icon: DollarSign },
  { key: "printer", label: "الطابعة", icon: Printer },
  { key: "theme", label: "المظهر", icon: Sun },
];

const Settings = () => {
  const [activeSection, setActiveSection] = useState("pharmacy");
  const [theme, setTheme] = useState("dark");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <PageHeader title="Settings" subtitle="إعدادات النظام">
        <button
          onClick={handleSave}
          className={clsx(
            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-white font-medium text-sm transition-all",
            saved
              ? "bg-green-500"
              : "bg-linear-to-r from-cyan-500 to-blue-500 hover:shadow-lg hover:shadow-cyan-500/20",
          )}
        >
          <Save size={16} /> {saved ? "تم الحفظ ✓" : "حفظ التغييرات"}
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Section Nav */}
        <div className="glass rounded-2xl p-4 space-y-1 h-fit">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.key}
                onClick={() => setActiveSection(s.key)}
                className={clsx(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                  activeSection === s.key
                    ? "bg-cyan-500/20 text-cyan-400"
                    : "text-gray-400 hover:text-white hover:bg-white/5",
                )}
              >
                <Icon size={18} /> {s.label}
              </button>
            );
          })}
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3 glass rounded-2xl p-6">
          {activeSection === "pharmacy" && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-white mb-4">
                بيانات الصيدلية
              </h3>
              {[
                { label: "اسم الصيدلية", value: "صيدلية أحمد خليل" },
                { label: "العنوان", value: "شارع الصيدلية، القاهرة" },
                { label: "رقم الهاتف", value: "0101234567" },
                { label: "الترخيص", value: "PH-2024-001" },
              ].map((f) => (
                <div key={f.label} className="flex flex-col gap-1.5">
                  <label className="text-sm text-gray-400">{f.label}</label>
                  <input
                    defaultValue={f.value}
                    className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50"
                  />
                </div>
              ))}
            </div>
          )}

          {activeSection === "tax" && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-white mb-4">
                إعدادات الضرائب
              </h3>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm text-gray-400">
                  نسبة الضريبة (%)
                </label>
                <input
                  type="number"
                  defaultValue="14"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50 w-32"
                />
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 accent-cyan-500"
                />
                <span className="text-sm text-gray-300">
                  تضمين الضريبة في سعر البيع
                </span>
              </div>
            </div>
          )}

          {activeSection === "currency" && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-white mb-4">
                إعدادات العملة
              </h3>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm text-gray-400">العملة</label>
                <select
                  defaultValue="EGP"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50 w-48"
                >
                  <option className="bg-slate-900" value="EGP">
                    EGP - جنيه مصري
                  </option>
                  <option className="bg-slate-900" value="USD">
                    USD - دولار
                  </option>
                  <option className="bg-slate-900" value="SAR">
                    SAR - ريال سعودي
                  </option>
                </select>
              </div>
            </div>
          )}

          {activeSection === "printer" && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-white mb-4">
                إعدادات الطابعة
              </h3>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm text-gray-400">
                  الطابعة الافتراضية
                </label>
                <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-cyan-500/50">
                  <option className="bg-slate-900">
                    Thermal Printer (USB)
                  </option>
                  <option className="bg-slate-900">A4 Printer (Network)</option>
                </select>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 accent-cyan-500"
                />
                <span className="text-sm text-gray-300">
                  طباعة الفاتورة تلقائياً بعد كل عملية بيع
                </span>
              </div>
            </div>
          )}

          {activeSection === "theme" && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-white mb-4">المظهر</h3>
              <div className="flex gap-4">
                {[
                  {
                    key: "dark",
                    label: "Dark Mode",
                    icon: Moon,
                    desc: "الوضع الداكن",
                  },
                  {
                    key: "light",
                    label: "Light Mode",
                    icon: Sun,
                    desc: "الوضع الفاتح",
                  },
                ].map((t) => (
                  <button
                    key={t.key}
                    onClick={() => setTheme(t.key)}
                    className={clsx(
                      "flex-1 p-6 rounded-2xl flex flex-col items-center gap-3 transition-all",
                      theme === t.key
                        ? "bg-cyan-500/20 border border-cyan-500/30 text-cyan-400"
                        : "glass text-gray-400 hover:text-white",
                    )}
                  >
                    <t.icon size={32} />
                    <span className="font-medium">{t.label}</span>
                    <span className="text-xs opacity-60">{t.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
