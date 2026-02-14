import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "يناير", uv: 0, pv: 2400, amt: 2400 },
  { name: "فبراير", uv: 3000, pv: 1398, amt: 2210 },
  { name: "مارس", uv: 2000, pv: 9800, amt: 2290 },
  { name: "إبريل", uv: 2780, pv: 3908, amt: 2000 },
  { name: "مايو", uv: 1890, pv: 4800, amt: 2181 },
  { name: "يونو", uv: 2390, pv: 3800, amt: 2500 },
  { name: "يوليو", uv: 3490, pv: 4300, amt: 2100 },
  { name: "أغسطس", uv: 3490, pv: 4300, amt: 2100 },
  { name: "سبتبر", uv: 3490, pv: 4300, amt: 2100 },
  { name: "أوكتوبر", uv: 2490, pv: 4000, amt: 100 },
  { name: "نوفمبر", uv: 4590, pv: 300, amt: 2000 },
  { name: "ديسمبر", uv: 60, pv: 1300, amt: 200 },
];

const SalesChart = () => {
  return (
    <div className="glass p-6 rounded-2xl h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-white">إحصائية المبيعات</h3>
        <div className="flex gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
          <span className="w-2 h-2 rounded-full bg-gray-600"></span>
          <span className="w-2 h-2 rounded-full bg-gray-600"></span>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[250px] focus:outline-none">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <defs>
              <linearlinear id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2EC4B6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#2EC4B6" stopOpacity={0} />
              </linearlinear>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              stroke="#94a3b8"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={12}
              tickLine={false}
              axisLine={true}
              tickFormatter={(value) => `$${value}`}
              tickMargin={40}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#0f172a",
                borderColor: "#1e293b",
                borderRadius: "8px",
                color: "#fff",
              }}
              itemStyle={{ color: "#2EC4B6" }}
            />
            <Area
              type="monotone"
              dataKey="uv"
              stroke="#2EC4B6"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorUv)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SalesChart;
