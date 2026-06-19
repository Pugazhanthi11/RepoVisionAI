import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-white/10 bg-[#0B1220]/95 px-4 py-3 backdrop-blur-xl shadow-xl">
      <p className="text-sm font-medium text-white">{label}</p>
      <p className="text-xs text-[#CBD5E1]">Complexity: {payload[0].value}</p>
    </div>
  );
};

export default function ComplexityChart({ data = [] }) {
  const chartData = data.length
    ? data
    : [
        { phase: "Planning", complexity: 30 },
        { phase: "Migration", complexity: 65 },
        { phase: "Testing", complexity: 45 },
        { phase: "Deploy", complexity: 25 },
      ];

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="complexityGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366F1" stopOpacity={0.45} />
              <stop offset="95%" stopColor="#6366F1" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
          <XAxis
            dataKey="phase"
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
          <Area
            type="monotone"
            dataKey="complexity"
            stroke="#6366F1"
            strokeWidth={3}
            fill="url(#complexityGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
