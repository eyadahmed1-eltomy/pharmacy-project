import { MoreHorizontal, ShoppingCart } from "lucide-react";

const transactions = [
  {
    id: "BFS-1035",
    customer: "Baker Base",
    date: "Oct 24, 2026",
    amount: 95.8,
    status: "Completed",
  },
  {
    id: "BTS-3085",
    customer: "Assaty Myers",
    date: "Oct 24, 2026",
    amount: 20.25,
    status: "Completed",
  },
  {
    id: "STO-1088",
    customer: "Nova Pharma",
    date: "Oct 24, 2026",
    amount: 10.15,
    status: "Pending",
  },
];

const RecentTransactions = () => {
  return (
    <div className="glass p-6 rounded-2xl h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">المعاملة الأخيرة</h3>
        <button className="text-gray-400 hover:text-white">
          <MoreHorizontal size={20} />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-400">
          <thead>
            <tr className="border-b border-white/10 uppercase text-xs tracking-wider">
              <th className="pb-3 font-medium">التاريخ</th>
              <th className="pb-3 font-medium">رقم الفاتورة</th>
              <th className="pb-3 font-medium">الزبون</th>
              <th className="pb-3 font-medium text-center">الكمية</th>
              <th className="pb-3 font-medium text-center">الحدث</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {transactions.map((tx, index) => (
              <tr key={index} className="hover:bg-white/5 transition-colors">
                <td className="py-4">{tx.date}</td>
                <td className="py-4 text-white font-medium">{tx.id}</td>
                <td className="py-4">{tx.customer}</td>
                <td className="py-4 text-center text-white">
                  ${tx.amount.toFixed(2)}
                </td>
                <td className="py-4 text-center">
                  <button className="p-2 rounded-lg bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 transition-all">
                    <ShoppingCart size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactions;
