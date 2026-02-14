import clsx from "clsx";

const StatCard = ({
  title,
  value,
  icon: Icon,
  trend,
  color,
  subValue,
  subLabel,
}) => {
  const colorMap = {
    blue: "from-blue-500/20 to-blue-600/5 border-blue-500/20 text-blue-400",
    teal: "from-teal-500/20 to-teal-600/5 border-teal-500/20 text-teal-400",
    purple:
      "from-purple-500/20 to-purple-600/5 border-purple-500/20 text-purple-400",
    orange:
      "from-orange-500/20 to-orange-600/5 border-orange-500/20 text-orange-400",
  };

  const iconBgMap = {
    blue: "bg-blue-500/20 text-blue-400",
    teal: "bg-teal-500/20 text-teal-400",
    purple: "bg-purple-500/20 text-purple-400",
    orange: "bg-orange-500/20 text-orange-400",
  };

  return (
    <div
      className={clsx(
        "glass rounded-2xl p-6 relative overflow-hidden transition-all hover:translate-y-[-2px]",
        `bg-linear-to-br ${colorMap[color] || colorMap.blue}`
      )}
    >
      {/* Background Glow */}
      <div
        className={clsx(
          "absolute -right-6 -top-6 w-24 h-24 rounded-full blur-3xl opacity-20",
          color === "blue" && "bg-blue-500",
          color === "teal" && "bg-teal-500",
          color === "purple" && "bg-purple-500",
          color === "orange" && "bg-orange-500",
        )}
      />

      <div className="relative z-10 flex justify-between items-start">
        <div>
          <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-white mb-2">{value}</h3>

          <div className="flex items-center gap-2">
            {subValue && (
              <span className="text-white text-lg font-semibold">
                {subValue}
              </span>
            )}
            {subLabel && <p className="text-xs text-gray-500">{subLabel}</p>}
          </div>
        </div>

        <div
          className={clsx("p-3 rounded-xl", iconBgMap[color] || iconBgMap.blue)}
        >
          <Icon size={24} />
        </div>
      </div>

      {trend && (
        <div className="mt-4 flex items-center gap-2 text-sm">
          <span
            className={clsx(
              trend > 0 ? "text-green-400" : "text-red-400",
              "font-bold",
            )}
          >
            {trend > 0 ? "+" : ""}
            {trend}%
          </span>
          <span className="text-gray-500">vs last month</span>
        </div>
      )}
    </div>
  );
};

export default StatCard;
