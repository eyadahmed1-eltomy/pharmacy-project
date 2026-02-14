import PageHeader from "../components/PageHeader";
import GlassTable from "../components/GlassTable";
import { medicines } from "../data/mockData";
import clsx from "clsx";

const ExpiryTracker = () => {
  const now = new Date();
  const enriched = medicines
    .map((m) => {
      const exp = new Date(m.expiry);
      const diff = Math.ceil((exp - now) / (1000 * 60 * 60 * 24));
      let urgency = "safe";
      if (diff <= 0) urgency = "expired";
      else if (diff <= 30) urgency = "critical";
      else if (diff <= 90) urgency = "warning";
      return { ...m, daysLeft: diff, urgency };
    })
    .sort((a, b) => a.daysLeft - b.daysLeft);

  const urgencyColors = {
    expired: "bg-red-500/20 text-red-400",
    critical: "bg-orange-500/20 text-orange-400",
    warning: "bg-yellow-500/20 text-yellow-400",
    safe: "bg-green-500/20 text-green-400",
  };
  const urgencyLabels = {
    expired: "Expired",
    critical: "Critical",
    warning: "Warning",
    safe: "Safe",
  };

  const columns = [
    {
      key: "name",
      label: "Medicine",
      sortable: true,
      render: (val, row) => (
        <div>
          <p className="text-white font-medium">{val}</p>
          <p className="text-xs text-gray-500">{row.batch}</p>
        </div>
      ),
    },
    {
      key: "expiry",
      label: "Expiry Date",
      sortable: true,
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "daysLeft",
      label: "Days Left",
      align: "center",
      sortable: true,
      render: (val) => (
        <span
          className={clsx(
            "font-bold",
            val <= 0
              ? "text-red-400"
              : val <= 30
                ? "text-orange-400"
                : val <= 90
                  ? "text-yellow-400"
                  : "text-green-400",
          )}
        >
          {val <= 0 ? "Expired" : `${val} days`}
        </span>
      ),
    },
    {
      key: "stock",
      label: "Stock",
      align: "center",
      render: (val) => <span className="text-gray-300">{val}</span>,
    },
    {
      key: "urgency",
      label: "Status",
      align: "center",
      render: (val) => (
        <span
          className={clsx(
            "px-3 py-1 rounded-full text-xs font-medium",
            urgencyColors[val],
          )}
        >
          {urgencyLabels[val]}
        </span>
      ),
    },
  ];

  const stats = {
    expired: enriched.filter((m) => m.urgency === "expired").length,
    critical: enriched.filter((m) => m.urgency === "critical").length,
    warning: enriched.filter((m) => m.urgency === "warning").length,
    safe: enriched.filter((m) => m.urgency === "safe").length,
  };

  return (
    <div>
      <PageHeader
        title="Expiry Tracker"
        subtitle="تتبع صلاحية الأدوية"
        backButton
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          {
            label: "منتهي",
            value: stats.expired,
            color: "text-red-400 bg-red-500/10 border-red-500/20",
          },
          {
            label: "حرج",
            value: stats.critical,
            color: "text-orange-400 bg-orange-500/10 border-orange-500/20",
          },
          {
            label: "تحذير",
            value: stats.warning,
            color: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20",
          },
          {
            label: "آمن",
            value: stats.safe,
            color: "text-green-400 bg-green-500/10 border-green-500/20",
          },
        ].map((s) => (
          <div
            key={s.label}
            className={clsx("glass rounded-2xl p-4 border", s.color)}
          >
            <p className="text-2xl font-bold">{s.value}</p>
            <p className="text-sm opacity-70">{s.label}</p>
          </div>
        ))}
      </div>

      <GlassTable columns={columns} data={enriched} searchKey="name" />
    </div>
  );
};

export default ExpiryTracker;
