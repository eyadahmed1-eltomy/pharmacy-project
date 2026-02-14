import PageHeader from '../components/PageHeader';
import GlassTable from '../components/GlassTable';
import { transactions } from '../data/mockData';
import clsx from 'clsx';

const statusColors = {
  Completed: 'bg-green-500/20 text-green-400',
  Pending: 'bg-yellow-500/20 text-yellow-400',
  Refunded: 'bg-red-500/20 text-red-400',
};

const SalesHistory = () => {
  const columns = [
    { key: 'id', label: 'Invoice', render: (val) => <span className="text-white font-medium">{val}</span> },
    { key: 'date', label: 'Date', sortable: true, render: (val) => <span className="text-gray-300">{val}</span> },
    { key: 'customer', label: 'Customer', render: (val) => <span className="text-gray-300">{val}</span> },
    { key: 'items', label: 'Items', align: 'center', render: (val) => <span className="text-gray-300">{val}</span> },
    { key: 'total', label: 'Total', align: 'right', sortable: true, render: (val) => <span className="text-cyan-400 font-bold">${val.toFixed(2)}</span> },
    { key: 'paymentMethod', label: 'Payment', align: 'center', render: (val) => <span className="text-gray-300">{val}</span> },
    { key: 'status', label: 'Status', align: 'center', render: (val) => (
      <span className={clsx('px-3 py-1 rounded-full text-xs font-medium', statusColors[val])}>{val}</span>
    )},
  ];

  const totalRevenue = transactions.reduce((sum, t) => sum + t.total, 0);

  return (
    <div>
      <PageHeader title="Sales History" subtitle="سجل المبيعات" backButton>
        <div className="glass px-4 py-2 rounded-xl">
          <span className="text-sm text-gray-400">Total Revenue: </span>
          <span className="text-cyan-400 font-bold">${totalRevenue.toFixed(2)}</span>
        </div>
      </PageHeader>

      <GlassTable columns={columns} data={transactions} searchKey={['id', 'customer']} />
    </div>
  );
};

export default SalesHistory;
