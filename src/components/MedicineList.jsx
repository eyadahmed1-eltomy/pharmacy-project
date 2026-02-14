import clsx from "clsx";
import { MoreHorizontal } from "lucide-react";

const medicines = [
  { name: "Paracetamol", stock: 350, price: 50.0, icon: "💊" },
  { name: "Amoxicillin", stock: 35, price: 10.0, icon: "🧪" },
  { name: "Ibuprofen", stock: 0, price: 30.0, icon: "💉" },
  { name: "Somestasis", stock: 15, price: 36.0, icon: "❤" },
  { name: "Doutleond", stock: 15, price: 80.0, icon: "🦠" },
];

const MedicineList = () => {
  return (
    <div className="glass p-6 rounded-2xl h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">الأدوية الناقصة/غير متغير سعرها</h3>
        <button className="text-gray-400 hover:text-white">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-400">
          <thead>
            <tr className="border-b border-white/10">
              <th className="pb-3 font-medium text-center">الاسم</th>
              <th className="pb-3 font-medium text-center">المخزون</th>
              <th className="pb-3 font-medium text-center">السعر</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {medicines.map((med, index) => (
              <tr
                key={index}
                className="group hover:bg-white/5 transition-colors"
              >
                <td className="py-3 flex items-center gap-3 text-white">
                  <span className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center text-lg">
                    {med.icon}
                  </span>
                  {med.name}
                </td>
                <td className="py-3 text-center">{med.stock}</td>
                <td className="py-3 text-right text-cyan-400 font-medium">
                  ${med.price.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MedicineList;
