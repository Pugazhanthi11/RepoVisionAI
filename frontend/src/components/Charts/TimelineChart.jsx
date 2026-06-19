import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0B1220]/95 px-4 py-3 backdrop-blur-xl shadow-xl">
      <p className="text-sm font-medium text-white">{label}</p>
      {payload.map((item) => (
        <p key={item.dataKey} className="text-xs text-[#CBD5E1]">
          {item.name}: {item.value}%
        </p>
      ))}
    </div>
  );
};

export default function TimelineChart({ data = [] }) {
  const chartData = data.length
    ? data
    : [
        { week: "Week 1", progress: 10, effort: 15 },
        { week: "Week 4", progress: 40, effort: 35 },
        { week: "Week 8", progress: 100, effort: 70 },
      ];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis
            dataKey="week"
            tick={{ fill: "#94A3B8", fontSize: 12 }}
            axisLine={{ stroke: "rgba(255,255,255,0.08)" }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: "#94A3B8", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => <span className="text-xs text-[#CBD5E1]">{value}</span>}
          />
          <Line
            type="monotone"
            dataKey="progress"
            name="Progress"
            stroke="#3B82F6"
            strokeWidth={3}
            dot={{ fill: "#3B82F6", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="effort"
            name="Effort"
            stroke="#8B5CF6"
            strokeWidth={3}
            dot={{ fill: "#8B5CF6", strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
